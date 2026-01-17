// ----------------------------------------
// Imports
// ----------------------------------------
import { cacheLife, cacheTag } from "next/cache";

// auth
import { auth } from "@/auth";

// 3rd party
import {
  ApplicationStatus,
  Job,
  JobMode,
  JobStatus,
  JobType,
  Prisma,
  UserRole,
} from "@/generated/prisma/client";

// lib
import { prisma } from "@/lib/prisma";

// ----------------------------------------
// Types
// ----------------------------------------
export type FetchPublicJobsSuccess = {
  success: true;
  jobs: Job[];
  totalJobs: number;
  totalPages: number;
};

export type FetchPublicJobsError = {
  success: false;
  message: string;
  status: 500;
};

export type FetchPublicJobsResponse =
  | FetchPublicJobsSuccess
  | FetchPublicJobsError;

export type Filter = {
  jobType?: string[];
  jobMode?: string[];
  location?: string[];
  page?: number;
  limit?: number;
  search?: string;
};

export type JobRelationship = {
  isBookmarked: boolean;
  isApplied: boolean;
  applicationStatus: ApplicationStatus;
  appliedOn: Date | null;
};

export type FetchUserSpecificJobDataSuccess = {
  success: true;
  relationships: Record<string, JobRelationship>;
};

export type FetchUserSpecificJobDataError = {
  success: false;
  message: string;
  status: 401 | 403 | 500;
};

export type FetchUserSpecificJobDataResponse =
  | FetchUserSpecificJobDataSuccess
  | FetchUserSpecificJobDataError;

export type JobWithRelationships = Job & {
  isBookmarked?: boolean;
  isApplied?: boolean;
  applicationStatus?: ApplicationStatus;
  appliedOn?: Date | null;
};

export type FetchJobsWithUserSpecificDataSuccess = {
  success: true;
  jobs: JobWithRelationships[];
  totalJobs: number;
  totalPages: number;
};

export type FetchJobsWithUserSpecificDataError = {
  success: false;
  message: string;
  status: 400 | 401 | 403 | 404 | 500;
};

export type FetchJobsWithUserSpecificDataResponse =
  | FetchJobsWithUserSpecificDataSuccess
  | FetchJobsWithUserSpecificDataError;

// ----------------------------------------
// Fetch Public Jobs
// ----------------------------------------
export async function fetchPublicJobs(
  filters: Filter,
): Promise<FetchPublicJobsResponse> {
  "use cache";
  cacheLife("max");
  cacheTag("jobs-public");
  console.log("🔵 DB HIT: fetching PUBLIC jobs");

  const limit = filters.limit ?? 5;
  const page = filters.page ?? 1;
  const skip = (page - 1) * limit;

  const search = filters.search;

  const jobTypes = (filters.jobType ?? []).filter((t): t is JobType =>
    Object.values(JobType).includes(t as JobType),
  );

  const jobModes = (filters.jobMode ?? []).filter((m): m is JobMode =>
    Object.values(JobMode).includes(m as JobMode),
  );

  const locations = (filters.location ?? []).filter(
    (l): l is string => typeof l === "string" && l.length > 0,
  );

  const conditions: Prisma.JobWhereInput[] = [];

  // ONLY OPEN & NOT DELETED JOBS
  conditions.push({ jobStatus: JobStatus.OPEN });
  conditions.push({ isDeleted: false });

  if (search?.trim()) {
    const searchTerm = search.trim();

    conditions.push({
      OR: [
        { role: { contains: searchTerm, mode: "insensitive" } },
        { companyName: { contains: searchTerm, mode: "insensitive" } },
        {
          skills: {
            hasSome: [
              searchTerm,
              searchTerm.toLowerCase(),
              searchTerm.toUpperCase(),
              searchTerm.charAt(0).toUpperCase() +
                searchTerm.slice(1).toLowerCase(),
            ],
          },
        },
      ],
    });
  }

  if (jobTypes.length) {
    conditions.push({ jobType: { in: jobTypes } });
  }

  if (jobModes.length) {
    conditions.push({ jobMode: { in: jobModes } });
  }

  if (locations.length) {
    conditions.push({
      OR: locations.map((loc) => ({
        location: {
          contains: loc,
          mode: "insensitive",
        },
      })),
    });
  }

  const where: Prisma.JobWhereInput =
    conditions.length > 0 ? { AND: conditions } : {};

  try {
    const [jobs, totalJobs] = await Promise.all([
      prisma.job.findMany({
        where,
        orderBy: { createdAt: "desc" },
        skip,
        take: limit,
      }),
      prisma.job.count({ where }),
    ]);

    return {
      success: true,
      jobs,
      totalJobs,
      totalPages: Math.ceil(totalJobs / limit),
    };
  } catch (error) {
    console.error("Failed to fetch public jobs:", error);

    return {
      success: false,
      status: 500,
      message: "Failed to fetch jobs",
    };
  }
}

