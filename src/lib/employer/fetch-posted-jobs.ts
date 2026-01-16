// ----------------------------------------
// Imports
// ----------------------------------------

// lib
import { prisma } from "@/lib/prisma";

// 3rd party
import { Job } from "@/generated/prisma/client";

// ----------------------------------------
// Types
// ----------------------------------------
export type JobWithApplicationCount = Job & {
  applicationCount: number;
};

export type FetchPostedJobsSuccess = {
  success: true;
  postedJobs: JobWithApplicationCount[];
  totalJobs: number;
  totalPages: number;
  totalOpenings: number;
  totalApplications: number;
};

export type FetchPostedJobsError = {
  success: false;
  status: 401 | 500;
  message: string;
};

export type FetchPostedJobsResponse =
  | FetchPostedJobsSuccess
  | FetchPostedJobsError;

// ----------------------------------------
// Fetch Helper
// ----------------------------------------
export async function fetchPostedJobs(
  employerId: string,
  page = 1,
  limit = 5
): Promise<FetchPostedJobsResponse> {
  console.log("🔵 DB HIT: fetching posted jobs");

  const skip = (page - 1) * limit;

  try {
    // Paginated jobs
    const jobs = await prisma.job.findMany({
      where: { employerId },
      orderBy: { createdAt: "desc" },
      skip,
      take: limit,
      include: {
        _count: {
          select: { applications: true },
        },
      },
    });

    // Total jobs count
    const totalJobs = await prisma.job.count({
      where: { employerId },
    });

    // Total openings (SUM)
    const totalOpeningsAgg = await prisma.job.aggregate({
      where: { employerId },
      _sum: {
        openings: true,
      },
    });

    // Total applications across all jobs
    const totalApplications = await prisma.jobApplication.count({
      where: {
        job: { employerId },
      },
    });

    const formattedJobs: JobWithApplicationCount[] = jobs.map(
      ({ _count, ...job }) => ({
        ...job,
        applicationCount: _count.applications,
      })
    );

    return {
      success: true,
      postedJobs: formattedJobs,
      totalJobs,
      totalPages: Math.ceil(totalJobs / limit),
      totalOpenings: totalOpeningsAgg._sum.openings ?? 0,
      totalApplications,
    };
  } catch (error) {
    console.error("Failed to fetch posted jobs:", error);

    return {
      success: false,
      status: 500,
      message: "Failed to fetch posted jobs",
    };
  }
}

// ----------------------------------------
// Fetch Posted Jobs
// ----------------------------------------
// export async function fetchPostedJobs(
//   page = 1,
//   limit = 5
// ): Promise<FetchPostedJobsResponse> {
//   const session = await auth();
//   const employerId = session?.user.id;
//   const role = session?.user.role;

//   if (!employerId) {
//     return {
//       success: false,
//       status: 401,
//       message: "You must be signed in to fetch posted jobs.",
//     };
//   }

//   if (role !== UserRole.EMPLOYER) {
//     return {
//       success: false,
//       status: 403,
//       message:
//         "Fetching posted jobs is restricted to users with the Employer role.",
//     };
//   }

//   return fetchPostedJobsHelper(employerId, page, limit);
// }
