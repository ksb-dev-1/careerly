// ----------------------------------------
// Imports
// ----------------------------------------
import Link from "next/link";
import Image from "next/image";

// lib
import { EmployerProfileData } from "@/lib/employer/fetch-employer-profile-details";

// components
import { Markdown } from "@/components/markdown";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

// 3rd party
import TurndownService from "turndown";
import {
  Building2,
  User,
  Mail,
  MapPin,
  Briefcase,
  Edit,
  SquarePen,
  CirclePlus,
} from "lucide-react";
import { EditLink } from "../edit-link";

// ----------------------------------------
// Helper Functions
// ----------------------------------------
function calculateProfileCompletion(details: EmployerProfileData) {
  const fields = [
    { key: "name", label: "Name", value: details.name },
    { key: "email", label: "Email", value: details.email },
    {
      key: "profileImage",
      label: "Profile Image",
      value: details.profileImage,
    },
    { key: "companyName", label: "Company Name", value: details.companyName },
    { key: "industry", label: "Industry", value: details.industry },
    { key: "location", label: "Location", value: details.location },
    { key: "about", label: "About", value: details.about },
  ];

  const filledFields = fields.filter(
    (field) =>
      field.value !== undefined &&
      field.value !== null &&
      field.value.toString().trim() !== ""
  );

  const missingFields = fields.filter(
    (field) =>
      field.value === undefined ||
      field.value === null ||
      field.value.toString().trim() === ""
  );

  const completion = Math.round((filledFields.length / fields.length) * 100);

  return {
    completion,
    missingFields: missingFields.map((f) => f.label),
  };
}

// ----------------------------------------
// User Details Component
// ----------------------------------------
interface UserDetailsProps {
  name: string | null | undefined;
  email: string;
  profileImage: string | null | undefined;
}

function UserDetails({ name, email, profileImage }: UserDetailsProps) {
  return (
    <Card className="relative w-full p-6 flex flex-col items-center md:items-start">
      {profileImage ? (
        <div className="relative w-20 h-20 rounded-xl border shadow-sm overflow-hidden">
          <Image
            src={profileImage}
            alt={name || "Profile"}
            fill
            className="object-cover"
            sizes="(max-width: 80px) 100vw, 80px"
            priority
          />
        </div>
      ) : (
        <div className="relative w-20 h-20 rounded-xl border flex items-center justify-center shadow-sm">
          <User size={48} className="text-brand" />
        </div>
      )}

      <div>
        <CardTitle className="text-center md:text-start capitalize font-bold">
          {name || "Anonymous User"}
        </CardTitle>
        <div className="flex items-center gap-2 mt-2 text-muted-foreground text-center md:text-start">
          <Mail className="w-4 h-4" />
          <span className="text-sm">{email}</span>
        </div>
      </div>

      {/* Edit profile link */}
      <EditLink
        href={`/employer/profile/edit`}
        className="absolute top-4 right-4"
      />
    </Card>
  );
}

// ----------------------------------------
// Profile Progress Component
// ----------------------------------------
interface ProfileProgressProps {
  completion: number;
  missingFields: string[];
}

