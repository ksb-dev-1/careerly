import { Suspense } from "react";
import { redirect } from "next/navigation";

// auth
import { auth } from "@/auth";

// components
import { LoadingFallback } from "@/components/loading-fallback";

// generated
import { UserRole } from "@/generated/prisma/client";

async function CatchAllPageContent() {
  const session = await auth();

  // ❌ No user → home
  if (!session?.user) {
    redirect("/");
  }

  // ⚠️ User exists but no role
  if (!session.user.role) {
    redirect("/select-user-role");
  }

  // 👤 Job seeker
  if (session.user.role === UserRole.JOB_SEEKER) {
    redirect("/job-seeker/jobs?page=1");
  }

  // 🏢 Employer
  if (session.user.role === UserRole.EMPLOYER) {
    redirect("/employer/jobs?page=1");
  }

  // Fallback (never reached)
  redirect("/");

  return null;
}

export default async function CatchAllPage() {
  return (
    <Suspense fallback={<LoadingFallback color="text-brand" />}>
      <CatchAllPageContent />
    </Suspense>
  );
}
