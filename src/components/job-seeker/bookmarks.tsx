// ----------------------------------------
// Imports
// ----------------------------------------
import Link from "next/link";

// lib
import { BookmarksWithIsApplied } from "@/lib/job-seeker/fetch-bookmarks";

// components
import { JobCardHeader } from "@/components/job-card-header";
import { JobCardMetadata } from "@/components/job-card-metadata";
import { JobCardFooter } from "@/components/job-card-footer";
import { BookmarkButton } from "@/components/job-seeker/bookmark-button";
import { Card } from "@/components/ui/card";

// 3rd Party
import { JobStatus } from "@/generated/prisma/client";
import { BookmarkCheck } from "lucide-react";

// ----------------------------------------
// Job Card Component
// ----------------------------------------
function JobCard({ job }: { job: BookmarksWithIsApplied }) {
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
    isDeleted,
  } = job;

  const appliedInfo = { appliedOn, applicationStatus };

  const canNavigate = jobStatus === JobStatus.OPEN && !isDeleted;

  const CardContent = (
    <Card
      className={`h-full transition-all ${
        canNavigate
          ? "hover:border-brand cursor-pointer"
          : "opacity-60 cursor-not-allowed"
      }`}
    >
      <JobCardHeader
        role={role}
        companyName={companyName}
        jobStatus={jobStatus}
        appliedInfo={appliedInfo}
      />

      <JobCardMetadata
        experience={experience}
        salary={salary}
        currency={currency}
        jobType={jobType}
        jobMode={jobMode}
        location={location}
        skills={skills}
      />

      <JobCardFooter variant="job-list" postedOn={updatedAt} />
    </Card>
  );

  return (
    <div className="relative">
      {canNavigate ? (
        <Link href={`/job-seeker/jobs/${id}`}>{CardContent}</Link>
      ) : (
        <div aria-hidden="true">{CardContent}</div>
      )}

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
export function Bookmarks({
  bookmarks,
}: {
  bookmarks: BookmarksWithIsApplied[];
}) {
  return (
    <div className="min-h-screen max-w-custom w-full pt-32 pb-16 mx-auto px-6">
      <div className="w-fit flex items-center justify-center sm:justify-start gap-2 bg-brand/10 border border-brand/20 px-4 py-2 rounded-md text-brand mb-6">
        <BookmarkCheck size={20} />
        <h1 className="text-base font-bold leading-tight">
          Bookmarks - {bookmarks.length}
        </h1>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {bookmarks.map((job) => (
          <JobCard key={job.id} job={job} />
        ))}
      </div>
    </div>
  );
}
