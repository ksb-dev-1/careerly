// ----------------------------------------
// Imports
// ----------------------------------------
import { Suspense } from "react";
import { redirect } from "next/navigation";

// components
import { LoadingFallback } from "@/components/loading-fallback";

// 3rd party
import { MailCheck } from "lucide-react";

interface VerifyEmailPageProps {
  searchParams: Promise<{
    provider?: string;
    type?: string;
  }>;
}

async function VerifyEmailPageContent(props: VerifyEmailPageProps) {
  const { provider, type } = await props.searchParams;

  //Simple check: must have both Auth.js parameters
  if (provider !== "resend" || type !== "email") {
    redirect("/sign-in");
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="max-w-md w-full bg-card border rounded-xl p-6 shadow-sm text-center">
        <div className="flex justify-center mb-4">
          <div className="h-12 w-12 rounded-full bg-brand/10 flex items-center justify-center">
            <MailCheck className="h-6 w-6 text-brand" />
          </div>
        </div>

        <h1 className="text-xl font-semibold">Check your email</h1>

        <p className="text-muted-foreground mb-6 leading-relaxed mt-2">
          We've sent a verification link to your email address. Click the link
          to securely sign in to your account.
        </p>

        <div className="bg-brand/5 border border-brand/10 rounded-lg p-4 mb-6">
          <p className="text-sm font-medium">
            Please check your inbox for an email from{" "}
            <span className="text-brand font-semibold">Careerly</span>
          </p>
        </div>

        <p className="mt-6 text-xs text-muted-foreground">
          Didn&apos;t receive the email? Check your spam folder or try again.
        </p>
      </div>
    </div>
  );
}

// ----------------------------------------
// Page component
// ----------------------------------------
export default function PostedJobDetailsPage(props: VerifyEmailPageProps) {
  return (
    <Suspense fallback={<LoadingFallback color="text-brand" />}>
      <VerifyEmailPageContent {...props} />
    </Suspense>
  );
}
