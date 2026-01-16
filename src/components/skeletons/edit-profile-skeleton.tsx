import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Skeleton } from "../ui/skeleton";

export function EditProfileSkeleton() {
  return (
    <div className="min-h-screen max-w-custom w-full pt-32 pb-16 mx-auto px-4">
      <div className="max-w-xl w-full mx-auto">
        <Card className="text-transparent">
          <CardHeader className="border-b">
            <CardTitle>
              <Skeleton className="text-lg font-bold w-[40%]">
                Edit Employer Profile
              </Skeleton>
            </CardTitle>
            <CardDescription>
              <Skeleton className="text-transparent w-[80%]">
                Complete your employer profile by filling in the details below.
              </Skeleton>
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="space-y-4">
                <Skeleton className="h-28 w-28 rounded-xl" />
                <Skeleton className="h-5 w-[60%]" />
              </div>
              <div className="space-y-6">
                <div>
                  <Skeleton className="h-5 w-[20%]" />
                  <Skeleton className="h-9 mt-2" />
                </div>
                <div>
                  <Skeleton className="h-5 w-[15%]" />
                  <Skeleton className="h-9 mt-2" />
                </div>
                <div>
                  <Skeleton className="h-5 w-[18%]" />
                  <Skeleton className="h-9 mt-2" />
                </div>
                <div>
                  <Skeleton className="h-5 w-[10%]" />
                  <Skeleton className="h-9 mt-2" />
                </div>
                <div>
                  <Skeleton className="h-5 w-[22%]" />
                  <Skeleton className="h-9 mt-2" />
                </div>
                <div>
                  <Skeleton className="h-5 w-[22%]" />
                  <Skeleton className="h-9 mt-2" />
                  <Skeleton className="h-62.5 mt-2" />
                </div>
              </div>
            </div>
          </CardContent>
          <CardFooter className="grid grid-cols-2 gap-2 sm:gap-4 border-t pt-6">
            <Skeleton className="h-9" />
            <Skeleton className="h-9" />
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
