"use client";

// ----------------------------------------
// Imports
// ----------------------------------------
import { useState } from "react";

// 3rd party
import { motion } from "framer-motion";
import {
  ListFilter,
  Search,
  Bookmark,
  Upload,
  Shuffle,
  Send,
  BriefcaseBusiness,
  SquarePen,
  Users,
  CircleCheckBig,
} from "lucide-react";
import { IconType } from "react-icons";

// ----------------------------------------
// Types
// ----------------------------------------
interface Feature {
  icon: IconType;
  title: string;
  desc: string;
}

// ----------------------------------------
// Job Seeker Features
// ----------------------------------------
const jobSeekerFeatures: Feature[] = [
  {
    icon: ListFilter,
    title: "Smart Filters",
    desc: "Easily narrow down job listings by location, role type, or work mode.",
  },
  {
    icon: Search,
    title: "Advanced Search",
    desc: "Quickly discover relevant opportunities using keywords, skills, or company names.",
  },
  {
    icon: Bookmark,
    title: "Bookmark Jobs",
    desc: "Save interesting job openings to revisit later and stay organized.",
  },
  {
    icon: Upload,
    title: "Upload Resume",
    desc: "Upload and manage your resume so employers can instantly view your profile.",
  },
  {
    icon: Shuffle,
    title: "Flexible Job Modes",
    desc: "Choose from remote, hybrid, or onsite roles that fit your lifestyle.",
  },
  {
    icon: Send,
    title: "Easy Apply",
    desc: "Apply to your chosen jobs quickly with a simple application flow.",
  },
];

// ----------------------------------------
// Employer Features
// ----------------------------------------
const employerFeatures: Feature[] = [
  {
    icon: BriefcaseBusiness,
    title: "Post Jobs Easily",
    desc: "Create and publish job listings in minutes using a simple, guided form.",
  },
  {
    icon: SquarePen,
    title: "Manage & Edit Jobs",
    desc: "Update job descriptions, requirements, or hiring status anytime.",
  },
  {
    icon: Users,
    title: "Track Applications",
    desc: "Manage and review all job applications in one organized dashboard.",
  },
  {
    icon: CircleCheckBig,
    title: "Hire Candidates",
    desc: "Accept, reject, or send job offers with a simple hiring workflow.",
  },
];

// ----------------------------------------
// Helper Components
// ----------------------------------------
function Header() {
  return (
    <div className="text-center mb-8 sm:mb-16 max-w-3xl mx-auto">
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
        Powerful <span className="text-brand">Features</span>
      </h2>
      <p className="md:text-lg text-muted-foreground max-w-2xl mx-auto">
        Features designed to make hiring and job searching simple and effective.
      </p>
    </div>
  );
}

function Toggle({
  mode,
  setMode,
}: {
  mode: "jobseeker" | "employer";
  setMode: (mode: "jobseeker" | "employer") => void;
}) {
  return (
    <div className="flex justify-center mb-10">
      <div className="relative flex w-65 rounded-full border bg-card p-1 shadow-sm">
        {/* Sliding Indicator */}
        <motion.div
          layout
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className={`absolute top-1 bottom-1 w-1/2 rounded-full bg-brand`}
          style={{
            left: mode === "jobseeker" ? "4px" : "calc(50% - 4px)",
          }}
        />

        {/* Job Seeker */}
        <button
          onClick={() => setMode("jobseeker")}
          className={`relative z-10 w-1/2 py-2 font-medium transition-colors
        ${
          mode === "jobseeker"
            ? "text-white dark:text-background"
            : "text-muted-foreground hover:text-brand"
        }`}
        >
          Job Seeker
        </button>

        {/* Employer */}
        <button
          onClick={() => setMode("employer")}
          className={`relative z-10 w-1/2 py-2 font-medium transition-colors
        ${
          mode === "employer"
            ? "text-white dark:text-background"
            : "text-muted-foreground hover:text-brand"
        }`}
        >
          Employer
        </button>
      </div>
    </div>
  );
}

function FeaturesSection({
  features,
  mode,
}: {
  features: Feature[];
  mode: "jobseeker" | "employer";
}) {
  return (
    <motion.div
      key={mode}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className={`grid grid-cols-1 sm:grid-cols-2 ${
        mode === "jobseeker" ? "lg:grid-cols-3" : ""
      } gap-6`}
    >
      {features.map((feature, index) => (
        <motion.div
          key={feature.title}
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          viewport={{ once: true }}
        >
          <div className="h-full border p-4 md:p-6 rounded-xl shadow-sm bg-card">
            <div className="flex flex-col gap-4">
              <div className="h-8 w-8 rounded-md bg-brand/10 border border-brand/20 text-brand flex items-center justify-center">
                <feature.icon size={16} />
              </div>

              <div className="text-lg font-bold">{feature.title}</div>
            </div>

            <div className="mt-4">
              <p className="text-muted-foreground">{feature.desc}</p>
            </div>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}

// ----------------------------------------
// Main Component
// ----------------------------------------
export function Features() {
  const [mode, setMode] = useState<"jobseeker" | "employer">("jobseeker");

  const features = mode === "employer" ? employerFeatures : jobSeekerFeatures;

  return (
    <div className="w-full max-w-custom mx-auto px-6">
      {/* Header */}
      <Header />

      {/* Toggle */}
      <Toggle mode={mode} setMode={setMode} />

      {/* Features Grid */}
      <FeaturesSection features={features} mode={mode} />
    </div>
  );
}
