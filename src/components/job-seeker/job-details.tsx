// ----------------------------------------
// Imports
// ----------------------------------------

// lib
import { getJobApplicationStatusColor } from "@/lib/utils";
import { JobDetailsWithBookmarkStatusAndApplicationStatus } from "@/lib/job-seeker/fetch-job-details";

// components
import { BookmarkButton } from "./bookmark-button";

// components
import { JobCardMetadata } from "@/components/job-card-metadata";
import { JobCardHeader } from "@/components/job-card-header";
import { JobDescription } from "@/components/job-description";
import { JobCardFooter } from "@/components/job-card-footer";
import { Card } from "@/components/ui/card";

// 3rd party
import { ApplicationStatus } from "@/generated/prisma/client";
import { Session } from "next-auth";

// ----------------------------------------
// Application Status Info Component
// ----------------------------------------
interface ApplicationStatusInfoProps {
  applicationStatus: ApplicationStatus;
  appliedOn: Date | null;
}

function ApplicationStatusInfo({
  applicationStatus,
  appliedOn,
}: ApplicationStatusInfoProps) {
  function getMessage(status: ApplicationStatus) {
    switch (status) {
      case ApplicationStatus.PENDING:
        return "Your application has been received successfully and is now under review by the hiring team. You will be notified once there is an update.";

      case ApplicationStatus.APPROVED:
        return "Your application has been shortlisted. The hiring team will contact you soon regarding the next steps in the selection process.";

      case ApplicationStatus.OFFERED:
        return "Congratulations! You have received a job offer. Please review the offer details carefully and respond within the given timeline.";

      case ApplicationStatus.REJECTED:
        return "Thank you for applying. After careful consideration, your application was not selected for this role. We encourage you to apply for other opportunities.";

      default:
        return "There has been an update to your application status. Please log in to your account for more details.";
    }
  }

  return (
    <>
      {appliedOn ? (
        <div
          className={`${getJobApplicationStatusColor(applicationStatus)} p-4 rounded-xl shadow-sm`}
        >
          <p className="font-bold">
            Applied on - {new Date(appliedOn).toLocaleDateString()}
          </p>
          <p className="font-medium mt-2">{getMessage(applicationStatus)}</p>
        </div>
      ) : null}
    </>
  );
}

// ----------------------------------------
// Job Card Component
// ----------------------------------------
interface JobCardProps {
  job: JobDetailsWithBookmarkStatusAndApplicationStatus;
}

function JobCard({ job }: JobCardProps) {
  const {
    id,
    role,
    companyName,
    updatedAt,
    experience,
    salary,
    currency,
    jobType,
    jobMode,
    location,
    openings,
    skills,
    jobStatus,
    appliedOn,
    applicationStatus,
    isBookmarked,
    resume,
  } = job;

  const appliedInfo = { appliedOn, applicationStatus };

  return (
    <div className="relative">
      <Card className="h-full">
        {/* Job card header */}
        <JobCardHeader
          role={role}
          companyName={companyName}
          jobStatus={jobStatus}
          openings={openings}
          appliedInfo={appliedInfo}
        />

        {/* Job card metadata */}
        <JobCardMetadata
          experience={experience}
          salary={salary}
          currency={currency}
          jobType={jobType}
          jobMode={jobMode}
          location={location}
          skills={skills}
        />

        {/* Job card footer */}
        <JobCardFooter
          variant="job-details"
          postedOn={updatedAt}
          appliedOn={appliedOn}
          resume={resume}
          jobId={id}
        />
      </Card>

      {/* Bookmark Button */}
      <BookmarkButton
        jobId={id}
        isBookmarked={isBookmarked}
        className="absolute top-6 right-6 md:bottom-6 md:top-auto"
      />
    </div>
  );
}

// ----------------------------------------
// Main Component
// ----------------------------------------
interface JobDetailsProps {
  job: JobDetailsWithBookmarkStatusAndApplicationStatus;
}

export function JobDetails({ job }: JobDetailsProps) {
  return (
    <div className="min-h-screen max-w-custom w-full pt-32 pb-16 mx-auto px-6 space-y-6">
      {/* Job Card */}
      <JobCard job={job} />

      {/* Apply for Job Section */}
      <ApplicationStatusInfo
        applicationStatus={job.applicationStatus}
        appliedOn={job.appliedOn}
      />

      {/* Job Description */}
      <JobDescription description={job.description} />
    </div>
  );
}
