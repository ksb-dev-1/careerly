// 3rd party
import { Ban } from "lucide-react";

export function UnauthenticatedError({ message }: { message?: string }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-3">
      <div className="relative h-10 w-10 rounded-lg bg-muted">
        <Ban className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
      </div>
      <p className="font-bold text-lg">Unauthenticated - 401</p>
      <p className="text-muted-foreground">{message}</p>
    </div>
  );
}
