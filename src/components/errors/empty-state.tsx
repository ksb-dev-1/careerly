// ----------------------------------------
// Imports
// ----------------------------------------
import Link from "next/link";

// 3rd party
import { Button } from "../ui/button";
import { FolderOpen } from "lucide-react";

// ----------------------------------------
// Interfaces and types
// ----------------------------------------
interface EmptyStateProps {
  message: string;
  href?: string;
  btnIcon?: React.ReactNode;
  btnLabel?: string;
}

// ----------------------------------------
// Main component
// ----------------------------------------
export function EmptyState({
  message,
  href,
  btnIcon,
  btnLabel,
}: EmptyStateProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center">
      <div className="relative h-10 w-10 rounded-lg bg-muted">
        <FolderOpen className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
      </div>
      <p className="font-bold text-lg">Nothing to show</p>
      <p className="text-muted-foreground max-w-sm text-center mt-1">
        {message}
      </p>
      {href && (
        <Button
          asChild
          className="bg-brand hover:bg-brand-hover! mt-4 font-semibold!"
        >
          <Link href={href}>
            {btnIcon}
            <span>{btnLabel}</span>
          </Link>
        </Button>
      )}
    </div>
  );
}
