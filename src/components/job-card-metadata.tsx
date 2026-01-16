// ----------------------------------------
// Imports
// ----------------------------------------
// lib
import { formatJobTypeOrMode } from "@/lib/utils";

// components
import { CardContent } from "./ui/card";

// 3rd party
import {
  DollarSign,
  IndianRupee,
  Euro,
  Clock,
  Layers,
  MapPin,
  Shuffle,
  Wallet,
} from "lucide-react";
import { Currency, JobMode, JobType } from "@/generated/prisma/client";
import { Badge } from "./ui/badge";

// ----------------------------------------
// Currency Icon Component
// ----------------------------------------
function CurrencyIcon({ currency }: { currency: string }) {
  const currencyIcons = {
    USD: <DollarSign size={16} />,
    INR: <IndianRupee size={16} />,
    EUR: <Euro size={16} />,
  };

  return (
    currencyIcons[currency as keyof typeof currencyIcons] || (
      <DollarSign size={16} />
    )
  );
}

// ----------------------------------------
// Job Detail Row Component
// ----------------------------------------
interface JobDetailRowProps {
  icon: React.ReactNode;
  label: string | number;
  currency?: string;
  isLocation?: boolean;
}

function JobDetailRow({
  icon,
  label,
  currency,
  isLocation,
}: JobDetailRowProps) {
  const showText =
    isLocation && typeof label === "string" ? label.split(",")[0] : label;

  return (
    <div className="flex items-center text-sm gap-2 text-muted-foreground">
      <span>{icon}</span>
      <span className="flex items-center">
        {showText} {currency && <CurrencyIcon currency={currency} />}
      </span>
    </div>
  );
}

// ----------------------------------------
// Skills Component
// ----------------------------------------
interface SkillsProps {
  skills: string[];
  showAllSkills?: boolean;
}

function Skills({ skills, showAllSkills }: SkillsProps) {
  const skillsToShow = showAllSkills ? skills : skills.slice(0, 4);
  const remainingSkills = skills.length - 4;

  return (
    <div className="mt-6">
      {skills.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          {skillsToShow.map((skill, index) => (
            <Badge
              key={skill}
              variant="secondary"
              className="text-muted-foreground"
            >
              {skill}
            </Badge>
          ))}

          {!showAllSkills && remainingSkills > 0 && (
            <span className="text-sm text-gray-500 dark:text-gray-500">
              +{remainingSkills} more
            </span>
          )}
        </div>
      )}
    </div>
  );
}

// ----------------------------------------
// Job Metadata Component
// ----------------------------------------
interface JobMetadataProps {
  experience: string;
  salary: number;
  currency: Currency;
  jobType: JobType;
  jobMode: JobMode;
  location: string;
  skills: string[];
  showAllSkills?: boolean;
}

export function JobCardMetadata({
  experience,
  salary,
  currency,
  jobType,
  jobMode,
  location,
  skills,
  showAllSkills = false,
}: JobMetadataProps) {
  const jobDetails = [
    { icon: <Layers size={16} />, label: experience },
    { icon: <Wallet size={16} />, label: salary, currency },
    { icon: <Clock size={16} />, label: formatJobTypeOrMode(jobType) },
    { icon: <Shuffle size={16} />, label: formatJobTypeOrMode(jobMode) },
    {
      icon: <MapPin size={16} />,
      label: location || "Not specified",
      isLocation: true,
    },
  ];

  return (
    <CardContent>
      <div className="grid grid-cols-2 sm:flex sm:flex-wrap sm:items-center gap-4 sm:gap-6">
        {jobDetails.map((detail, index) => (
          <JobDetailRow
            key={index}
            icon={detail.icon}
            label={detail.label}
            currency={detail.currency}
            isLocation={detail.isLocation}
          />
        ))}
      </div>

      {/* Skills */}
      <Skills skills={skills} showAllSkills={showAllSkills} />
    </CardContent>
  );
}
