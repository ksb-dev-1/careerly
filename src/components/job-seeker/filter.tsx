"use client";

// ----------------------------------------
// Imports
// ----------------------------------------
import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";

// components
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";

// 3rd party
import { JobMode, JobType } from "@/generated/prisma/browser";
import { Check, Clock, ListFilter, MapPin, Shuffle } from "lucide-react";

const tabs = [
  {
    id: "jobType",
    label: "Job Type",
    icon: <Clock size={18} />,
  },
  {
    id: "jobMode",
    label: "Job Mode",
    icon: <Shuffle size={18} />,
  },
  {
    id: "location",
    label: "Location",
    icon: <MapPin size={18} />,
  },
];

function formatText(text: JobType | JobMode) {
  return text
    .toLowerCase()
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

// Helper function to compare arrays regardless of order
function arraysEqual(arr1: string[], arr2: string[]) {
  if (arr1.length !== arr2.length) return false;
  const sorted1 = [...arr1].sort();
  const sorted2 = [...arr2].sort();
  return sorted1.every((value, index) => value === sorted2[index]);
}

// ----------------------------------------
// Filter Component
// ----------------------------------------
export function Filter() {
  const [open, setOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<string>("jobType");
  // const [isLoading, setIsLoading] = useState(false);

  // These are the ACTIVE filters from URL (displayed in the trigger)
  const [activeJobType, setActiveJobType] = useState<string[]>([]);
  const [activeJobMode, setActiveJobMode] = useState<string[]>([]);
  const [activeLocation, setActiveLocation] = useState<string[]>([]);

  // These are TEMPORARY selections in the modal (not applied yet)
  const [tempJobType, setTempJobType] = useState<string[]>([]);
  const [tempJobMode, setTempJobMode] = useState<string[]>([]);
  const [tempLocation, setTempLocation] = useState<string[]>([]);

  const router = useRouter();
  const searchParams = useSearchParams();

  // Check if there are changes between active and temp filters
  const hasChanges =
    !arraysEqual(activeJobType, tempJobType) ||
    !arraysEqual(activeJobMode, tempJobMode) ||
    !arraysEqual(activeLocation, tempLocation);

  // Load active filters from URL on mount
  useEffect(() => {
    const jobTypeParam = searchParams.get("jobType");
    const jobModeParam = searchParams.get("jobMode");
    const locationParam = searchParams.get("location");

    if (jobTypeParam) {
      setActiveJobType(jobTypeParam.split(","));
    } else {
      setActiveJobType([]);
    }

    if (jobModeParam) {
      setActiveJobMode(jobModeParam.split(","));
    } else {
      setActiveJobMode([]);
    }

    if (locationParam) {
      setActiveLocation(locationParam.split(","));
    } else {
      setActiveLocation([]);
    }
  }, [searchParams]);

  // When modal opens, copy active filters to temporary selections
  useEffect(() => {
    if (open) {
      setActiveTab("jobType");
      // Copy active filters to temporary selections
      setTempJobType([...activeJobType]);
      setTempJobMode([...activeJobMode]);
      setTempLocation([...activeLocation]);
    }
  }, [open, activeJobType, activeJobMode, activeLocation]);

  const handleApplyFilters = async () => {
    if (!hasChanges) {
      setOpen(false);
      return;
    }

    setOpen(false);

    setActiveJobType([...tempJobType]);
    setActiveJobMode([...tempJobMode]);
    setActiveLocation([...tempLocation]);

    // ✅ preserve existing params (search, etc.)
    const params = new URLSearchParams(searchParams.toString());

    // reset page on filter change (intentional UX)
    params.set("page", "1");

    if (tempJobType.length > 0) {
      params.set("jobType", tempJobType.join(","));
    } else {
      params.delete("jobType");
    }

    if (tempJobMode.length > 0) {
      params.set("jobMode", tempJobMode.join(","));
    } else {
      params.delete("jobMode");
    }

    if (tempLocation.length > 0) {
      params.set("location", tempLocation.join(","));
    } else {
      params.delete("location");
    }

    setTimeout(() => router.push(`/job-seeker/jobs?${params.toString()}`), 100);
  };

  const handleClearAll = () => {
    setTempJobType([]);
    setTempJobMode([]);
    setTempLocation([]);
  };

  const handleOpenChange = (newOpen: boolean) => {
    setOpen(newOpen);
  };

  const totalSelections =
    activeJobType.length + activeJobMode.length + activeLocation.length;
  const totalTempSelections =
    tempJobType.length + tempJobMode.length + tempLocation.length;

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <Button
        variant="outline"
        className="flex items-center gap-2"
        onClick={() => setOpen(true)}
        aria-label="filter dialog trigger"
      >
        <ListFilter size={16} />
        Filter
        {totalSelections > 0 && (
          <span className="ml-1 flex h-5 w-5 items-center justify-center rounded-full bg-brand text-sm font-normal text-white dark:text-background">
            {totalSelections}
          </span>
        )}
      </Button>

      <DialogContent className="sm:max-w-xl overflow-hidden p-0! gap-0!">
        <DialogHeader className="px-6 pt-6 pb-4 border-b">
          <DialogTitle className="flex items-center gap-2">
            <span className="font-bold text-brand">Filters</span>
            <span className="relative h-6 w-6 rounded-full flex items-center justify-center bg-brand text-white dark:text-background text-sm font-normal">
              {totalTempSelections}
            </span>
          </DialogTitle>
          <DialogDescription className="mt-1 text-left">
            Narrow down job results by selecting your preferences.
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col md:flex-row min-h-100">
          {/* Tab Navigation - Mobile Top Bar / Desktop Sidebar */}
          <div className="w-full md:w-44 border-b md:border-b-0 md:border-r flex md:flex-col">
            {tabs.map((tab, index) => {
              const isActive = activeTab === tab.id;
              const tabSelections =
                tab.id === "jobType"
                  ? tempJobType.length
                  : tab.id === "jobMode"
                    ? tempJobMode.length
                    : tempLocation.length;

              return (
                <button
                  type="button"
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`
                    flex-1 md:flex-none flex items-center justify-between md:justify-start gap-3 p-4
                    transition-colors duration-150 relative
                    ${
                      isActive
                        ? "text-brand bg-brand/10 md:border-r-2 md:border-r-brand"
                        : "text-muted-foreground hover:bg-muted"
                    }
                   ${index === 1 ? "border-x md:border-x-0" : ""}
                  `}
                  aria-label={`${tab.label}`}
                >
                  <div className="flex items-center gap-3">
                    <span>{tab.icon}</span>
                    <span className="hidden sm:flex font-medium text-sm">
                      {tab.label}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    {tabSelections > 0 && (
                      <span
                        className={`h-5 w-5 text-sm font-normal rounded-full flex items-center justify-center ${
                          isActive
                            ? "bg-brand text-white dark:text-background"
                            : "bg-muted dark:bg-card"
                        }`}
                      >
                        {tabSelections}
                      </span>
                    )}
                    <div className="hidden md:block ml-auto">
                      {isActive && (
                        <div className="w-1.5 h-1.5 rounded-full bg-brand" />
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex-1 overflow-auto">
            <div className="p-6">
              <div className="mb-6">
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {/* Job Type Tab */}
                  {activeTab === "jobType" &&
                    "Choose the types of employment you're interested in"}

                  {/* Job Mode Tab */}
                  {activeTab === "jobMode" &&
                    "Select your preferred work arrangements"}

                  {/* Location Tab */}
                  {activeTab === "location" &&
                    "Set your location preferences for job opportunities"}
                </p>
              </div>

              <div className="space-y-2">
                {/* Job Type Options */}
                {activeTab === "jobType" && (
                  <div className="grid grid-cols-1 gap-2">
                    {Object.values(JobType).map((type) => {
                      const isSelected = tempJobType.includes(type);
                      return (
                        <div
                          key={type}
                          onClick={() => {
                            if (isSelected) {
                              setTempJobType(
                                tempJobType.filter((t) => t !== type)
                              );
                            } else {
                              setTempJobType([...tempJobType, type]);
                            }
                          }}
                          className={`
                            flex items-center p-4 rounded-xl border cursor-pointer transition-all duration-150
                            ${isSelected ? "border-brand/30 bg-brand/5" : "hover:border-brand"}
                          `}
                        >
                          <div
                            className={`
                              w-5 h-5 rounded border mr-3 flex items-center justify-center shrink-0
                              ${
                                isSelected
                                  ? "bg-brand border-brand"
                                  : "bg-muted"
                              }
                            `}
                          >
                            {isSelected && (
                              <Check
                                size={16}
                                className="text-white dark:text-background"
                              />
                            )}
                          </div>
                          <span className="font-medium text-gray-800 dark:text-gray-200">
                            {formatText(type)}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Job Mode Options */}
                {activeTab === "jobMode" && (
                  <div className="grid grid-cols-1 gap-2">
                    {Object.values(JobMode).map((mode) => {
                      const isSelected = tempJobMode.includes(mode);
                      return (
                        <div
                          key={mode}
                          onClick={() => {
                            if (isSelected) {
                              setTempJobMode(
                                tempJobMode.filter((m) => m !== mode)
                              );
                            } else {
                              setTempJobMode([...tempJobMode, mode]);
                            }
                          }}
                          className={`
                            flex items-center p-4 rounded-xl border cursor-pointer transition-all duration-150
                            ${
                              isSelected
                                ? "border-brand/30 bg-brand/5"
                                : "hover:border-brand"
                            }
                          `}
                        >
                          <div
                            className={`
                              w-5 h-5 rounded border mr-3 flex items-center justify-center shrink-0
                              ${
                                isSelected
                                  ? "bg-brand border-brand"
                                  : "bg-muted"
                              }
                            `}
                          >
                            {isSelected && (
                              <Check
                                size={16}
                                className="text-white dark:text-background"
                              />
                            )}
                          </div>
                          <span className="font-medium text-gray-800 dark:text-gray-200">
                            {formatText(mode)}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Location Options */}
                {activeTab === "location" && (
                  <div className="py-8">
                    <div className="text-center max-w-sm mx-auto">
                      <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-800 mb-4">
                        <MapPin
                          size={24}
                          className="text-gray-400 dark:text-gray-500"
                        />
                      </div>
                      <h3 className="text-lg font-medium text-gray-800 dark:text-gray-200 mb-2">
                        Location Preferences
                      </h3>
                      <p className="text-gray-500 dark:text-gray-400 mb-6">
                        Select preferred cities, regions, or remote options to
                        find jobs in your desired locations
                      </p>
                      <div className="p-4 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50">
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          Location filtering is coming soon. For now, you can
                          filter by job type and work mode.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Selection Summary */}
              <div className="flex items-center justify-between mt-6">
                <div className="text-muted-foreground text-sm">
                  {activeTab === "jobType" &&
                    `${tempJobType.length} of ${Object.values(JobType).length} selected`}
                  {activeTab === "jobMode" &&
                    `${tempJobMode.length} of ${Object.values(JobMode).length} selected`}
                  {activeTab === "location" && "0 of 0 locations selected"}
                </div>
                {(activeTab === "jobType" && tempJobType.length > 0) ||
                (activeTab === "jobMode" && tempJobMode.length > 0) ? (
                  <Badge
                    onClick={() => {
                      if (activeTab === "jobType") setTempJobType([]);
                      if (activeTab === "jobMode") setTempJobMode([]);
                    }}
                    className="border bg-red-100 text-red-600 hover:bg-red-200 border-red-300 dark:bg-red-950/40 dark:text-red-500 dark:hover:bg-red-950 dark:border-red-800 cursor-default"
                  >
                    Clear
                  </Badge>
                ) : null}
              </div>
            </div>
          </div>
        </div>

        <DialogFooter className="p-4 border-t">
          <div className="flex items-center justify-between w-full">
            {totalTempSelections > 0 ? (
              <Button
                type="button"
                onClick={handleClearAll}
                className="border bg-red-100 text-red-600 hover:bg-red-200 border-red-300 dark:bg-red-950/40 dark:text-red-500 dark:hover:bg-red-950 dark:border-red-800"
                disabled={totalTempSelections === 0}
                aria-label="clear al filters"
              >
                Clear all
              </Button>
            ) : (
              <div />
            )}
            <div className="flex items-center gap-3">
              <DialogClose asChild>
                <Button variant="outline">Cancel</Button>
              </DialogClose>
              <Button
                type="button"
                onClick={handleApplyFilters}
                className="bg-brand text-white dark:text-background hover:bg-brand-hover min-w-25"
                disabled={!hasChanges}
                aria-label="apply filters"
              >
                {/* {isLoading ? "Applying..." : "Apply Filters"} */}
                Apply Filters
              </Button>
            </div>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
