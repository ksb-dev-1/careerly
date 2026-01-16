"use client";

// ----------------------------------------
// Imports
// ----------------------------------------
import { useRouter } from "next/navigation";

// actions
import { closeJob } from "@/actions/employer/close-job";

// components
import { Spinner } from "@/components/spinner";
import { Button } from "@/components/ui/button";

// 3rd party
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { JobStatus } from "@/generated/prisma/browser";

export function CloseJob({
  jobId,
  jobStatus,
}: {
  jobId: string;
  jobStatus: JobStatus;
}) {
  const router = useRouter();

  // Tanstack mutation for editing job
  const { mutate, isPending } = useMutation({
    mutationFn: async () => {
      return await closeJob(jobId);
    },
    onSuccess: (response) => {
      if (response.success) {
        toast.success(response.message);

        router.push("/employer/jobs");
      } else {
        toast.error(response.message);
      }
    },
    onError: (error) => {
      console.error("Unexpected error while closing job:", error);
      toast.error("Something went wrong. Please try again.");
    },
  });

  // Handle form submit
  function handleCloseJob() {
    mutate();
  }

  return (
    <>
      {jobStatus === JobStatus.OPEN && (
        <Button
          disabled={isPending}
          aria-label={isPending ? "Closing" : "Close this Job"}
          className="w-full bg-red-100 text-red-600 border border-red-300 hover:bg-red-200 dark:bg-red-950 dark:text-red-500 dark:border-red-800 dark:hover:bg-red-950/60"
          onClick={handleCloseJob}
        >
          {isPending ? (
            <span className="flex items-center gap-1">
              <Spinner color="text-red-600 dark:text-red-500" /> Closing
            </span>
          ) : (
            "Close this Job"
          )}
        </Button>
      )}
    </>
  );
}
