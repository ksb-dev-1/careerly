// ----------------------------------------
// Imports
// ----------------------------------------
import { Suspense } from "react";
import { Metadata } from "next";

// lib
import { fetchJobs } from "@/lib/job-seeker/fetch-jobs";

// components
import { UnauthenticatedError } from "@/components/errors/unauthenticated-error";
import { ServerError } from "@/components/errors/server-error";
import { EmptyState } from "@/components/errors/empty-state";
import { JobListSkeleton } from "@/components/skeletons/job-list-skeleton";
import { JobList } from "@/components/job-seeker/job-list";

// ----------------------------------------
// Metadata
// ----------------------------------------
export const metadata: Metadata = {
  title: "Jobs - Careerly",
  description: "Easily browse job listings using filters and pagination.",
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
interface JobDetailsContent {
  filters: {
    page: number;
    jobType?: string[];
    jobMode?: string[];
    location?: string[];
    search?: string;
  };
}

async function JobListContent({ filters }: JobDetailsContent) {
  const response = await fetchJobs(filters);

  // Handle errors
  if (!response.success) {
    if (response.status === 401) {
      return <UnauthenticatedError message={response.message} />;
    }

    return <ServerError message={response.message} />;
  }

  if (
    response.jobs.length === 0 &&
    response.jobs.length === 0 &&
    !filters.search &&
    filters.jobType?.length === 0 &&
    filters.jobMode?.length === 0 &&
    filters.location?.length === 0 &&
    filters.page
  ) {
    return (
      <EmptyState message="There are no active job postings from employers at the moment." />
    );
  }

  return (
    <JobList
      jobs={response.jobs}
      totalJobs={response.totalJobs}
      totalPages={response.totalPages}
      filters={filters}
    />
  );
}

// ----------------------------------------
//  Auth Content
// ----------------------------------------
async function JobListContentLoader(props: PageProps) {
  const searchParams = await props.searchParams;

  const page =
    typeof searchParams.page === "string" ? Number(searchParams.page) : 1;

  const jobType =
    typeof searchParams.jobType === "string"
      ? searchParams.jobType.split(",")
      : [];

  const jobMode =
    typeof searchParams.jobMode === "string"
      ? searchParams.jobMode.split(",")
      : [];

  const location =
    typeof searchParams.location === "string"
      ? searchParams.location.split(",")
      : [];

  const search =
    typeof searchParams.search === "string" ? searchParams.search : "";

  const filters = { page, jobType, jobMode, location, search };

  return <JobListContent filters={filters} />;
}

// ----------------------------------------
//  Page component
// ----------------------------------------
export default async function JobListPage(props: PageProps) {
  return (
    <Suspense fallback={<JobListSkeleton isSearch={true} />}>
      <JobListContentLoader {...props} />
    </Suspense>
  );
}
