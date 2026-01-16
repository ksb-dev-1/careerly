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
import { ProfileSkeleton } from "@/components/skeletons/profile-skeleton";
import { JobSeekerProfile } from "@/components/job-seeker/job-seeker-profile";

// ----------------------------------------
// Metadata
// ----------------------------------------
export const metadata: Metadata = {
  title: "Profile - Careerly",
  description: "Manage your profile easily.",
};

// ----------------------------------------
// Profile Content
// ----------------------------------------
async function JobSeekerProfileContent({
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

  return <JobSeekerProfile details={response.data} jobSeekerId={jobSeekerId} />;
}

// ----------------------------------------
//  Auth Content
// ----------------------------------------
async function AuthContent() {
  const session = await auth();

  if (!session?.user.id) redirect("/sign-in");

  if (session.user.role !== UserRole.JOB_SEEKER) {
    return (
      <UnauthorizedError message="Fetching job seeker profile is restricted to users with the Job Seeker role." />
    );
  }

  return <JobSeekerProfileContent jobSeekerId={session.user.id} />;
}

// ----------------------------------------
//  Page component
// ----------------------------------------
export default async function JobSeekerProfilePage() {
  return (
    <Suspense fallback={<ProfileSkeleton />}>
      <AuthContent />
    </Suspense>
  );
}
