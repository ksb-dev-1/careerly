import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Separator } from "../ui/separator";
import { Skeleton } from "../ui/skeleton";

function UserDetailsSkeleton() {
  return (
    <Card className="relative w-full p-6 flex flex-col items-center md:items-start text-transparent h-[197.6px]">
      <Skeleton className="relative w-20 h-20 rounded-full border flex items-center justify-center shadow-sm" />

      <div className="flex flex-col items-center md:items-start text-sm">
        <Skeleton className="w-fit text-center md:text-start capitalize font-bold">
          User Name
        </Skeleton>
        <Skeleton className="flex items-center gap-2 mt-2 text-center md:text-start">
          johndoe@gmail.com
        </Skeleton>
      </div>

      <Skeleton className="border h-9 w-9 rounded-md absolute top-4 right-4" />
    </Card>
  );
}

function QuickLinksSkeleton() {
  return (
    <Card className="w-full gap-0! text-transparent">
      <CardHeader>
        <CardTitle>
          <Skeleton className="text-lg font-bold">Quick Links</Skeleton>
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-3 mt-4">
        {[1, 2, 3, 4].map((num) => (
          <Skeleton key={num} className="text-sm font-medium w-[65%]">
            Quick Link
          </Skeleton>
        ))}
      </CardContent>
    </Card>
  );
}

function ProfileProgressSkeleton() {
  return (
    <Card className="relative w-full space-y-0 gap-0 text-transparent h-[203.19px]">
      <CardHeader>
        <CardTitle>
          <Skeleton className="w-fit text-lg font-bold">
            Profile Progress
          </Skeleton>
        </CardTitle>
        <CardDescription>
          <Skeleton className="w-fit text-transparent">
            A stronger profile increases your chances of getting hired.
          </Skeleton>
        </CardDescription>
      </CardHeader>

      <CardContent className="mt-6">
        <Skeleton className="h-2 rounded-full" />

        <Skeleton className="h-5 my-4 w-[75%]" />

        <div className="flex items-center flex-wrap gap-2 mt-4">
          {[1, 2, 3, 4].map((num) => (
            <Skeleton
              key={num}
              className="w-20 px-2 py-0.5 rounded-full text-xs"
            >
              skill
            </Skeleton>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function MoreAboutJobSeekerSkeleton() {
  return (
    <Card className="w-full text-transparent">
      <CardHeader>
        <CardTitle>
          <Skeleton className="text-lg font-bold">More Details</Skeleton>
        </CardTitle>
      </CardHeader>

      <Separator />

      <CardContent>
        <div className="space-y-6">
          {/* Top details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Skills */}
            <div className="space-y-4">
              <Skeleton className="w-fit flex items-center gap-2 text-sm font-semibold">
                Skills
              </Skeleton>

              <div className="flex flex-wrap gap-2">
                {[1, 2, 3, 4].map((num) => (
                  <Skeleton key={num} className="px-2 py-0.5 rounded-full w-20">
                    skill
                  </Skeleton>
                ))}
              </div>
            </div>

            {/* Experience */}
            <div className="space-y-4">
              <Skeleton className="w-fit flex items-center gap-2 text-sm font-semibold">
                Experience
              </Skeleton>
              <Skeleton className="text-sm">2 years</Skeleton>
            </div>

            {/* Location */}
            <div className="space-y-4">
              <Skeleton className="w-fit flex items-center gap-2 text-sm font-semibold">
                Location
              </Skeleton>
              <Skeleton className="text-sm">Seattle, USA</Skeleton>
            </div>
          </div>

          <Separator />

          {/* Projects */}
          <div className="space-y-2">
            <Skeleton className="w-fit text-sm font-semibold">
              Projects
            </Skeleton>

            <div className="space-y-1 text-sm">
              {[1, 2].map((num) => (
                <Skeleton key={num} className="w-28">
                  link
                </Skeleton>
              ))}
            </div>
          </div>

          {/* Social links */}
          <div className="space-y-2">
            <Skeleton className="w-fit text-sm font-semibold">
              Projects
            </Skeleton>

            <div className="space-y-1 text-sm">
              {[1, 2].map((num) => (
                <Skeleton key={num} className="w-28">
                  link
                </Skeleton>
              ))}
            </div>
          </div>

          <Separator />

          {/* About */}
          <div className="space-y-2">
            <Skeleton className="w-fit text-sm font-semibold">About</Skeleton>

            <Skeleton className="text-sm">Not provided</Skeleton>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export function ProfileSkeleton() {
  return (
    <div className="min-h-screen max-w-custom w-full pt-32 pb-16 mx-auto px-6">
      <div className="flex flex-col md:flex-row items-start gap-6 text-transparent">
        <div className="w-full md:w-100 space-y-6">
          {/* User Details */}
          <UserDetailsSkeleton />

          {/* Quick Links */}
          <div className="hidden md:flex">
            <QuickLinksSkeleton />
          </div>

          {/* Profile Progress */}
          <div className="flex md:hidden">
            <ProfileProgressSkeleton />
          </div>
        </div>
        <div className="w-full space-y-6">
          {/* Profile Progress */}
          <div className="hidden md:flex">
            <ProfileProgressSkeleton />
          </div>

          {/* Employer or Company Details */}
          <MoreAboutJobSeekerSkeleton />

          {/* Quick Links */}
          <div className="flex md:hidden">
            {" "}
            <QuickLinksSkeleton />{" "}
          </div>
        </div>
      </div>
    </div>
  );
}
