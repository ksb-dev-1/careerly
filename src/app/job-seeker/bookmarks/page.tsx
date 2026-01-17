// ----------------------------------------
// Imports
// ----------------------------------------
import { Suspense } from "react";
import { Metadata } from "next";
import { cacheLife, cacheTag } from "next/cache";
import { redirect } from "next/navigation";

// auth
import { auth } from "@/auth";

// generated
import { UserRole } from "@/generated/prisma/client";

// lib
import { fetchBookmarks } from "@/lib/job-seeker/fetch-bookmarks";

// components
import { UnauthenticatedError } from "@/components/errors/unauthenticated-error";
import { ServerError } from "@/components/errors/server-error";
import { UnauthorizedError } from "@/components/errors/unauthorized-error";
import { JobListSkeleton } from "@/components/skeletons/job-list-skeleton";
import { EmptyState } from "@/components/errors/empty-state";
import { Bookmarks } from "@/components/job-seeker/bookmarks";

// 3rd party
import { ArrowLeft } from "lucide-react";

// ----------------------------------------
// Metadata
// ----------------------------------------
export const metadata: Metadata = {
  title: "Bookmarks - Careerly",
  description: "View and manage all your bookmarks.",
};

// ----------------------------------------
// Posted Job List content
// ----------------------------------------
async function BookmarksContent({ jobSeekerId }: { jobSeekerId: string }) {
  "use cache";
  cacheLife("max");
  cacheTag(`bookmarks-${jobSeekerId}`);

  const response = await fetchBookmarks(jobSeekerId);

  // Handle errors
  if (!response.success) {
    if (response.status === 401) {
      return <UnauthenticatedError message={response.message} />;
    }

    return <ServerError message={response.message} />;
  }

  if (response.bookmarks.length === 0) {
    return (
      <EmptyState
        message="You haven't saved any jobs yet."
        href="/job-seeker/jobs"
        btnIcon={<ArrowLeft />}
        btnLabel="Back to jobs"
      />
    );
  }

  return <Bookmarks bookmarks={response.bookmarks} />;
}

// ----------------------------------------
//  Auth Content
// ----------------------------------------
async function AuthContent() {
  const session = await auth();

  if (!session?.user.id) redirect("/sign-in");

  if (session.user.role !== UserRole.JOB_SEEKER) {
    return (
      <UnauthorizedError message="Fetching bookmarks is restricted to users with the Job Seeker role." />
    );
  }

  return <BookmarksContent jobSeekerId={session.user.id} />;
}

// ----------------------------------------
//  Page component
// ----------------------------------------
export default async function BookmarksPage() {
  return (
    <Suspense fallback={<JobListSkeleton />}>
      <AuthContent />
    </Suspense>
  );
}
