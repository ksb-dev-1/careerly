// 3rd party
import { ServerOff } from "lucide-react";

export function ServerError({
  message = "Something went wrong. Please try again later.",
}: {
  message?: string;
}) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-3">
      <div className="relative h-10 w-10 rounded-lg bg-muted">
        <ServerOff className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
      </div>
      <p className="font-bold text-lg">Internal Server Error - 500</p>
      <p className="text-muted-foreground">{message}</p>
    </div>
  );
}
