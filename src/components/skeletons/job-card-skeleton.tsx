import Link from "next/link";
import { Skeleton } from "../ui/skeleton";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";

export function JobCardSkeleton() {
  return (
    <div className="relative">
      <Link href="#">
        <Card className="h-full text-transparent!">
          {/* Job card header */}
          <CardHeader className="flex flex-col md:items-start md:flex-row md:justify-between">
            <div className="flex flex-col">
              {/* Role  */}
              <CardTitle className="text-lg w-50 font-bold">
                <Skeleton>Role</Skeleton>
              </CardTitle>

              {/* Company name */}
              <CardDescription className="w-fit font-bold mt-1 text-transparent">
                <Skeleton>Company Name</Skeleton>
              </CardDescription>
            </div>

            <div className="flex items-center flex-wrap gap-2 mt-4 mb-2 md:mt-0">
              <Skeleton className="h-[21.59px] px-2 py-0.5 text-xs rounded-full">
                Pending
              </Skeleton>

              <Skeleton className="h-[21.59px] px-2 py-0.5 text-xs rounded-full">
                Open
              </Skeleton>
            </div>
          </CardHeader>

          {/* Job card metadata */}
          <CardContent>
            <Skeleton className="w-70 sm:w-100 text-sm">Metadata</Skeleton>

            {/* Skills */}
            <Skeleton className="mt-6 h-[21.59px] w-40 sm:w-60 px-2 py-0.5 text-xs rounded-full">
              skill
            </Skeleton>
          </CardContent>

          {/* Job card footer */}
          <CardFooter>
            {/* Posted on */}
            <Skeleton className="inline-block text-xs">1 day ago</Skeleton>
          </CardFooter>
        </Card>
      </Link>

      {/* Bookmark button / Edit link */}
      <Skeleton
        className="border absolute top-6 right-6 md:bottom-6 md:top-auto h-9 w-9 rounded-md"
        aria-hidden="true"
      />
    </div>
  );
}
