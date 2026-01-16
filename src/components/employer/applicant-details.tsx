"use client";

// ----------------------------------------
// Imports
// ----------------------------------------
import { useState } from "react";
import Image from "next/image";

// lib
import {
  dayMonthYearFormat,
  getJobApplicationStatusColor,
  relativeDate,
} from "@/lib/utils";
import { JobApplicant } from "@/lib/employer/fetch-posted-job-details";

// components
import { EmployerActions } from "@/components/employer/employer-actions";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";

// 3rd party
import {
  BriefcaseBusiness,
  CalendarCheck,
  CircleDot,
  ClipboardList,
  Download,
  Info,
  Layers,
  Link,
  MapPin,
  User,
} from "lucide-react";
import Markdown from "react-markdown";
import TurndownService from "turndown";

const formatFileSize = (bytes: number) =>
  bytes < 1024 * 1024
    ? `${(bytes / 1024).toFixed(2)} KB`
    : `${(bytes / (1024 * 1024)).toFixed(2)} MB`;

// ----------------------------------------
// Applicant Item with Sheet
// ----------------------------------------
function ApplicantItem({
  applicant,
  jobId,
}: {
  applicant: JobApplicant;
  jobId: string;
}) {
  const [open, setOpen] = useState(false);

  const turndown = new TurndownService();
  const markdown = turndown.turndown(
    applicant.user.jobSeekerProfile?.about || ""
  );

  const skills = applicant.user.jobSeekerProfile?.skills;
  const projects = applicant.user.jobSeekerProfile?.projects;
  const socials = applicant.user.jobSeekerProfile?.socials;

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      {/* Trigger */}
      <SheetTrigger asChild>
        <button
          type="button"
          className="cursor-pointer flex items-center justify-between group border-b py-4"
        >
          <div className="flex items-center gap-2">
            {/* Profile Image */}
            {applicant.user.image ? (
              <Image
                src={applicant.user.image}
                alt="profile-image"
                height={32}
                width={32}
                className="rounded-full object-cover"
              />
            ) : (
              <div className="h-8 w-8 rounded-full border flex items-center justify-center">
                <User className="h-4 w-4 text-muted-foreground" />
              </div>
            )}

            {/* User Name */}
            <span className="font-semibold capitalize group-hover:text-brand transition-colors">
              {applicant.user.name}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {/* Applied On */}
            <Badge variant="secondary">
              {relativeDate(applicant.appliedAt)}
            </Badge>

            {/* Application Status */}
            <Badge
              className={getJobApplicationStatusColor(
                applicant.applicationStatus
              )}
            >
              {applicant.applicationStatus.charAt(0) +
                applicant.applicationStatus.substring(1).toLowerCase()}
            </Badge>
          </div>
        </button>
      </SheetTrigger>
      <SheetContent className="p-0! gap-0!">
        {/* Header */}
        <SheetHeader className="px-4 pt-6">
          <SheetTitle className="text-base font-bold text-brand">
            Applicant Details
          </SheetTitle>
          <SheetDescription>
            Details of applicant applied for this job
          </SheetDescription>
        </SheetHeader>

        <Separator />

        {/* Scrollable Body */}
        <div className="overflow-y-auto mb-8">
          <div className="max-w-xl w-full mx-auto px-6">
            {/* Profile Image */}
            <div className="mt-8 flex items-center gap-4">
              {applicant.user.image ? (
                <Image
                  src={applicant.user.image}
                  alt="profile-image"
                  height={48}
                  width={48}
                  className="rounded-full object-cover border"
                />
              ) : (
                <div className="h-12 w-12 rounded-full border flex items-center justify-center bg-muted">
                  <User className="h-5 w-5 text-muted-foreground" />
                </div>
              )}

              <div className="flex flex-col">
                {/* User Name */}
                <span className="font-semibold text-base capitalize">
                  {applicant.user.name}
                </span>
                {/* Email */}
                <span className="text-sm text-muted-foreground">
                  {applicant.user.email}
                </span>
              </div>
            </div>

            {/* Resume */}
            {applicant.user.resume ? (
              <Alert className="my-6">
                <AlertDescription>
                  <div className="w-full flex justify-between items-center">
                    <div>
                      <p className="font-medium text-brand">
                        {applicant.user.resume.fileName}
                      </p>
                      {applicant.user.resume.fileSize && (
                        <p className="text-xs">
                          {formatFileSize(applicant.user.resume.fileSize)}
                        </p>
                      )}
                    </div>
                    <Button
                      size="icon"
                      onClick={() =>
                        window.open(applicant.user.resume!.url, "_blank")
                      }
                      className="bg-brand/20 hover:bg-brand/10 border border-brand/20 text-brand"
                    >
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                </AlertDescription>
              </Alert>
            ) : (
              <p className="my-6 text-muted-foreground">Not uploaded</p>
            )}

            {/* Details */}
            <div className="space-y-6 text-sm">
              <div className="flex justify-between">
                <p className="flex items-center gap-2">
                  <CalendarCheck size={16} className="text-brand" />
                  <span>Applied On</span>
                </p>
                <span className="text-muted-foreground">
                  {dayMonthYearFormat(applicant.appliedAt)}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <p className="flex items-center gap-2">
                  <CircleDot size={16} className="text-brand" />
                  <span>Status</span>
                </p>
                <Badge
                  className={getJobApplicationStatusColor(
                    applicant.applicationStatus
                  )}
                >
                  {applicant.applicationStatus.charAt(0) +
                    applicant.applicationStatus.substring(1).toLowerCase()}
                </Badge>
              </div>

              {/* Experience */}
              <div className="flex justify-between">
                <p className="flex items-center gap-2">
                  <BriefcaseBusiness size={16} className="text-brand" />
                  <span>Experience</span>
                </p>
                <span className="text-muted-foreground">
                  {applicant.user.jobSeekerProfile?.experience
                    ? `${applicant.user.jobSeekerProfile.experience} Years`
                    : "Not provided"}
                </span>
              </div>

              {/* Location */}
              <div className="flex justify-between">
                <p className="flex items-center gap-2">
                  <MapPin size={16} className="text-brand" />
                  <span>Location</span>
                </p>
                <span className="text-muted-foreground">
                  {applicant.user.jobSeekerProfile?.location || "Not provided"}
                </span>
              </div>

              {/* Skills */}
              <div>
                <p className="flex items-center gap-2">
                  <Layers size={16} className="text-brand" />
                  <span>Skills</span>
                </p>
                <div className="flex flex-wrap mt-2">
                  {skills?.length ? (
                    skills.map((skill, index) => (
                      <div key={skill}>
                        <span className="text-sm text-muted-foreground">
                          {skill}
                        </span>
                        {index < skills.length - 1 ? (
                          <span className="inline-block h-0.75 w-0.75 rounded-full bg-gray-500 mx-2.5" />
                        ) : null}
                      </div>
                    ))
                  ) : (
                    <span className="text-muted-foreground">Not provided</span>
                  )}
                </div>
              </div>

              {/* Projects */}
              <div>
                <p className="flex items-center gap-2">
                  <ClipboardList size={16} className="text-brand" />
                  <span>Projects</span>
                </p>
                <div className="flex flex-col gap-2 mt-2">
                  {projects?.length ? (
                    projects.map((project) => (
                      <a
                        key={project.link}
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-brand hover:text-brand-hover underline-offset-2 hover:underline"
                      >
                        {project.name}
                      </a>
                    ))
                  ) : (
                    <span className="text-muted-foreground">Not provided</span>
                  )}
                </div>
              </div>

              {/* Social Links */}
              <div>
                <p className="flex items-center gap-2">
                  <Link size={16} className="text-brand" />
                  <span>Social Links</span>
                </p>
                <div className="flex flex-col gap-2 mt-2">
                  {socials?.length ? (
                    socials.map((social) => (
                      <a
                        key={social.url}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-brand hover:text-brand-hover underline-offset-2 hover:underline"
                      >
                        {social.platform}
                      </a>
                    ))
                  ) : (
                    <span className="text-muted-foreground">Not provided</span>
                  )}
                </div>
              </div>

              {/* About */}
              <div>
                <p className="flex items-center gap-2">
                  <Info size={16} className="text-brand" />
                  <span>About</span>
                </p>
                <div className="text-muted-foreground leading-relaxed">
                  {markdown ? <Markdown>{markdown}</Markdown> : "Not provided"}
                </div>
              </div>
            </div>
          </div>
        </div>

        <Separator />

        <SheetFooter>
          <EmployerActions
            jobId={jobId}
            applicantId={applicant.user.id}
            applicationId={applicant.applicationId}
            setOpen={setOpen}
            applicationStatus={applicant.applicationStatus}
          />
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}

// ----------------------------------------
// Applicant Details (Simplified)
// ----------------------------------------
interface ApplicantDetailsProps {
  jobId: string;
  applicants: JobApplicant[];
}

export function ApplicantDetails({ applicants, jobId }: ApplicantDetailsProps) {
  return (
    <div className="flex flex-col">
      {applicants.map((applicant) => (
        <ApplicantItem
          key={applicant.user.id}
          applicant={applicant}
          jobId={jobId}
        />
      ))}
    </div>
  );
}
