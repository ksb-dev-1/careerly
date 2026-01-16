import { JobCardSkeleton } from "./job-card-skeleton";
import JobDescriptionSkeleton from "./job-description-skeleton";

export function JobDetailsSkeleton() {
  return (
    <div className="min-h-screen max-w-custom w-full pt-32 pb-16 mx-auto px-6 space-y-6">
      <JobCardSkeleton />
      <JobDescriptionSkeleton />
    </div>
  );
}