// ----------------------------------------
//  User Job Relationships (Auth Required)
// ----------------------------------------
export async function fetchUserSpecificJobData(
  jobSeekerId: string,
  jobIds: string[],
  role?: UserRole,
): Promise<FetchUserSpecificJobDataResponse> {
  "use cache";
  cacheLife("max");
  cacheTag(`jobs-${jobSeekerId}`);
  console.log("🔵 DB HIT: fetching jobs with user specific data");

  if (role !== UserRole.JOB_SEEKER) {
    return {
      success: false,
      message: "Only job seekers can view this page",
      status: 403,
    };
  }

  if (!jobSeekerId) {
    return {
      success: false,
      message: "User not authenticated",
      status: 401,
    };
  }

  try {
    const jobsWithRelationships = await prisma.job.findMany({
      where: {
        id: { in: jobIds },
      },
      select: {
        id: true,
        bookmarks: {
          where: { userId: jobSeekerId },
          select: { id: true },
        },
        applications: {
          where: { userId: jobSeekerId },
          select: {
            applicationStatus: true,
            createdAt: true,
          },
        },
      },
    });

    const relationships: Record<string, JobRelationship> = {};

    for (const job of jobsWithRelationships) {
      relationships[job.id] = {
        isBookmarked: job.bookmarks.length > 0,
        isApplied: job.applications.length > 0,
        applicationStatus: job.applications[0]?.applicationStatus ?? "PENDING",
        appliedOn: job.applications[0]?.createdAt ?? null,
      };
    }

    return {
      success: true,
      relationships,
    };
  } catch (error) {
    console.error("Failed to fetch user specific job data:", error);

    return {
      success: false,
      message: "Failed to fetch user specific job data",
      status: 500,
    };
  }
}

// ----------------------------------------
// Merged Public Jobs with User specific data
// ----------------------------------------
export async function fetchJobs(
  filters: Filter,
): Promise<FetchJobsWithUserSpecificDataResponse> {
  const session = await auth();
  const jobSeekerId = session?.user.id;
  const role = session?.user.role;

  try {
    const publicJobsResponse = await fetchPublicJobs(filters);

    if (!publicJobsResponse.success) {
      return {
        success: false,
        message: publicJobsResponse.message,
        status: publicJobsResponse.status,
      };
    }

    const { jobs, totalJobs, totalPages } = publicJobsResponse;

    if (jobSeekerId) {
      const jobIds = jobs.map((job) => job.id);
      const userDataResponse = await fetchUserSpecificJobData(
        jobSeekerId,
        jobIds,
        role,
      );

      if (userDataResponse.success) {
        const jobsWithRelationships = jobs.map((job) => {
          const relationship = userDataResponse.relationships[job.id];
          return {
            ...job,
            isBookmarked: relationship?.isBookmarked ?? false,
            isApplied: relationship?.isApplied ?? false,
            applicationStatus: relationship?.applicationStatus ?? "PENDING",
            appliedOn: relationship?.appliedOn ?? null,
          };
        });

        return {
          success: true,
          jobs: jobsWithRelationships,
          totalJobs,
          totalPages,
        };
      }
    }

    const jobsWithoutUserData = jobs.map((job) => ({
      ...job,
      isBookmarked: false,
      isApplied: false,
      applicationStatus: "PENDING" as ApplicationStatus,
      appliedOn: null,
    }));

    return {
      success: true,
      jobs: jobsWithoutUserData,
      totalJobs,
      totalPages,
    };
  } catch (error) {
    console.error("Failed to fetch jobs:", error);
    return {
      success: false,
      message: "Failed to fetch jobs",
      status: 500,
    };
  }
}
