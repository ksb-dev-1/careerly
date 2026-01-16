// ----------------------------------------
// Imports
// ----------------------------------------
// components
import { ApplicationStatusBadge } from "./application-status";
import { JobStatusBadge } from "./job-status-badge";
import { Badge } from "./ui/badge";
import { CardHeader, CardTitle, CardDescription } from "./ui/card";

// 3rd party
import { ApplicationStatus, JobStatus } from "@/generated/prisma/client";

// ----------------------------------------
// Types
// ----------------------------------------
type AppliedInfoType = {
  appliedOn: Date | null | undefined;
  applicationStatus: ApplicationStatus | undefined | null;
};

interface JobHeaderProps {
  role: string;
  companyName: string;
  jobStatus: JobStatus;
  appliedInfo?: AppliedInfoType;
  openings?: number;
  applicationCount?: number;
  isEmployer?: boolean;
}

// ----------------------------------------
// Main Component
// ----------------------------------------
export function JobCardHeader({
  role,
  companyName,
  jobStatus,
  appliedInfo,
  applicationCount,
  openings,
  isEmployer = false,
}: JobHeaderProps) {
  return (
    <CardHeader className="flex flex-col md:items-start md:flex-row md:justify-between">
      <div className="flex flex-col">
        {/* Role  */}
        <CardTitle className="text-lg font-bold">{role}</CardTitle>

        {/* Company name */}
        <CardDescription className="font-bold mt-1">
          {companyName}
        </CardDescription>
      </div>

      <div className="flex items-center flex-wrap gap-2 mt-4 mb-2 md:mt-0">
        {/* Openings */}
        {isEmployer && (
          <Badge variant="secondary" className="border!">
            Openings {openings}
          </Badge>
        )}

        {/* If employer show application count badge */}
        {isEmployer && applicationCount ? (
          <Badge variant="secondary">Applicantions {applicationCount}</Badge>
        ) : null}

        {/* If not employer show application status badge */}
        <ApplicationStatusBadge
          appliedOn={appliedInfo?.appliedOn}
          applicationStatus={appliedInfo?.applicationStatus}
        />

        {/* Job status */}
        <JobStatusBadge jobStatus={jobStatus} />
      </div>
    </CardHeader>
  );
}
