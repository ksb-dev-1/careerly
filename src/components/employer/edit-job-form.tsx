"use client";

// ----------------------------------------
// Imports
// ----------------------------------------
import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";

// actions
import { updateJob } from "@/actions/employer/update-job";

// lib
import { jobFormSchema, JobFormData } from "@/lib/validation";
import { formatJobTypeOrMode } from "@/lib/utils";

// components
import { LocationInput } from "@/components/location-input";
import { RichTextEditor } from "@/components/rich-text-editor";
import { Spinner } from "@/components/spinner";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import {
  Field,
  FieldLabel,
  FieldGroup,
  FieldError,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

// 3rd party
import { Job, JobMode, JobType, Currency } from "@/generated/prisma/browser";
import { useMutation } from "@tanstack/react-query";
import { useForm, Controller, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { X } from "lucide-react";

// ----------------------------------------
// Main component
// ----------------------------------------
export function EditJobForm({ postedJob }: { postedJob: Job }) {
  const [suggestions, setSuggestions] = useState<{ label: string }[]>([]);
  const [resetKey, setResetKey] = useState(0);
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl");
  const router = useRouter();

  const {
    id,
    role,
    companyName,
    jobType,
    jobMode,
    experience,
    salary,
    currency,
    openings,
    skills,
    location,
    description,
  } = postedJob;

  const originalData = {
    role,
    companyName,
    jobType,
    jobMode,
    experience,
    salary: salary.toString(),
    currency,
    openings: openings.toString(),
    skills,
    location,
    description,
  };

  const form = useForm<JobFormData>({
    resolver: zodResolver(jobFormSchema),
    defaultValues: {
      ...originalData, // Populate form with existing data
    },
  });

  const { register, handleSubmit, control, reset, setValue, formState } = form;
  const { errors, isDirty } = formState;

  // Extract current skills for UI display
  const currentSkills = form.watch("skills") || [];

  // On mount reset to defaults
  useEffect(() => {
    reset(originalData);
    setSuggestions([]);
  }, [postedJob, reset]);

  // Tanstack mutation for editing job
  const { mutate, isPending } = useMutation({
    mutationFn: async (data: JobFormData) => {
      return await updateJob(data, id);
    },
    onSuccess: (response) => {
      if (response.success) {
        toast.success(response.message);
        reset(originalData); // Reset to keep form state clean
        setSuggestions([]);
        if (callbackUrl) {
          router.push(callbackUrl);
        }
      } else {
        toast.error(response.message);
      }
    },
    onError: (error) => {
      console.error("Unexpected error while updating job:", error);
      toast.error("Something went wrong. Please try again.");
    },
  });

  // Handle form submit
  const onSubmit: SubmitHandler<JobFormData> = async (data) => {
    mutate(data);
  };

  // Handle skills change
  const handleSkillsChange = (e: React.KeyboardEvent<HTMLInputElement>) => {
    const input = e.target as HTMLInputElement;
    const skill = input.value.trim();

    if (e.key === "Enter" && skill) {
      e.preventDefault();

      if (currentSkills.length >= 20) {
        toast.error("Maximum 20 skills allowed");
        return;
      }

      if (currentSkills.includes(skill)) {
        toast.error("Skill already added");
        return;
      }

      setValue("skills", [...currentSkills, skill], { shouldValidate: true });
      input.value = "";
    }
  };

  // Handle remove skill
  const removeSkill = (index: number) => {
    setValue(
      "skills",
      currentSkills.filter((_, i) => i !== index),
      { shouldValidate: true }
    );
  };

  // Handle form reset
  const handleFormReset = () => {
    reset(originalData);
    setSuggestions([]);
    setResetKey((prev) => prev + 1);
  };

  return (
    <div className="min-h-screen max-w-custom w-full pt-32 pb-16 mx-auto px-4">
      <div className="max-w-xl w-full mx-auto">
        <Card>
          <CardHeader className="border-b">
            <CardTitle className="font-bold text-brand">
              Edit Job Posting
            </CardTitle>
            <CardDescription>
              Update the job details below and save your changes.
            </CardDescription>
          </CardHeader>

          <CardContent className="pt-6">
            <form
              id="edit-job-form"
              onSubmit={handleSubmit(onSubmit)}
              className="space-y-6"
            >
              <FieldGroup>
                {/* Company Name */}
                <Field>
                  <FieldLabel htmlFor="company-name">Company Name</FieldLabel>
                  <Input
                    id="company-name"
                    autoComplete="organization"
                    placeholder="Acme Inc."
                    {...register("companyName")}
                  />
                  {errors.companyName && (
                    <FieldError>{errors.companyName.message}</FieldError>
                  )}
                </Field>

                {/* Role */}
                <Field>
                  <FieldLabel htmlFor="role">Role</FieldLabel>
                  <Input
                    id="role"
                    autoComplete="off"
                    placeholder="Senior Full Stack Developer"
                    {...register("role")}
                  />
                  {errors.role && (
                    <FieldError>{errors.role.message}</FieldError>
                  )}
                </Field>
              </FieldGroup>

              <FieldGroup>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Job Type */}
                  <Controller
                    name="jobType"
                    control={control}
                    render={({ field }) => (
                      <Field>
                        <FieldLabel htmlFor="job-type">Job Type</FieldLabel>
                        <Select
                          value={field.value}
                          onValueChange={field.onChange}
                        >
                          <SelectTrigger id="job-type">
                            <SelectValue placeholder="Select job type" />
                          </SelectTrigger>
                          <SelectContent>
                            {Object.values(JobType).map((type) => (
                              <SelectItem key={type} value={type}>
                                {formatJobTypeOrMode(type)}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        {errors.jobType && (
                          <FieldError>{errors.jobType.message}</FieldError>
                        )}
                      </Field>
                    )}
                  />

                  {/* Job Mode */}
                  <Controller
                    name="jobMode"
                    control={control}
                    render={({ field }) => (
                      <Field>
                        <FieldLabel htmlFor="job-mode">Job Mode</FieldLabel>
                        <Select
                          value={field.value}
                          onValueChange={field.onChange}
                        >
                          <SelectTrigger id="job-mode">
                            <SelectValue placeholder="Select job mode" />
                          </SelectTrigger>
                          <SelectContent>
                            {Object.values(JobMode).map((mode) => (
                              <SelectItem key={mode} value={mode}>
                                {formatJobTypeOrMode(mode)}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        {errors.jobMode && (
                          <FieldError>{errors.jobMode.message}</FieldError>
                        )}
                      </Field>
                    )}
                  />

                  {/* Experience */}
                  <Field>
                    <FieldLabel htmlFor="experience">
                      Experience (years)
                    </FieldLabel>
                    <Input
                      id="experience"
                      autoComplete="off"
                      placeholder="1-3"
                      {...register("experience")}
                    />
                    {errors.experience && (
                      <FieldError>{errors.experience.message}</FieldError>
                    )}
                  </Field>

                  {/* Openings */}
                  <Field>
                    <FieldLabel htmlFor="openings">Openings</FieldLabel>
                    <Input
                      id="openings"
                      type="number"
                      min="1"
                      max="100"
                      autoComplete="off"
                      placeholder="2"
                      {...register("openings")}
                    />
                    {errors.openings && (
                      <FieldError>{errors.openings.message}</FieldError>
                    )}
                  </Field>
                </div>
              </FieldGroup>

              {/* Salary */}
              <FieldGroup>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Field className="md:col-span-2">
                    <FieldLabel htmlFor="salary">Annual Salary</FieldLabel>
                    <Input
                      id="salary"
                      type="number"
                      min="1000"
                      max="10000000"
                      autoComplete="off"
                      placeholder="1500000"
                      {...register("salary")}
                    />
                    {errors.salary && (
                      <FieldError>{errors.salary.message}</FieldError>
                    )}
                  </Field>

                  {/* Currency */}
                  <Controller
                    name="currency"
                    control={control}
                    render={({ field }) => (
                      <Field>
                        <FieldLabel htmlFor="currency">Currency</FieldLabel>
                        <Select
                          value={field.value}
                          onValueChange={field.onChange}
                        >
                          <SelectTrigger id="currency">
                            <SelectValue placeholder="Currency" />
                          </SelectTrigger>
                          <SelectContent>
                            {Object.values(Currency).map((c) => (
                              <SelectItem key={c} value={c}>
                                {c}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        {errors.currency && (
                          <FieldError>{errors.currency.message}</FieldError>
                        )}
                      </Field>
                    )}
                  />
                </div>
              </FieldGroup>

              {/* Skills */}
              <Field>
                <FieldLabel htmlFor="skills">
                  Skills (Press Enter to add)
                </FieldLabel>
                <Input
                  id="skills"
                  autoComplete="off"
                  placeholder="TypeScript"
                  onKeyDown={handleSkillsChange}
                />
                {errors.skills && (
                  <FieldError>{errors.skills.message}</FieldError>
                )}
                {currentSkills.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {currentSkills.map((skill, index) => (
                      <Badge
                        key={`${skill}-${index}`}
                        variant="secondary"
                        className="text-sm py-1 px-3"
                      >
                        {skill}
                        <button
                          type="button"
                          onClick={() => removeSkill(index)}
                          className="ml-2 text-destructive hover:text-destructive/80 font-bold"
                          aria-label={`Remove ${skill}`}
                        >
                          <X size={12} />
                        </button>
                      </Badge>
                    ))}
                  </div>
                )}
              </Field>

              {/* Location */}
              <LocationInput
                key={`location-${resetKey}`}
                register={register}
                setValue={setValue}
                errors={errors}
                suggestions={suggestions}
                setSuggestions={setSuggestions}
                name="location"
              />

              {/* Job Description */}
              <RichTextEditor
                key={`description-${resetKey}`}
                register={register}
                setValue={setValue}
                errors={errors}
                name="description"
                initialContent={description}
              />
            </form>
          </CardContent>

          <CardFooter className="grid grid-cols-2 gap-2 sm:gap-4 border-t pt-6">
            {/* Reset form button */}
            <Button
              type="button"
              variant="outline"
              onClick={handleFormReset}
              disabled={isPending || !isDirty}
            >
              Reset
            </Button>

            {/* Update job button*/}
            <Button
              type="submit"
              disabled={isPending || !isDirty}
              form="edit-job-form"
              className="bg-brand text-white dark:text-background hover:bg-brand-hover"
            >
              {isPending ? (
                <span className="flex items-center gap-1 sm:gap-2">
                  <Spinner color="text-white dark:text-background" />
                  Updating
                </span>
              ) : (
                "Update"
              )}
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