function ProfileProgress({ completion, missingFields }: ProfileProgressProps) {
  return (
    <Card className="relative w-full space-y-0 gap-0">
      <CardHeader>
        <CardTitle className="font-bold">Profile Progress</CardTitle>
        <CardDescription>
          A stronger profile makes you more reliable.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <div className="flex justify-between items-center mb-1">
          <span />
          <span className="font-semibold">{completion}%</span>
        </div>

        <div className="h-2 bg-muted rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ${
              completion === 100
                ? "bg-brand"
                : completion > 70
                  ? "bg-orange-500"
                  : completion > 30
                    ? "bg-yellow-500"
                    : "bg-red-500"
            }`}
            style={{ width: `${completion}%` }}
          />
        </div>

        <div className={`${completion !== 100 ? "mt-4" : ""}`}>
          {completion === 100 ? (
            <p className="text-xs text-brand">
              Your profile is complete and visible to candidates
            </p>
          ) : (
            <div>
              <p className="text-sm">
                Provide follwing fields to complete your profile
              </p>

              <div className="flex items-center flex-wrap gap-2 mt-4">
                {missingFields.map((field) => (
                  <Badge
                    key={field}
                    variant="secondary"
                    className="text-muted-foreground"
                  >
                    {field}
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

// ----------------------------------------
// More about Employer Component
// ----------------------------------------
interface MoreAboutEmployerProps {
  hasProfile: boolean;
  companyName: string | null | undefined;
  industry: string | null | undefined;
  location: string | null | undefined;
  about: string;
}

function MoreAboutEmployer({
  companyName,
  industry,
  location,
  about,
}: MoreAboutEmployerProps) {
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="font-bold">Employer Details</CardTitle>
      </CardHeader>

      <CardContent>
        <div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Company Name */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm font-medium">
                <Building2 className="w-4 h-4 text-brand" />
                Company Name
              </div>
              <p className="text-sm text-muted-foreground">
                {companyName || "Not provided"}
              </p>
            </div>

            {/* Industry */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm font-medium">
                <Briefcase className="w-4 h-4 text-brand" />
                Industry
              </div>
              <p className="text-sm text-muted-foreground">
                {industry || "Not specified"}
              </p>
            </div>

            {/* Location */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm font-medium">
                <MapPin className="w-4 h-4 text-brand" />
                Location
              </div>
              <p className="text-sm text-muted-foreground">
                {location || "Not specified"}
              </p>
            </div>
          </div>

          <Separator className="my-6" />

          {/* About */}
          <h3 className="text-base font-semibold">About the Organization</h3>
          <div className="mt-4 text-sm text-muted-foreground">
            {about ? (
              <Markdown>{about}</Markdown>
            ) : (
              "Provide brief details about yourself or your company."
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// ----------------------------------------
// Quick Links Component
// ----------------------------------------
function QuickLinks() {
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="font-bold">Quick Links</CardTitle>
      </CardHeader>

      <CardContent className="space-y-3">
        <Link
          href="/employer/jobs"
          className="flex items-center text-brand gap-2 text-sm font-medium hover:tracking-wider transition-all"
        >
          <Briefcase className="w-4 h-4" />
          View Jobs
        </Link>

        <Link
          href="/employer/jobs/create"
          className="flex items-center text-brand gap-2 text-sm font-medium hover:tracking-wider transition-all"
        >
          <CirclePlus className="w-4 h-4" />
          Create New
        </Link>

        <Link
          href="/employer/profile/edit"
          className="flex items-center text-brand gap-2 text-sm font-medium hover:tracking-wider transition-all"
        >
          <Edit className="w-4 h-4" />
          Edit Profile
        </Link>
      </CardContent>
    </Card>
  );
}

// ----------------------------------------
// Main Component
// ----------------------------------------
export function EmployerProfile({ details }: { details: EmployerProfileData }) {
  const turndown = new TurndownService();

  const {
    name,
    email,
    profileImage,
    hasProfile,
    companyName,
    industry,
    location,
    about,
  } = details;

  const markdown = turndown.turndown(about ? about : "");
  const { completion, missingFields } = calculateProfileCompletion(details);

  return (
    <div className="min-h-screen max-w-custom w-full pt-32 pb-16 mx-auto px-6">
      <div className="flex flex-col md:flex-row items-start gap-6">
        <div className="w-full md:w-100 space-y-6">
          <UserDetails name={name} email={email} profileImage={profileImage} />
          {/* Quick Links */}
          <div className="hidden md:flex">
            <QuickLinks />
          </div>

          {/* Profile Progress */}
          <div className="flex md:hidden">
            <ProfileProgress
              completion={completion}
              missingFields={missingFields}
            />
          </div>
        </div>
        <div className="w-full space-y-6">
          {/* Profile Progress */}
          <div className="hidden md:flex">
            <ProfileProgress
              completion={completion}
              missingFields={missingFields}
            />
          </div>

          {/* Employer or Company Details */}
          <MoreAboutEmployer
            hasProfile={hasProfile}
            companyName={companyName}
            industry={industry}
            location={location}
            about={markdown}
          />

          {/* Quick Links */}
          <div className="flex md:hidden">
            <QuickLinks />
          </div>
        </div>
      </div>
    </div>
  );
}
