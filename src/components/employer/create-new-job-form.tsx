"use client";

// ----------------------------------------
// Imports
// ----------------------------------------
import { useState } from "react";
import { useRouter } from "next/navigation";

// prisma
import { JobMode, JobType, Currency } from "@/generated/prisma/browser";

// actions
import { createNewJob } from "@/actions/employer/create-new-job";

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
import { useMutation } from "@tanstack/react-query";
import { useForm, Controller, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { X } from "lucide-react";

// ----------------------------------------
// Main component
// ----------------------------------------
export function CreateNewJobForm() {
  const [suggestions, setSuggestions] = useState<{ label: string }[]>([]);
  const [resetKey, setResetKey] = useState(0);
  const router = useRouter();

  const defaultValues = {
    companyName: "",
    role: "",
    jobType: JobType.FULL_TIME,
    jobMode: JobMode.ONSITE,
    experience: "",
    salary: "",
    currency: Currency.INR,
    openings: "",
    skills: [],
    location: "",
    description: "",
  };

  const form = useForm<JobFormData>({
    resolver: zodResolver(jobFormSchema),
    defaultValues,
    mode: "onSubmit", // Validate only on submit
    reValidateMode: "onChange",
  });

  const { register, handleSubmit, control, reset, formState, setValue } = form;
  const { errors } = formState;

  const currentSkills = useWatch({
    control,
    name: "skills",
    defaultValue: [],
  });

  const watchedValues = useWatch({
    control,
    defaultValue: defaultValues,
  });

  const hasChanges = (() => {
    // Check each simple field
    if (watchedValues.companyName !== defaultValues.companyName) return true;
    if (watchedValues.role !== defaultValues.role) return true;
    if (watchedValues.jobType !== defaultValues.jobType) return true;
    if (watchedValues.jobMode !== defaultValues.jobMode) return true;
    if (watchedValues.experience !== defaultValues.experience) return true;
    if (watchedValues.salary !== defaultValues.salary) return true;
    if (watchedValues.currency !== defaultValues.currency) return true;
    if (watchedValues.openings !== defaultValues.openings) return true;
    if (watchedValues.location !== defaultValues.location) return true;

    // Check skills array
    if (watchedValues.skills && watchedValues.skills.length > 0) return true;

    // Check description (strip HTML tags)
    const cleanDescription = (watchedValues.description || "")
      .replace(/(<([^>]+)>)/gi, "")
      .trim();
    if (cleanDescription.length > 0) return true;

    return false;
  })();

  // Tanstack mutation for creating job
  const { mutate, isPending } = useMutation({
    mutationFn: async (data: JobFormData) => {
      return await createNewJob(data);
    },
    onSuccess: (response) => {
      if (response.success) {
        toast.success(response.message);
        reset();
        setSuggestions([]);
        router.push("/employer/jobs");
      } else {
        toast.error(response.message);
      }
    },
    onError: (error) => {
      console.error("Unexpected error while posting job:", error);
      toast.error("Something went wrong. Please try again.");
    },
  });

  // Handle form submit
  const onSubmit = (data: JobFormData) => {
    mutate(data);
  };

  // Handle skill change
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
    reset();
    setSuggestions([]);
    setResetKey((prev) => prev + 1); // I
  };

  return (
    <div className="min-h-screen max-w-custom w-full pt-32 pb-16 mx-auto px-4">
      <div className="max-w-xl w-full mx-auto">
        <Card>
          <CardHeader className="border-b">
            <CardTitle className="font-bold text-brand">Post New Job</CardTitle>
            <CardDescription>
              Fill in the details below to post a new job opening.
            </CardDescription>
          </CardHeader>

          <CardContent className="pt-6">
            <form
              id="post-job-form"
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
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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

              {/* Compensation */}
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
                key={`desacription-${resetKey}`}
                register={register}
                setValue={setValue}
                errors={errors}
                name="description"
                initialContent=""
              />
            </form>
          </CardContent>

          <CardFooter className="grid grid-cols-2 gap-2 sm:gap-4 border-t pt-6">
            {/* Reset Button */}
            <Button
              type="button"
              variant="secondary"
              onClick={handleFormReset}
              disabled={isPending || !hasChanges}
            >
              Reset
            </Button>

            {/* Post Job Button */}
            <Button
              type="submit"
              disabled={isPending || !hasChanges}
              form="post-job-form"
              className="bg-brand text-white dark:text-background hover:bg-brand-hover"
            >
              {isPending ? (
                <span className="flex items-center gap-2">
                  <Spinner color="text-white dark:text-background" />
                  Posting
                </span>
              ) : (
                "Post"
              )}
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
