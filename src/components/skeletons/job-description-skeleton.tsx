import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "../ui/card";
import { Separator } from "../ui/separator";
import { Skeleton } from "../ui/skeleton";

export default function JobDescriptionSkeleton() {
  return (
    <Card className="text-transparent">
      <CardHeader>
        <CardTitle className="font-bold">
          <Skeleton className="w-fit text-lg">Job Description</Skeleton>
        </CardTitle>
        <CardDescription>
          <Skeleton className="text-transparent h-5 w-fit">
            A detailed overview of the job and what it involves.
          </Skeleton>
        </CardDescription>
      </CardHeader>
      <Separator />
      <CardContent>
        <div>
          <Skeleton className="h-6 w-20 mb-4">Heading</Skeleton>
          <Skeleton className="h-5 mt-2 w-[50%]" />
          <Skeleton className="h-5 mt-2 w-[75%]" />
          <Skeleton className="h-5 mt-2 w-[60%]" />
          <Skeleton className="h-5 mt-2 w-[40%]" />
        </div>

        <div className="mt-10">
          <Skeleton className="h-6 w-28 mb-4">Heading</Skeleton>
          <Skeleton className="h-5 mt-2 w-[40%]" />
          <Skeleton className="h-5 mt-2 w-[55%]" />
          <Skeleton className="h-5 mt-2 w-[40%]" />
          <Skeleton className="h-5 mt-2 w-[30%]" />
        </div>

        <div className="mt-10">
          <Skeleton className="h-6 w-24 mb-4">Heading</Skeleton>
          <Skeleton className="h-5 mt-2 w-[40%]" />
          <Skeleton className="h-5 mt-2 w-[65%]" />
          <Skeleton className="h-5 mt-2 w-[80%]" />
          <Skeleton className="h-5 mt-2 w-[35%]" />
        </div>
      </CardContent>
    </Card>
  );
}
