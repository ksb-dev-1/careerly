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

// components
import { UnauthorizedError } from "@/components/errors/unauthorized-error";
import { CreateOrEditJobFormSkeleton } from "@/components/skeletons/create-or-edit-job-form-skeleton";
import { CreateNewJobForm } from "@/components/employer/create-new-job-form";

// ----------------------------------------
// Metadata
// ----------------------------------------
export const metadata: Metadata = {
  title: "Create New Job - Careerly",
  description: "Create and post new job opportunities effortlessly.",
};

// ----------------------------------------
//  Content Loader
// ----------------------------------------
async function CreateNewJobContentLoader() {
  const session = await auth();

  if (!session?.user.id) redirect("sign-in");

  if (session.user.role !== UserRole.EMPLOYER) {
    return (
      <UnauthorizedError message="Creating job is restricted to users with the Employer role." />
    );
  }

  return <CreateNewJobForm />;
}

// ----------------------------------------
//  Page component
// ----------------------------------------
export default async function CreateNewJobPage() {
  return (
    <Suspense fallback={<CreateOrEditJobFormSkeleton />}>
      <CreateNewJobContentLoader />
    </Suspense>
  );
}
