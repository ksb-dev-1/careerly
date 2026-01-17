// ----------------------------------------
// Imports
// ----------------------------------------
import { cacheLife, cacheTag } from "next/cache";

// lib
import { prisma } from "@/lib/prisma";
import { Project, SocialLink } from "@/lib/validation";
import { JobWithApplicationCount } from "@/lib/employer/fetch-posted-jobs";

// 3rd party
import { ApplicationStatus } from "@/generated/prisma/client";
import z from "zod";

// ----------------------------------------
// Types
// ----------------------------------------
export type JobApplicant = {
  applicationId: string;
  applicationStatus: ApplicationStatus;
  appliedAt: Date;

  user: {
    id: string;
    name: string | null;
    email: string;
    image: string | null;

    jobSeekerProfile: {
      experience: string | null;
      skills: string[];
      projects: Project[];
      socials: SocialLink[];
      location: string | null;
      about: string | null;
    } | null;

    resume: {
      url: string;
      fileName: string;
      fileSize: number | null;
    } | null;
  };
};

export type FetchPostedJobDetailsSuccess = {
  success: true;
  status: 200;
  postedJob: JobWithApplicationCount;
  applicants: JobApplicant[];
};

export type FetchPostedJobDetailsError = {
  success: false;
  status: 400 | 401 | 404 | 500;
  message: string;
};

export type FetchPostedJobDetailsResponse =
  | FetchPostedJobDetailsSuccess
  | FetchPostedJobDetailsError;

// ----------------------------------------
// Fetch Helper
// ----------------------------------------
export async function fetchPostedJobDetails(
  employerId: string,
  jobId: string,
): Promise<FetchPostedJobDetailsResponse> {
  "use cache";
  cacheLife("max");
  cacheTag(`posted-job-details-${jobId}-${employerId}`);
  console.log(`🔵 DB HIT: fetching posted job details - ${jobId}`);

  const idCheck = z.uuid().safeParse(jobId);

  if (!idCheck.success) {
    return {
      success: false,
      status: 400,
      message: "Invalid job ID.",
    };
  }

  try {
    // 🔒 Verify job ownership
    const job = await prisma.job.findUnique({
      where: { id: jobId },
      include: {
        _count: { select: { applications: true } },
      },
    });

    if (!job) {
      return {
        success: false,
        status: 404,
        message: "Job not found.",
      };
    }

    // ✅ Fetch applicants
    const applications = await prisma.jobApplication.findMany({
      where: { jobId },
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        applicationStatus: true,
        createdAt: true,
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            image: true,
            resume: {
              select: { url: true, fileName: true, fileSize: true },
            },
            jobSeekerProfile: {
              select: {
                experience: true,
                skills: true,
                location: true,
                about: true,
                projects: {
                  select: {
                    name: true,
                    link: true,
                  },
                },
                socials: {
                  select: {
                    platform: true,
                    url: true,
                  },
                },
              },
            },
          },
        },
      },
    });

    const { _count, ...jobData } = job;

    const applicants: JobApplicant[] = applications.map((app) => ({
      applicationId: app.id,
      applicationStatus: app.applicationStatus,
      appliedAt: app.createdAt,
      user: {
        id: app.user.id,
        name: app.user.name,
        email: app.user.email,
        image: app.user.image,
        resume: app.user.resume
          ? {
              url: app.user.resume.url,
              fileName: app.user.resume.fileName,
              fileSize: app.user.resume.fileSize,
            }
          : null,
        jobSeekerProfile: app.user.jobSeekerProfile
          ? {
              experience: app.user.jobSeekerProfile.experience,
              skills: app.user.jobSeekerProfile.skills,
              projects: app.user.jobSeekerProfile.projects.map((p) => ({
                name: p.name,
                link: p.link,
              })),
              socials:
                app.user.jobSeekerProfile?.socials?.map((s) => ({
                  platform: s.platform as SocialLink["platform"],
                  url: s.url,
                })) ?? [],
              location: app.user.jobSeekerProfile.location,
              about: app.user.jobSeekerProfile.about,
            }
          : null,
      },
    }));

    return {
      success: true,
      status: 200,
      postedJob: {
        ...jobData,
        applicationCount: _count.applications,
      },
      applicants,
    };
  } catch (error) {
    console.error("Failed to fetch job details:", error);
    return {
      success: false,
      status: 500,
      message: "Failed to fetch job details. Please try again.",
    };
  }
}

// ----------------------------------------
// Fetch Posted Job Details
// ----------------------------------------
// export async function fetchPostedJobDetails(
//   jobId: string
// ): Promise<FetchPostedJobDetailsResponse> {
//   const session = await auth();
//   const employerId = session?.user.id;
//   const role = session?.user.role;

//   if (!employerId) {
//     return {
//       success: false,
//       status: 401,
//       message: "You must be signed in to fetch posted job details.",
//     };
//   }

//   if (role !== UserRole.EMPLOYER) {
//     return {
//       success: false,
//       status: 403,
//       message:
//         "Fetching posted job details is restricted to users with the Employer role.",
//     };
//   }

//   return fetchPostedJobDetailsHelper(employerId, jobId);
// }
