import { Skeleton } from "../ui/skeleton";
import { JobCardSkeleton } from "./job-card-skeleton";

export function JobListSkeleton({
  isEmployer = false,
  isSearch = false,
}: {
  isSearch?: boolean;
  isEmployer?: boolean;
}) {
  return (
    <div className="min-h-screen max-w-custom w-full pt-32 pb-16 mx-auto px-6 text-transparent">
      <div className="mb-6 flex flex-col sm:flex-row sm:items-end sm:justify-between text-transparent">
        <Skeleton className="w-32 font-bold h-[37.6px]">Jobs - 10</Skeleton>
        {isSearch && (
          <div className="relative sm:max-w-md w-full flex items-center gap-2 sm:gap-4 mt-4 sm:mt-0">
            <Skeleton className="h-9 w-full">Search</Skeleton>
            <Skeleton className="h-9 w-20">Filter</Skeleton>
          </div>
        )}
        {isEmployer && (
          <Skeleton className="mt-4 sm:mt-0 w-full sm:w-fit border h-[37.6px]">
            Create New Job
          </Skeleton>
        )}
      </div>

      {isEmployer && (
        <div className="mb-6 grid grid-cols-3 gap-4 sm:gap-6">
          {[1, 2, 3].map((num) => (
            <Skeleton key={num} className="rounded-xl border p-4 sm:p-6">
              <span className="ml-2 text-xl font-semibold">1</span>
            </Skeleton>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 gap-6">
        {[1, 2, 3, 4, 5].map((num) => (
          <JobCardSkeleton key={num} />
        ))}
      </div>
      <JobCardSkeleton />
    </div>
  );
}
