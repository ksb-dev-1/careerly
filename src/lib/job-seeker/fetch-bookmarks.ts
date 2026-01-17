// ----------------------------------------
// Imports
// ----------------------------------------

// lib
import { prisma } from "@/lib/prisma";

// 3rd party
import { ApplicationStatus, Job } from "@/generated/prisma/client";

// ----------------------------------------
// Types
// ----------------------------------------
export type BookmarksWithIsApplied = Job & {
  isBookmarked: boolean;
  appliedOn: Date | null;
  applicationStatus: ApplicationStatus | null;
};

export type FetchBookmarkSuccess = {
  success: true;
  status: 200;
  bookmarks: BookmarksWithIsApplied[];
};

export type FetchBookmarkError = {
  success: false;
  status: 401 | 500;
  message: string;
};

export type FetchBookmarksResponse = FetchBookmarkSuccess | FetchBookmarkError;

export type BookmarkWithJob = {
  job: Job & {
    applications: { applicationStatus: string }[];
  };
};

// ----------------------------------------
// Data fetching helper function
// ----------------------------------------
export async function fetchBookmarks(
  jobSeekerId?: string,
): Promise<FetchBookmarksResponse> {
  console.log("🔵 DB HIT: fetching bookmarks");

  if (!jobSeekerId) {
    return {
      success: false,
      message: "You must sign in to access this page.",
      status: 401,
    };
  }

  try {
    const bookmarks = await prisma.bookmark.findMany({
      where: { userId: jobSeekerId },
      orderBy: { createdAt: "asc" },
      include: {
        job: {
          include: {
            applications: {
              where: { userId: jobSeekerId },
              select: {
                applicationStatus: true,
                createdAt: true, // appliedOn
              },
            },
          },
        },
      },
    });

    const bookmarksWithStatus = bookmarks.map((item) => {
      const application = item.job.applications[0] ?? null;

      return {
        ...item.job,
        isBookmarked: true,
        appliedOn: application?.createdAt ?? null,
        applicationStatus:
          application?.applicationStatus ?? ApplicationStatus.PENDING,
      };
    });

    return {
      success: true,
      status: 200,
      bookmarks: bookmarksWithStatus,
    };
  } catch (error) {
    console.error("Failed to fetch bookmarks:", (error as Error).message);

    return {
      success: false,
      status: 500,
      message: (error as Error).message || "Internal Server Error",
    };
  }
}
