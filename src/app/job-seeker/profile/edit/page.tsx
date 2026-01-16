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
import { fetchJobSeekerProfileDetails } from "@/lib/job-seeker/fetch-job-seeker-profile-details";

// components
import { UnauthenticatedError } from "@/components/errors/unauthenticated-error";
import { EmptyState } from "@/components/errors/empty-state";
import { ServerError } from "@/components/errors/server-error";
import { UnauthorizedError } from "@/components/errors/unauthorized-error";
import { EditProfileSkeleton } from "@/components/skeletons/edit-profile-skeleton";
import { EditJobSeekerProfileForm } from "@/components/job-seeker/edit-job-seeker-profile-form";

// ----------------------------------------
// Metadata
// ----------------------------------------
export const metadata: Metadata = {
  title: "Edit Profile - Careerly",
  description: "Edit your job seeker profile easily.",
};

// ----------------------------------------
// Edit Employer Profile Content
// ----------------------------------------
async function EditJobSeekerProfileContent({
  jobSeekerId,
}: {
  jobSeekerId: string;
}) {
  const response = await fetchJobSeekerProfileDetails(jobSeekerId);

  // Handle errors
  if (!response.success) {
    if (response.status === 401) {
      return <UnauthenticatedError message={response.message} />;
    }

    if (response.status === 404) {
      return <EmptyState message={response.message} />;
    }

    return <ServerError message={response.message} />;
  }

  return (
    <EditJobSeekerProfileForm
      jobSeekerId={jobSeekerId}
      details={response.data}
    />
  );
}

// ----------------------------------------
//  Auth Content
// ----------------------------------------
async function AuthContent() {
  const session = await auth();

  if (!session?.user.id) redirect("/sign-in");

  if (session.user.role !== UserRole.JOB_SEEKER) {
    return (
      <UnauthorizedError message="Editing job seeker profile is restricted to users with the Job Seeker role." />
    );
  }

  return <EditJobSeekerProfileContent jobSeekerId={session.user.id} />;
}

// ----------------------------------------
//  Page component
// ----------------------------------------
export default async function EditJobSeekerProfilePage() {
  return (
    <Suspense fallback={<EditProfileSkeleton />}>
      <AuthContent />
    </Suspense>
  );
}
