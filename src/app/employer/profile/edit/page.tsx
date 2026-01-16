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
import { ServerError } from "@/components/errors/server-error";
import { EmptyState } from "@/components/errors/empty-state";
import { EditProfileSkeleton } from "@/components/skeletons/edit-profile-skeleton";
import { EditEmployerProfileForm } from "@/components/employer/edit-employer-profile-form";

// ----------------------------------------
// Metadata
// ----------------------------------------
export const metadata: Metadata = {
  title: "Edit Profile - Careerly",
  description: "Edit your employer profile easily.",
};

// ----------------------------------------
// Edit Employer Profile Content
// ----------------------------------------
async function EditEmployerProfileContent({
  employerId,
}: {
  employerId: string;
}) {
  const response = await fetchEmployerProfileDetails(employerId);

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

  return <EditEmployerProfileForm details={response.data} />;
}

// ----------------------------------------
//  Content Loader
// ----------------------------------------
async function EditEmployerProfileContentLoader() {
  const session = await auth();

  if (!session?.user.id) redirect("sign-in");

  if (session.user.role !== UserRole.EMPLOYER) {
    return (
      <UnauthorizedError message="Fetching employer profile details is restricted to users with the Employer role." />
    );
  }

  return <EditEmployerProfileContent employerId={session.user.id} />;
}

// ----------------------------------------
//  Page component
// ----------------------------------------
export default async function EditEmployerProfilePage() {
  return (
    <Suspense fallback={<EditProfileSkeleton />}>
      <EditEmployerProfileContentLoader />
    </Suspense>
  );
}
