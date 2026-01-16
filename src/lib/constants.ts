import { JobMode, JobType } from "@/generated/prisma/client";

export const jobTypeArr = {
  [JobType.FULL_TIME]: "Full Time",
  [JobType.PART_TIME]: "Part Time",
  [JobType.INTERNSHIP]: "Internship",
};

export const jobModeArr = {
  [JobMode.ONSITE]: "Onsite",
  [JobMode.REMOTE]: "Remote",
  [JobMode.HYBRID]: "Hybrid",
};
