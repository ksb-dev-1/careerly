// ----------------------------------------
// Imports
// ----------------------------------------

// lib
import { JobWithApplicationCount } from "@/lib/employer/fetch-posted-jobs";
import { JobApplicant } from "@/lib/employer/fetch-posted-job-details";

// components
import { ApplicantDetails } from "@/components/employer/applicant-details";
import { CloseJob } from "@/components/employer/close-job";
import { JobCardHeader } from "@/components/job-card-header";
import { JobCardMetadata } from "@/components/job-card-metadata";
import { JobCardFooter } from "@/components/job-card-footer";
import { EditLink } from "@/components/edit-link";
import { JobDescription } from "@/components/job-description";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

// ----------------------------------------
// Job Card
// ----------------------------------------
export function JobCard({ postedJob }: { postedJob: JobWithApplicationCount }) {
  const {
    id,
    role,
    companyName,
    updatedAt,
    jobStatus,
    experience,
    salary,
    currency,
    jobType,
    jobMode,
    location,
    skills,
    applicationCount,
    openings,
  } = postedJob;

  return (
    <div className="relative">
      <Card className="h-full">
        {/* Job card header */}
        <JobCardHeader
          role={role}
          companyName={companyName}
          jobStatus={jobStatus}
          openings={openings}
          applicationCount={applicationCount}
          isEmployer={true}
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
          showAllSkills={true}
        />

        {/* Job card footer */}
        <JobCardFooter
          variant="posted-job-details"
          postedOn={updatedAt}
          jobId={id}
        />
      </Card>

      {/* Edit job link */}
      <EditLink
        href={`/employer/jobs/${id}/edit`}
        className="absolute top-6 right-6 md:bottom-6 md:top-auto"
      />
    </div>
  );
}

// ----------------------------------------
// Applicant List
// ----------------------------------------
interface ApplicantListProps {
  jobId: string;
  applicants: JobApplicant[];
}

function ApplicantList({ applicants, jobId }: ApplicantListProps) {
  return (
    <Card id="applicant-list">
      <CardHeader>
        <CardTitle className="font-bold">Applications</CardTitle>
        <CardDescription>
          List of applicants applied for this job
        </CardDescription>
      </CardHeader>
      <Separator />
      <CardContent>
        {applicants.length > 0 ? (
          <ApplicantDetails applicants={applicants} jobId={jobId} />
        ) : (
          <p className="text-muted-foreground">
            There are currently no applications for this job.
          </p>
        )}
      </CardContent>
    </Card>
  );
}

// ----------------------------------------
// Main Component
// ----------------------------------------
interface PostedJobDetailsProps {
  postedJob: JobWithApplicationCount;
  applicants: JobApplicant[];
}

export function PostedJobDetails({
  postedJob,
  applicants,
}: PostedJobDetailsProps) {
  return (
    <div className="min-h-screen max-w-custom w-full pt-32 pb-16 mx-auto px-6 space-y-6">
      {/* Job card */}
      <JobCard postedJob={postedJob} />

      {/* Job description */}
      <JobDescription description={postedJob.description} />

      {/* Applicant List */}
      <ApplicantList jobId={postedJob.id} applicants={applicants} />

      {/* Close Job Button */}
      <CloseJob jobId={postedJob.id} jobStatus={postedJob.jobStatus} />
    </div>
  );
}
