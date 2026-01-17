// ----------------------------------------
// Imports
// ----------------------------------------
import { Suspense } from "react";
import { Metadata } from "next";
import { redirect } from "next/navigation";
import { cacheLife, cacheTag } from "next/cache";

// auth
import { auth } from "@/auth";

// generated
import { UserRole } from "@/generated/prisma/client";

// lib
import { fetchPostedJobs } from "@/lib/employer/fetch-posted-jobs";

// components
import { UnauthenticatedError } from "@/components/errors/unauthenticated-error";
import { ServerError } from "@/components/errors/server-error";
import { UnauthorizedError } from "@/components/errors/unauthorized-error";
import { JobListSkeleton } from "@/components/skeletons/job-list-skeleton";
import { EmptyState } from "@/components/errors/empty-state";
import { PostedJobList } from "@/components/employer/posted-job-list";

// 3rd party
import { Plus } from "lucide-react";

// ----------------------------------------
// Metadata
// ----------------------------------------
export const metadata: Metadata = {
  title: "Posted Jobs - Careerly",
  description: "Browse and manage all your posted job listings easily.",
};

// ----------------------------------------
// Types
// ----------------------------------------
interface PageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

// ----------------------------------------
// Posted Job List content
// ----------------------------------------
async function PostedJobListContent({
  employerId,
  page,
}: {
  page: number;
  employerId: string;
}) {
  "use cache";
  cacheLife("max");
  cacheTag(`posted-jobs-${employerId}`);

  const response = await fetchPostedJobs(employerId, page);

  if (!response.success) {
    if (response.status === 401) {
      return <UnauthenticatedError message={response.message} />;
    }

    return <ServerError message={response.message} />;
  }

  if (response.postedJobs.length === 0) {
    return (
      <EmptyState
        message="You haven't posted any jobs yet. Get started by posting your first job."
        href="/employer/jobs/create"
        btnIcon={<Plus />}
        btnLabel="Create New Job"
      />
    );
  }

  return (
    <PostedJobList
      postedJobs={response.postedJobs}
      totalJobs={response.totalJobs}
      totalOpenings={response.totalOpenings}
      totalApplications={response.totalApplications}
      totalPages={response.totalPages}
    />
  );
}

// ----------------------------------------
//  Content Loader
// ----------------------------------------
async function PostedJobListContentLoader(props: PageProps) {
  const session = await auth();
  const searchParams = await props.searchParams;
  const page =
    typeof searchParams.page === "string" ? Number(searchParams.page) : 1;

  if (!session?.user.id) redirect("sign-in");

  if (session.user.role !== UserRole.EMPLOYER) {
    return (
      <UnauthorizedError message="Fetching posted jobs is restricted to users with the Employer role." />
    );
  }

  return <PostedJobListContent employerId={session.user.id} page={page} />;
}

// ----------------------------------------
//  Page component
// ----------------------------------------
export default async function PostedJobListPage(props: PageProps) {
  return (
    <Suspense fallback={<JobListSkeleton isEmployer={true} />}>
      <PostedJobListContentLoader {...props} />
    </Suspense>
  );
}
