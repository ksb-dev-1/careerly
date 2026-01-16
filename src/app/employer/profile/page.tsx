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
import { fetchEmployerProfileDetails } from "@/lib/employer/fetch-employer-profile-details";

// components
import { UnauthenticatedError } from "@/components/errors/unauthenticated-error";
import { UnauthorizedError } from "@/components/errors/unauthorized-error";
import { EmptyState } from "@/components/errors/empty-state";
import { ServerError } from "@/components/errors/server-error";
import { ProfileSkeleton } from "@/components/skeletons/profile-skeleton";
import { EmployerProfile } from "@/components/employer/employer-profile";

// ----------------------------------------
// Metadata
// ----------------------------------------
export const metadata: Metadata = {
  title: "Employer Profile - Careerly",
  description: "Manage your profile easily.",
};

// ----------------------------------------
// Profile Content
// ----------------------------------------
async function EmployerProfileContent({ employerId }: { employerId: string }) {
  const response = await fetchEmployerProfileDetails(employerId);

  if (!response.success) {
    if (response.status === 401) {
      return <UnauthenticatedError message={response.message} />;
    }

    if (response.status === 404) {
      return <EmptyState message={response.message} />;
    }

    return <ServerError message={response.message} />;
  }

  return <EmployerProfile details={response.data} />;
}

// ----------------------------------------
//  Content Loader
// ----------------------------------------
async function EmployerProfileContentLoader() {
  const session = await auth();

  if (!session?.user.id) redirect("sign-in");

  if (session.user.role !== UserRole.EMPLOYER) {
    return (
      <UnauthorizedError message="Fetching employer profile details is restricted to users with the Employer role." />
    );
  }

  return <EmployerProfileContent employerId={session.user.id} />;
}

// ----------------------------------------
//  Page component
// ----------------------------------------
export default async function EmployerProfilePage() {
  return (
    <Suspense fallback={<ProfileSkeleton />}>
      <EmployerProfileContentLoader />
    </Suspense>
  );
}
