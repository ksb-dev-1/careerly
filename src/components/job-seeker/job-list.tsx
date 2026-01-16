// ----------------------------------------
// Imports
// ----------------------------------------
import Link from "next/link";

// lib
import { JobWithRelationships } from "@/lib/job-seeker/fetch-jobs";

// components
import { Filter } from "@/components/job-seeker/filter";
import { JobSearchInput } from "@/components/job-seeker/job-search-input";
import { ActiveFilters } from "@/components/job-seeker/active-filters";
import { BookmarkButton } from "@/components/job-seeker/bookmark-button";
import { JobCardHeader } from "@/components/job-card-header";
import { JobCardMetadata } from "@/components/job-card-metadata";
import { JobCardFooter } from "@/components/job-card-footer";
import { JobPagination } from "@/components/pagination";
import { Card } from "@/components/ui/card";

// 3rd Party
import { BriefcaseBusinessIcon, FolderOpen } from "lucide-react";

// ----------------------------------------
// Job Card Component
// ----------------------------------------
function JobCard({ job }: { job: JobWithRelationships }) {
  const {
    id,
    role,
    companyName,
    updatedAt,
    experience,
    salary,
    currency,
    jobType,
    jobMode,
    location,
    skills,
    jobStatus,
    isBookmarked,
    appliedOn,
    applicationStatus,
  } = job;

  const appliedInfo = { appliedOn, applicationStatus };

  return (
    <div key={id} className="relative">
      <Link href={`/job-seeker/jobs/${id}`}>
        <Card className="h-full hover:border-brand transition-all">
          {/* Job card header */}
          <JobCardHeader
            role={role}
            companyName={companyName}
            jobStatus={jobStatus}
            appliedInfo={appliedInfo}
          />

          {/* Job card metadata */}
          <JobCardMetadata
            experience={experience}
            salary={salary}
            currency={currency}
            jobType={jobType}
            jobMode={jobMode}
            location={location}
            skills={skills}
          />

          {/* Job card footer */}
          <JobCardFooter variant="job-list" postedOn={updatedAt} />
        </Card>
      </Link>

      {/* Bookmark button */}
      <BookmarkButton
        jobId={id}
        isBookmarked={isBookmarked}
        className="absolute top-6 right-6 md:bottom-6 md:top-auto"
      />
    </div>
  );
}

// ----------------------------------------
// Main Component
// ----------------------------------------
interface JobListProps {
  jobs: JobWithRelationships[];
  totalJobs: number;
  totalPages: number;
  filters: {
    page: number;
    jobType?: string[];
    jobMode?: string[];
    location?: string[];
    search?: string;
  };
}

export function JobList({
  jobs,
  totalJobs,
  totalPages,
  filters,
}: JobListProps) {
  const isFilterApplied =
    filters.search !== "" || filters.jobType?.length || filters.jobMode?.length;

  return (
    <div className="min-h-screen max-w-custom w-full pt-32 pb-16 mx-auto px-6">
      <div className="mb-6 flex flex-col sm:flex-row sm:items-end sm:justify-between">
        <div className="w-fit flex items-center justify-center sm:justify-start gap-2 bg-brand/10 border border-brand/20 px-4 py-2 rounded-md text-brand">
          <BriefcaseBusinessIcon size={20} />
          <h1 className="text-base font-bold leading-tight">
            Jobs - {totalJobs}
          </h1>
        </div>
        <div className="relative sm:max-w-md w-full flex items-center gap-2 sm:gap-4 mt-4 sm:mt-0">
          <JobSearchInput />
          <Filter />
        </div>
      </div>

      {isFilterApplied ? <ActiveFilters jobs={jobs} /> : null}

      {jobs.length === 0 ? (
        <div className="border h-96 p-6 flex flex-col items-center justify-center rounded-xl shadow-sm">
          <div className="relative h-10 w-10 rounded-lg bg-muted">
            <FolderOpen className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
          </div>
          <p className="font-bold text-xl mt-4">No results found 😕</p>
          <p className="text-muted-foreground mt-2">
            Try clearing some filters or adjusting your search.
          </p>
          <p className="text-muted-foreground mt-1">
            For better results, use the exact search term. For example:{" "}
            <code>react.js</code> instead of <code>react</code>.
          </p>
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-6">
        {jobs.map((job) => (
          <JobCard key={job.id} job={job} />
        ))}
      </div>

      {/* Pagination */}
      <JobPagination totalPages={totalPages} />
    </div>
  );
}
