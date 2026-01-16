"use client";

// ----------------------------------------
// Imports
// ----------------------------------------
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

// components (local)
import { ApplyForJobButton } from "./apply-for-job-button";

// components
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";

// 3rd party
import { Resume } from "@/generated/prisma/browser";
import { Download } from "lucide-react";
import { useSession } from "next-auth/react";
import { toast } from "sonner";

// ----------------------------------------
// Helper Functions
// ----------------------------------------
const formatFileSize = (bytes: number) => {
  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(2)} KB`; // Shows KB for small files
  }
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`; // Shows MB for large files
};

// ----------------------------------------
// Apply For Job Dialog Component
// ----------------------------------------
interface ApplyForJobDialogProps {
  resume: Resume | null;
  jobId: string;
}

export function ApplyForJobDialog({ resume, jobId }: ApplyForJobDialogProps) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { data: session, status } = useSession();

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <form>
        {status === "loading" ? (
          <Skeleton className="h-9 sm:mr-11" aria-hidden="true" />
        ) : session?.user.id ? (
          <DialogTrigger asChild>
            <Button
              type="button"
              className="bg-brand hover:bg-brand-hover sm:mr-11"
            >
              Apply
            </Button>
          </DialogTrigger>
        ) : (
          <Button
            type="button"
            className="bg-brand hover:bg-brand-hover sm:mr-11"
            onClick={() => toast.error("Authentication Required!")}
          >
            Apply
          </Button>
        )}

        <DialogContent className="sm:max-w-106.25">
          <DialogHeader>
            <DialogTitle className="font-bold text-brand">
              Apply for this Job
            </DialogTitle>
            <DialogDescription>
              Review your resume details before submitting your application.
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-4">
            {/* Resume Section */}
            <div>
              <h3 className="text-sm font-bold mb-2">Resume</h3>

              {resume ? (
                <div>
                  <div className="flex items-center justify-between rounded-md border p-3">
                    <div>
                      <p className="font-medium text-brand">
                        {resume.fileName}
                      </p>
                      {resume.fileSize && (
                        <p className="text-xs text-muted-foreground">
                          {formatFileSize(resume.fileSize)}
                        </p>
                      )}
                    </div>

                    <Button
                      type="button"
                      size="icon"
                      onClick={() => window.open(resume.url, "_blank")}
                      className="bg-brand/10 text-brand hover:bg-brand/20 border border-brand/20"
                      aria-label="download resume"
                    >
                      <Download />
                    </Button>
                  </div>

                  <div className="rounded-md border p-3 space-y-2 mt-6">
                    <p className="text-sm">
                      Do you want to update your resume before applying?
                    </p>

                    <Link
                      className="text-sm font-medium text-brand underline"
                      href={`/job-seeker/profile?callbackUrl=${encodeURIComponent(
                        pathname
                      )}`}
                    >
                      Upload new resume
                    </Link>

                    <p className="text-xs text-muted-foreground mt-1">
                      You will be redirected back to this job after uploading
                      your resume.
                    </p>
                  </div>

                  <ApplyForJobButton jobId={jobId} setOpen={setOpen} />
                </div>
              ) : (
                <div className="rounded-md border p-3 space-y-2">
                  <p className="text-sm">
                    A resume is required to apply for a job.
                  </p>

                  <Link
                    className="text-sm font-medium text-brand underline"
                    href={`/job-seeker/profile?callbackUrl=${encodeURIComponent(
                      pathname
                    )}`}
                  >
                    Upload resume
                  </Link>

                  <p className="text-xs text-muted-foreground mt-1">
                    You will be redirected back to this job after uploading your
                    resume.
                  </p>
                </div>
              )}
            </div>
          </div>

          {!resume && (
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">Cancel</Button>
              </DialogClose>
            </DialogFooter>
          )}
        </DialogContent>
      </form>
    </Dialog>
  );
}
