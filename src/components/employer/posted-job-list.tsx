// ----------------------------------------
// Imports
// ----------------------------------------
import Link from "next/link";

// lib
import { JobWithApplicationCount } from "@/lib/employer/fetch-posted-jobs";

// Components
import { JobCardHeader } from "@/components/job-card-header";
import { JobCardMetadata } from "@/components/job-card-metadata";
import { JobCardFooter } from "@/components/job-card-footer";
import { EditLink } from "@/components/edit-link";
import { JobPagination } from "@/components/pagination";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

// 3rd Party
import { User, FileText, Plus, BriefcaseBusinessIcon } from "lucide-react";
import { JobStatus } from "@/generated/prisma/client";

// ----------------------------------------
// Stat Card
// ----------------------------------------
interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: number;
}

function StatCard({ icon, label, value }: StatCardProps) {
  return (
    <div className="rounded-xl border bg-card p-4 sm:p-6 shadow-sm">
      <div className="flex items-center gap-2 text-sm">
        <span className="text-muted-foreground">{icon}</span>

        <span className="hidden sm:inline font-medium text-muted-foreground">
          {label}
        </span>

        <span className="ml-2 text-xl font-semibold">{value}</span>
      </div>
    </div>
  );
}

// ----------------------------------------
// Statistics Summary
// ----------------------------------------
interface StatisticsSummaryProps {
  totalJobs: number;
  totalOpenings: number;
  totalApplications: number;
}

export function StatisticsSummary({
  totalJobs,
  totalOpenings,
  totalApplications,
}: StatisticsSummaryProps) {
  const stats = [
    {
      label: "Jobs",
      value: totalJobs,
      icon: <BriefcaseBusinessIcon size={16} />,
    },
    {
      label: "Openings",
      value: totalOpenings,
      icon: <User size={16} />,
    },
    {
      label: "Applications",
      value: totalApplications,
      icon: <FileText size={16} />,
    },
  ] as const;

  return (
    <div className="mb-6 grid grid-cols-3 gap-4 sm:gap-6">
      {stats.map(({ label, value, icon }) => (
        <StatCard key={label} label={label} value={value} icon={icon} />
      ))}
    </div>
  );
}

// ----------------------------------------
// Job Card Component
// ----------------------------------------
function JobCard({ job }: { job: JobWithApplicationCount }) {
  const {
    id,
    role,
    companyName,
    jobStatus,
    applicationCount,
    openings,
    experience,
    salary,
    currency,
    jobType,
    jobMode,
    location,
    skills,
    updatedAt,
  } = job;

  const canNavigate = jobStatus === JobStatus.OPEN;

  const CardContent = (
    <Card
      className={`h-full transition-all ${
        canNavigate
          ? "hover:border-brand cursor-pointer"
          : "opacity-60 cursor-not-allowed"
      }`}
    >
      {/* Job Header */}
      <JobCardHeader
        role={role}
        companyName={companyName}
        jobStatus={jobStatus}
        openings={openings}
        applicationCount={applicationCount}
        isEmployer={true}
      />

      {/* Job Metadata */}
      <JobCardMetadata
        experience={experience}
        salary={salary}
        currency={currency}
        jobType={jobType}
        jobMode={jobMode}
        location={location}
        skills={skills}
      />

      {/* Job Footer */}
      <JobCardFooter variant="posted-job-list" postedOn={updatedAt} />
    </Card>
  );

  return (
    <div className="relative">
      {canNavigate ? (
        <Link href={`/employer/jobs/${id}`}>{CardContent}</Link>
      ) : (
        <div aria-hidden="true">{CardContent}</div>
      )}

      {/* Edit Job */}
      {jobStatus === JobStatus.OPEN && (
        <EditLink
          href={`/employer/jobs/${job.id}/edit`}
          className="absolute top-6 right-6 md:bottom-6 md:top-auto"
        />
      )}
    </div>
  );
}

// ----------------------------------------
// Main Component
// ----------------------------------------
interface PostedJobListProps {
  postedJobs: JobWithApplicationCount[];
  totalJobs: number;
  totalOpenings: number;
  totalApplications: number;
  totalPages: number;
}

export function PostedJobList({
  postedJobs,
  totalJobs,
  totalOpenings,
  totalApplications,
  totalPages,
}: PostedJobListProps) {
  return (
    <div className="min-h-screen max-w-custom w-full pt-32 pb-16 mx-auto px-4 sm:px-6">
      <div className="mb-6 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div className="w-fit flex items-center justify-center sm:justify-start gap-2 bg-brand/20 border border-brand/20 px-4 py-2 rounded-md text-brand">
          <BriefcaseBusinessIcon size={20} />
          <h1 className="text-base font-bold leading-tight">Posted Jobs</h1>
        </div>

        {/* Create new job link */}
        <Button
          asChild
          className="bg-brand text-white dark:text-background hover:bg-brand-hover"
        >
          <Link href="/employer/jobs/create" className="flex items-center">
            <Plus />
            Create New
          </Link>
        </Button>
      </div>

      <StatisticsSummary
        totalJobs={totalJobs}
        totalOpenings={totalOpenings}
        totalApplications={totalApplications}
      />

      <div className="grid grid-cols-1 gap-6">
        {postedJobs.map((job) => (
          <JobCard key={job.id} job={job} />
        ))}
      </div>

      <JobPagination totalPages={totalPages} />
    </div>
  );
}
