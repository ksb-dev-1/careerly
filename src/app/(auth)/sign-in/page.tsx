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

// components (local)
import { SigninForm } from "@/components/sign-in/signin-form";

// components
import { SignInFormSkeleton } from "@/components/skeletons/sign-in-form-skeleton";

// ----------------------------------------
// Metadata
// ----------------------------------------
export const metadata: Metadata = {
  title: "Sign in - Careerly",
  description: "Sign in to your Careerly account to explore",
};

// ----------------------------------------
// Async content loaded after Suspense fallback
// ----------------------------------------
async function SignInPageContent() {
  const session = await auth();

  if (session?.user?.id) {
    switch (session.user.role) {
      case UserRole.JOB_SEEKER:
        redirect("/job-seeker/jobs?page=1");
        break;
      case UserRole.EMPLOYER:
        redirect("/employer/jobs?page=1");
        break;
      default:
        redirect("/select-user-role");
    }
  }

  return <SigninForm />;
}

// ----------------------------------------
// Root Page Component
// Wraps SignInPageContent in <Suspense> for loading fallback
// ----------------------------------------
export default async function SignInPage() {
  return (
    <Suspense fallback={<SignInFormSkeleton />}>
      <SignInPageContent />
    </Suspense>
  );
}
