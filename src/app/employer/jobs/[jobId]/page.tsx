// ----------------------------------------
// Imports
// ----------------------------------------
import { Suspense } from "react";
import { Metadata } from "next";
import { redirect } from "next/navigation";

// auth
import { auth } from "@/auth";

// generated
import { UserRole } from "@/generated/prisma/client";

// lib
import { fetchPostedJobDetails } from "@/lib/employer/fetch-posted-job-details";

// components
import { UnauthenticatedError } from "@/components/errors/unauthenticated-error";
import { UnauthorizedError } from "@/components/errors/unauthorized-error";
import { EmptyState } from "@/components/errors/empty-state";
import { ServerError } from "@/components/errors/server-error";
import { JobDetailsSkeleton } from "@/components/skeletons/job-details-skeleton";
import { PostedJobDetails } from "@/components/employer/posted-job-details";

// 3rd party
import { ArrowLeft } from "lucide-react";

// ----------------------------------------
// Types
// ----------------------------------------
interface PageProps {
  params: Promise<{ jobId: string }>;
}

// ----------------------------------------
// Metadata
// ----------------------------------------
export const metadata: Metadata = {
  title: "Job Details - Careerly",
  description: "View details of your posted job.",
};

// ----------------------------------------
// Posted job details content
// ----------------------------------------
async function PostedJobDetailsContent({
  employerId,
  jobId,
}: {
  employerId: string;
  jobId: string;
}) {
  const response = await fetchPostedJobDetails(employerId, jobId);

  // Handle errors
  if (!response.success) {
    if (response.status === 401) {
      return <UnauthenticatedError message={response.message} />;
    }

    if (response.status === 404) {
      return (
        <EmptyState
          message={response.message}
          href="/employer/jobs"
          btnIcon={<ArrowLeft />}
          btnLabel="Back to Posted Jobs"
        />
      );
    }

    return <ServerError message={response.message} />;
  }

  return (
    <PostedJobDetails
      postedJob={response.postedJob}
      applicants={response.applicants}
    />
  );
}

// ----------------------------------------
//  Content Loader
// ----------------------------------------
async function PostedJobDetailsContentLoader(props: PageProps) {
  const session = await auth();
  const params = await props.params;
  const { jobId } = params;

  if (!session?.user.id) redirect("sign-in");

  if (session.user.role !== UserRole.EMPLOYER) {
    return (
      <UnauthorizedError message="Fetching posted job details is restricted to users with the Employer role." />
    );
  }

  return <PostedJobDetailsContent employerId={session.user.id} jobId={jobId} />;
}

// ----------------------------------------
// Page component
// ----------------------------------------
export default function PostedJobDetailsPage(props: PageProps) {
  return (
    <Suspense fallback={<JobDetailsSkeleton />}>
      <PostedJobDetailsContentLoader {...props} />
    </Suspense>
  );
}
