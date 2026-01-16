// ----------------------------------------
// Imports
// ----------------------------------------
import { Suspense } from "react";
import { Metadata } from "next";
import { redirect } from "next/navigation";

// auth
import { auth } from "@/auth";

// generated
import { UserRole } from "@/generated/prisma/client";

// lib
import { fetchPostedJobDetails } from "@/lib/employer/fetch-posted-job-details";

// components
import { UnauthenticatedError } from "@/components/errors/unauthenticated-error";
import { UnauthorizedError } from "@/components/errors/unauthorized-error";
import { EmptyState } from "@/components/errors/empty-state";
import { ServerError } from "@/components/errors/server-error";
import { CreateOrEditJobFormSkeleton } from "@/components/skeletons/create-or-edit-job-form-skeleton";
import { EditJobForm } from "@/components/employer/edit-job-form";

// 3rd party
import { ArrowLeft } from "lucide-react";

// ----------------------------------------
// Types
// ----------------------------------------
interface PageProps {
  params: Promise<{ jobId: string }>;
}

// ----------------------------------------
// Metadata
// ----------------------------------------
export const metadata: Metadata = {
  title: "Edit Job - Careerly",
  description: "Edit your posted job.",
};

// ----------------------------------------
// Edit job content
// ----------------------------------------
async function EditJobContent({
  employerId,
  jobId,
}: {
  employerId: string;
  jobId: string;
}) {
  const response = await fetchPostedJobDetails(employerId, jobId);

  if (!response.success) {
    if (response.status === 401) {
      return <UnauthenticatedError message={response.message} />;
    }

    if (response.status === 404) {
      return (
        <EmptyState
          message={response.message}
          href="/employer/posted-jobs"
          btnIcon={<ArrowLeft />}
          btnLabel="Back to Posted Jobs"
        />
      );
    }

    return <ServerError message={response.message} />;
  }

  return <EditJobForm postedJob={response.postedJob} />;
}

// ----------------------------------------
//  Auth Content
// ----------------------------------------
async function EditJobContentLoader(props: PageProps) {
  const session = await auth();
  const params = await props.params;
  const { jobId } = params;

  if (!session?.user.id) redirect("/sign-in");

  if (session.user.role !== UserRole.EMPLOYER) {
    return (
      <UnauthorizedError message="Editing posted job is restricted to users with the Employer role." />
    );
  }

  return <EditJobContent employerId={session.user.id} jobId={jobId} />;
}

// ----------------------------------------
// Page component
// ----------------------------------------
export default function EditJobPage(props: PageProps) {
  return (
    <Suspense fallback={<CreateOrEditJobFormSkeleton />}>
      <EditJobContentLoader {...props} />
    </Suspense>
  );
}
