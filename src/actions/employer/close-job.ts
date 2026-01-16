"use server";

// ----------------------------------------
// Imports
// ----------------------------------------
import { updateTag } from "next/cache";

// auth
import { auth } from "@/auth";

// generated
import { JobStatus } from "@/generated/prisma/client";

// lib
import { prisma } from "@/lib/prisma";

// 3rd party
import z from "zod";

// ----------------------------------------
// Types
// ----------------------------------------
export type CloseJobActionSuccess = {
  success: true;
  status: 200;
  message: string;
};

export type CloseJobActionError = {
  success: false;
  status: 400 | 401 | 403 | 404 | 500;
  message: string;
};

export type CloseJobActionResponse =
  | CloseJobActionSuccess
  | CloseJobActionError;

// ----------------------------------------
// Close Job Server action
// ----------------------------------------
export async function closeJob(jobId: string): Promise<CloseJobActionResponse> {
  const session = await auth();
  const employerId = session?.user.id;

  if (!employerId) {
    return {
      success: false,
      status: 401,
      message: "You must be signed in to create a new job.",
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
          jobStatus: JobStatus.CLOSED,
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
        message: "You do not have permission to close this job.",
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
      message: "Job closed successfully.",
    };
  } catch (error) {
    console.error("Job close error:", error);

    return {
      success: false,
      status: 500,
      message: "Failed to close job. Please try again.",
    };
  }
}
