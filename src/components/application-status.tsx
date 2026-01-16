// lib
import { getJobApplicationStatusColor } from "@/lib/utils";

// components
import { Badge } from "./ui/badge";

// 3rd party
import { ApplicationStatus } from "@/generated/prisma/client";

interface ApplicationStatusProps {
  appliedOn: Date | null | undefined;
  applicationStatus: ApplicationStatus | undefined | null;
}

export function ApplicationStatusBadge({
  appliedOn,
  applicationStatus,
}: ApplicationStatusProps) {
  return (
    <>
      {appliedOn && applicationStatus && (
        <Badge className={`${getJobApplicationStatusColor(applicationStatus)}`}>
          {applicationStatus.charAt(0) +
            applicationStatus.substring(1).toLowerCase()}
        </Badge>
      )}
    </>
  );
}
