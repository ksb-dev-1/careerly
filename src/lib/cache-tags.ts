export const CacheTags = {
  jobs: "jobs",

  jobsBySeeker: (jobSeekerId: string | number) => `jobs-${jobSeekerId}`,

  jobDetails: (jobId: string | number) => `job-details-${jobId}`,
} as const;
