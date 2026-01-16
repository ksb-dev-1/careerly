"use server";

// ----------------------------------------
// Imports
// ----------------------------------------
import { updateTag } from "next/cache";

// auth
import { auth } from "@/auth";

// lib
import { jobFormSchema } from "@/lib/validation";
import { prisma } from "@/lib/prisma";

// ----------------------------------------
// Types
// ----------------------------------------
export type CreateNewJobActionSuccess = {
  success: true;
  status: 200;
  message: string;
};

export type CreateNewJobActionError = {
  success: false;
  status: 400 | 401 | 500;
  message: string;
};

export type CreateNewJobActionResponse =
  | CreateNewJobActionSuccess
  | CreateNewJobActionError;

// ----------------------------------------
// Create New Job Server action
// ----------------------------------------
export async function createNewJob(
  input: unknown
): Promise<CreateNewJobActionResponse> {
  const session = await auth();
  const employerId = session?.user.id;

  if (!employerId) {
    return {
      success: false,
      status: 401,
      message: "You must be signed in to create a new job.",
    };
  }

  const parsed = jobFormSchema.safeParse(input);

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
    await prisma.job.create({
      data: {
        employerId,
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

    updateTag(`posted-jobs-${employerId}`);
    updateTag(`jobs-public`);

    return {
      success: true,
      status: 200,
      message: "Job posted successfully.",
    };
  } catch (error) {
    console.error("Job creation error:", error);

    return {
      success: false,
      status: 500,
      message: "Failed to create job. Please try again.",
    };
  }
}
