"use server";

// ----------------------------------------
// Imports
// ----------------------------------------
import { updateTag } from "next/cache";

// auth
import { auth } from "@/auth";

// lib
import { JobFormData, jobFormSchema } from "@/lib/validation";
import { prisma } from "@/lib/prisma";

// 3rd party
import z from "zod";

// ----------------------------------------
// Types
// ----------------------------------------
export type UpdateJobActionSuccess = {
  success: true;
  status: 200;
  message: string;
};

export type UpdateJobActionError = {
  success: false;
  status: 400 | 401 | 403 | 404 | 500;
  message: string;
};

export type UpdateJobActionResponse =
  | UpdateJobActionSuccess
  | UpdateJobActionError;

// ----------------------------------------
// Update Job Server action
// ----------------------------------------
export async function updateJob(
  formData: JobFormData,
  jobId: string
): Promise<UpdateJobActionResponse> {
  const session = await auth();
  const employerId = session?.user.id;

  if (!employerId) {
    return {
      success: false,
      status: 401,
      message: "You must be signed in to update a job.",
    };
  }

  const idCheck = z.uuid().safeParse(jobId);
  if (!idCheck.success) {
    return {
      success: false,
      status: 400,
      message: "Invalid job ID format.",
    };
  }

  const parsed = jobFormSchema.safeParse(formData);
  if (!parsed.success) {
    return {
      success: false,
      status: 400,
      message: parsed.error.issues.map((issue) => issue.message).join(", "),
    };
  }

  const data = parsed.data;
  const salary = Number(data.salary);
  const openings = Number(data.openings);

  try {
    const job = await prisma.$transaction(async (tx) => {
      const existingJob = await tx.job.findUnique({
        where: { id: jobId },
        select: {
          employerId: true,
          bookmarks: { select: { userId: true } },
          applications: { select: { userId: true } },
        },
      });

      if (!existingJob) {
        return null;
      }

      if (existingJob.employerId !== employerId) {
        return "FORBIDDEN";
      }

      await tx.job.update({
        where: { id: jobId },
        data: {
          companyName: data.companyName,
          role: data.role,
          jobType: data.jobType,
          jobMode: data.jobMode,
          salary,
          currency: data.currency,
          experience: data.experience,
          openings,
          skills: data.skills,
          location: data.location,
          description: data.description,
        },
      });

      return existingJob;
    });

    if (!job) {
      return {
        success: false,
        status: 404,
        message: "Job not found.",
      };
    }

    if (job === "FORBIDDEN") {
      return {
        success: false,
        status: 403,
        message: "You do not have permission to update this job.",
      };
    }

    updateTag(`posted-jobs-${employerId}`);
    updateTag(`posted-job-details-${jobId}-${employerId}`);

    updateTag(`jobs-public`);
    updateTag(`job-details-${jobId}`);

    job.bookmarks.forEach(({ userId }) => {
      updateTag(`bookmarks-${userId}`);
    });

    job.applications.forEach(({ userId }) => {
      updateTag(`applications-${userId}`);
    });

    return {
      success: true,
      status: 200,
      message: "Job updated successfully.",
    };
  } catch (error) {
    console.error("Job update error:", error);

    return {
      success: false,
      status: 500,
      message: "Failed to update job. Please try again.",
    };
  }
}
