"use server";

// ----------------------------------------
// Imports
// ----------------------------------------
import { updateTag } from "next/cache";

// auth
import { auth } from "@/auth";

// lib
import { prisma } from "@/lib/prisma";

// generated
import {
  JobApplication,
  ApplicationStatus,
  JobStatus,
} from "@/generated/prisma/client";

// emails
import { sendEmployerActionEmail } from "@/emails/_lib/send-employer-action-mail";

// 3rd party
import { z } from "zod";

// ----------------------------------------
// Validation Schema
// ----------------------------------------
const EmployerActionSchema = z.object({
  jobId: z.uuid(),
  applicantId: z.uuid(),
  applicationId: z.uuid(),
  action: z.enum(["PENDING", "APPROVED", "OFFERED", "REJECTED"]),
});

// ----------------------------------------
// Types
// ----------------------------------------
export type EmployerActionInput = z.infer<typeof EmployerActionSchema>;

export type EmployerActionSuccess = {
  success: true;
  status: 200;
  data: JobApplication;
};

export type EmployerActionError = {
  success: false;
  status: 401 | 403 | 404 | 422 | 500;
  message: string;
};

export type EmployerActionResponse =
  | EmployerActionSuccess
  | EmployerActionError;

// ----------------------------------------
// Server action
// ----------------------------------------
export async function employerAction(
  jobId: string,
  applicantId: string,
  applicationId: string,
  action: ApplicationStatus
): Promise<EmployerActionResponse> {
  const session = await auth();
  const employerId = session?.user.id;

  if (!employerId) {
    return {
      success: false,
      status: 401,
      message: "You must be signed in to perform this action.",
    };
  }

  const parsed = EmployerActionSchema.safeParse({
    jobId,
    applicantId,
    applicationId,
    action,
  });

  if (!parsed.success) {
    return {
      success: false,
      status: 422,
      message: "Invalid input data.",
    };
  }

  try {
    const job = await prisma.job.findFirst({
      where: { id: jobId, employerId },
      select: { id: true, openings: true, role: true, companyName: true },
    });

    if (!job) {
      return {
        success: false,
        status: 404,
        message: "Job not found or unauthorized.",
      };
    }

    const application = await prisma.jobApplication.findFirst({
      where: {
        id: applicationId,
        jobId,
      },
      include: {
        user: {
          select: {
            email: true,
          },
        },
        job: {
          select: {
            role: true,
            companyName: true,
          },
        },
      },
    });

    if (!application) {
      return {
        success: false,
        status: 404,
        message: "Application not found.",
      };
    }

    if (
      action === ApplicationStatus.OFFERED &&
      application.applicationStatus === ApplicationStatus.OFFERED
    ) {
      return {
        success: false,
        status: 422,
        message: "Application already offered.",
      };
    }

    if (action === ApplicationStatus.OFFERED && job.openings <= 0) {
      return {
        success: false,
        status: 422,
        message: "No openings available.",
      };
    }

    const updatedApplication = await prisma.$transaction(async (tx) => {
      // 1️⃣ Update the application status
      const updated = await tx.jobApplication.update({
        where: { id: applicationId },
        data: { applicationStatus: action },
      });

      // 2️⃣ If offered, decrement openings
      let newOpenings = job.openings;
      if (action === ApplicationStatus.OFFERED) {
        newOpenings = job.openings - 1;
        await tx.job.update({
          where: { id: jobId },
          data: { openings: { decrement: 1 } },
        });
      }

      // 3️⃣ If openings are now 0, close the job
      if (newOpenings <= 0) {
        await tx.job.update({
          where: { id: jobId },
          data: { jobStatus: JobStatus.CLOSED }, // Assuming jobStatus is a string enum
        });
      }

      return updated;
    });

    // ✅ Send email AFTER transaction
    await sendEmployerActionEmail({
      to: application.user.email,
      from: process.env.EMAIL_FROM!,
      companyName: job.companyName,
      role: job.role,
      action,
    });

    // ✅ Cache revalidation
    updateTag(`jobs-${applicantId}`);
    updateTag(`bookmarks-${applicantId}`);
    updateTag(`applications-${applicantId}`);
    updateTag(`job-details-${jobId}-${applicantId}`);

    updateTag(`posted-jobs-${employerId}`);
    updateTag(`posted-job-details-${jobId}-${employerId}`);

    return {
      success: true,
      status: 200,
      data: updatedApplication,
    };
  } catch (error) {
    console.error("Employer action failed:", error);
    return {
      success: false,
      status: 500,
      message: "Failed to process employer action.",
    };
  }
}
