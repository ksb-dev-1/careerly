// ----------------------------------------
// Imports
// ----------------------------------------
import { Suspense } from "react";
import { Metadata } from "next";

// lib
import { fetchJobDetails } from "@/lib/job-seeker/fetch-job-details";

// components
import { UnauthenticatedError } from "@/components/errors/unauthenticated-error";
import { UnauthorizedError } from "@/components/errors/unauthorized-error";
import { EmptyState } from "@/components/errors/empty-state";
import { ServerError } from "@/components/errors/server-error";
import { JobDetailsSkeleton } from "@/components/skeletons/job-details-skeleton";
import { JobDetails } from "@/components/job-seeker/job-details";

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
async function JobDetailsContent({ jobId }: { jobId: string }) {
  const response = await fetchJobDetails(jobId);

  // Handle errors
  if (!response.success) {
    if (response.status === 401) {
      return <UnauthenticatedError message={response.message} />;
    }

    if (response.status === 403) {
      return <UnauthorizedError message={response.message} />;
    }

    if (response.status === 404) {
      return (
        <EmptyState
          message={response.message}
          href="/job-seeker/jobs"
          btnIcon={<ArrowLeft />}
          btnLabel="Back to Jobs"
        />
      );
    }

    return <ServerError message={response.message} />;
  }

  return <JobDetails job={response.job} />;
}

// ----------------------------------------
//  Auth Content
// ----------------------------------------
async function AuthContent(props: PageProps) {
  const params = await props.params;
  const { jobId } = params;

  return <JobDetailsContent jobId={jobId} />;
}

// ----------------------------------------
// Page component
// ----------------------------------------
export default function JobDetailsPage(props: PageProps) {
  return (
    <Suspense fallback={<JobDetailsSkeleton />}>
      <AuthContent {...props} />
    </Suspense>
  );
}
