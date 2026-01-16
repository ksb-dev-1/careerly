"use client";

// ----------------------------------------
// Imports
// ----------------------------------------
import { useRouter, usePathname, useSearchParams } from "next/navigation";

// lib
import { JobWithRelationships } from "@/lib/job-seeker/fetch-jobs";

// components
import { Badge } from "@/components/ui/badge";

// 3rd party
import { X } from "lucide-react";

// ----------------------------------------
// Types
// ----------------------------------------
type Job = {
  jobType: string[];
  jobMode: string[];
  location: string;
};

type ActiveFiltersProps = {
  jobs: JobWithRelationships[];
};

// ----------------------------------------
// Main Component
// ----------------------------------------
export function ActiveFilters({ jobs }: ActiveFiltersProps) {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  const search = searchParams.get("search") ?? "";
  const jobType = searchParams.get("jobType")?.split(",") ?? [];
  const jobMode = searchParams.get("jobMode")?.split(",") ?? [];
  const location = searchParams.get("location")?.split(",") ?? [];

  // build sets of matched values from jobs
  const matchedValues = {
    location: new Set(jobs.map((job) => job.location.toLowerCase())),
    jobType: new Set(jobs.map((job) => job.jobType.toLowerCase())),
    jobMode: new Set(jobs.map((job) => job.jobMode.toLowerCase())),
  };

  // Build list of active filters with type info
  const activeFilters = [
    ...(search.trim() ? [{ type: "search", value: search }] : []),
    ...jobType.map((value) => ({ type: "jobType", value })),
    ...jobMode.map((value) => ({ type: "jobMode", value })),
    ...location.map((value) => ({ type: "location", value })),
  ];

  function clearAllFilters() {
    const params = new URLSearchParams(searchParams.toString());

    // Remove all known filters
    ["search", "jobType", "jobMode", "location"].forEach((key) => {
      params.delete(key);
    });

    // Reset pagination
    params.set("page", "1");

    // Push the updated URL
    router.push(`${pathname}?${params.toString()}`);
  }

  return (
    <div className="mb-8 flex items-center flex-wrap gap-3">
      {activeFilters.map(({ type, value }) => {
        const lower = value.toLowerCase();
        let isMatched = true;

        if (type !== "search") {
          isMatched =
            matchedValues[type as keyof typeof matchedValues].has(lower);
        }

        return (
          <FilterTag
            key={`${type}-${value}`}
            value={value}
            type={type}
            isMatched={isMatched}
          />
        );
      })}
      {activeFilters.length > 1 ? (
        <Badge
          onClick={clearAllFilters}
          className="border bg-red-100 text-red-600 hover:bg-red-200 border-red-300 dark:bg-red-950/40 dark:text-red-500 dark:hover:bg-red-950 dark:border-red-800 cursor-default"
        >
          Clear all
        </Badge>
      ) : null}
    </div>
  );
}

function FilterTag({
  value,
  type,
  isMatched,
}: {
  value: string;
  type: string;
  isMatched: boolean;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  function removeFilter() {
    const params = new URLSearchParams(searchParams.toString());

    if (type === "search") {
      params.delete("search");
    } else {
      const current = params.get(type);
      if (!current) return;

      const values = current.split(",").filter((v) => v !== value);
      if (values.length === 0) params.delete(type);
      else params.set(type, values.join(","));
    }

    params.set("page", "1");
    router.push(`${pathname}?${params.toString()}`);
  }

  return (
    <Badge
      variant="secondary"
      className={`flex items-center gap-1 cursor-pointer ${
        isMatched ? "" : "opacity-40 line-through"
      }`}
      onClick={removeFilter}
    >
      {type === "search" ? value : formatEnumLabel(value)}
      <X className="h-3 w-3 text-red-600 hover:text-red-500 transition" />
    </Badge>
  );
}

function formatEnumLabel(value: string): string {
  return value
    .toLowerCase()
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}
