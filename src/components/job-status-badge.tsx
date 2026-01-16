// lib
import { getJobStatusColor } from "@/lib/utils";

// components
import { Badge } from "./ui/badge";

// 3rd party
import { JobStatus } from "@/generated/prisma/client";

export function JobStatusBadge({ jobStatus }: { jobStatus: JobStatus }) {
  const formattedStatus =
    jobStatus.charAt(0) + jobStatus.slice(1).toLowerCase();

  return (
    <Badge className={getJobStatusColor(jobStatus)} aria-label="job-status">
      {formattedStatus}
    </Badge>
  );
}
