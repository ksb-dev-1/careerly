// ----------------------------------------
// Imports
// ----------------------------------------
import { Suspense } from "react";
import { redirect } from "next/navigation";

// components
import { LoadingFallback } from "@/components/loading-fallback";

// icons
import { MailX } from "lucide-react";

// ----------------------------------------
// Types
// ----------------------------------------
interface AuthErrorPageProps {
  searchParams: Promise<{
    error?: string;
  }>;
}

// ----------------------------------------
// Error mapping
// ----------------------------------------
const ERROR_MESSAGES: Record<string, string> = {
  EmailSignin: "We couldn’t send the sign-in email. Please try again later.",
  Configuration: "Authentication is not configured correctly.",
  AccessDenied: "You cancelled the sign-in request.",
  OAuthAccountNotLinked:
    "This email is already linked with another sign-in method.",
  CallbackRouteError: "Authentication failed. Please try again.",
};

// ----------------------------------------
// Page content
// ----------------------------------------
async function AuthErrorPageContent(props: AuthErrorPageProps) {
  const { error } = await props.searchParams;

  // Guard: must have an auth error
  if (!error || !ERROR_MESSAGES[error]) {
    redirect("/sign-in");
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="max-w-md w-full bg-card border rounded-xl p-6 shadow-sm text-center">
        {/* Icon */}
        <div className="flex justify-center mb-4">
          <div className="h-12 w-12 rounded-full bg-destructive/10 flex items-center justify-center">
            <MailX className="h-6 w-6 text-destructive" />
          </div>
        </div>

        {/* Title */}
        <h1 className="text-xl font-semibold">Sign-in failed</h1>

        {/* Message */}
        <p className="text-muted-foreground mb-6 leading-relaxed mt-2">
          {ERROR_MESSAGES[error]}
        </p>

        {/* Action */}
        <a
          href="/sign-in"
          className="inline-flex items-center justify-center rounded-lg bg-brand px-4 py-2 text-sm font-medium text-white hover:bg-brand-hover"
        >
          Back to sign in
        </a>

        {/* Help text */}
        <p className="mt-6 text-xs text-muted-foreground">
          If the problem persists, please contact support.
        </p>
      </div>
    </div>
  );
}

// ----------------------------------------
// Page wrapper
// ----------------------------------------
export default function AuthErrorPage(props: AuthErrorPageProps) {
  return (
    <Suspense fallback={<LoadingFallback color="text-destructive" />}>
      <AuthErrorPageContent {...props} />
    </Suspense>
  );
}
