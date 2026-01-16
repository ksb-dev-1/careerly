"use client";

// ----------------------------------------
// Imports
// ----------------------------------------
import { Dispatch, SetStateAction, useState } from "react";

// actions
import { employerAction } from "@/actions/employer/employer-action";

// utils
import { cn } from "@/lib/tiptap-utils";

// components
import { Button } from "../ui/button";
import { Spinner } from "../spinner";

// 3rd party
import { toast } from "sonner";
import { ApplicationStatus } from "@/generated/prisma/browser";

// ----------------------------------------
// Props
// ----------------------------------------
interface EmployerActionsProps {
  jobId: string;
  applicantId: string;
  applicationId: string;
  setOpen: Dispatch<SetStateAction<boolean>>;
  applicationStatus: ApplicationStatus;
}

// ----------------------------------------
// Main Component
// ----------------------------------------
export function EmployerActions({
  jobId,
  applicantId,
  applicationId,
  setOpen,
  applicationStatus,
}: EmployerActionsProps) {
  const [pendingAction, setPendingAction] = useState<ApplicationStatus | null>(
    null
  );
  const [isLoading, setIsLoading] = useState<boolean>(false);

  // ----------------------------------------
  // Determine which actions are allowed
  // ----------------------------------------
  const canApprove = applicationStatus === ApplicationStatus.PENDING; // Only pending can be approved

  const canOffer =
    applicationStatus === ApplicationStatus.PENDING ||
    applicationStatus === ApplicationStatus.APPROVED; // Pending or approved can be offered

  const canReject =
    applicationStatus === ApplicationStatus.PENDING ||
    applicationStatus === ApplicationStatus.APPROVED; // Pending or approved can be rejected

  const visibleButtons = [canApprove, canOffer, canReject].filter(
    Boolean
  ).length;
  const gridColsClass = `grid-cols-${visibleButtons}`;

  console.log(gridColsClass);

  // ----------------------------------------
  // Handle action
  // ----------------------------------------
  async function handleAction(action: ApplicationStatus) {
    if (isLoading) return;

    setPendingAction(action);
    setIsLoading(true);

    try {
      const res = await employerAction(
        jobId,
        applicantId,
        applicationId,
        action
      );

      if (!res.success) {
        throw new Error(res.message || "Action failed");
      }

      toast.success(`Application ${action.toLowerCase()} successfully`);
      setTimeout(() => setOpen(false), 300);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Something went wrong";

      toast.error(message);
    } finally {
      setIsLoading(false);
      setPendingAction(null);
    }
  }

  return (
    <div
      className={cn(
        "my-4 grid gap-4",
        visibleButtons === 1 && "grid-cols-1",
        visibleButtons === 2 && "grid-cols-2",
        visibleButtons === 3 && "grid-cols-3"
      )}
    >
      {canApprove && (
        <Button
          variant="outline"
          onClick={() => handleAction(ApplicationStatus.APPROVED)}
          aria-label="Approve"
        >
          Approve
          {pendingAction === ApplicationStatus.APPROVED && isLoading && (
            <Spinner color="text-background dark:text-white" />
          )}
        </Button>
      )}

      {canOffer && (
        <Button
          variant="outline"
          onClick={() => handleAction(ApplicationStatus.OFFERED)}
          aria-label="Offer"
        >
          Offer
          {pendingAction === ApplicationStatus.OFFERED && isLoading && (
            <Spinner color="text-background dark:text-white" />
          )}
        </Button>
      )}

      {canReject && (
        <Button
          variant="outline"
          onClick={() => handleAction(ApplicationStatus.REJECTED)}
          aria-label="Reject"
        >
          Reject
          {pendingAction === ApplicationStatus.REJECTED && isLoading && (
            <Spinner color="text-background dark:text-white" />
          )}
        </Button>
      )}
    </div>
  );
}
