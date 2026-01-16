import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "../ui/card";
import { Separator } from "../ui/separator";
import { Skeleton } from "../ui/skeleton";

export function SignInFormSkeleton() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <Card className="max-w-sm w-full mx-auto text-transparent">
        <CardHeader>
          <CardTitle>
            <Skeleton className="w-[40%] h-7">Sign in to Careerly</Skeleton>
          </CardTitle>
          <CardDescription>
            <Skeleton className="text-transparent h-5">
              Enter your email below to sign in to your account
            </Skeleton>
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-4">
            {/* Email Sign-in Form */}
            <form className="flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <Skeleton className="w-[20%] h-3.5">Email</Skeleton>
                <Skeleton className="h-9" />
              </div>
              <Skeleton className="h-9" />
            </form>

            <Separator className="my-2" />

            {/* OAuth Sign-in Buttons */}
            <Skeleton className="h-9" />
            <Skeleton className="h-9" />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
