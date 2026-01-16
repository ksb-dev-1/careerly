"use client";

// ----------------------------------------
// Imports
// ----------------------------------------
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

// actions
import { UpdateEmployerProfile } from "@/actions/employer/update-employer-profile";

// lib
import {
  employerProfileSchema,
  EmployerProfileFormData,
} from "@/lib/validation";
import { EmployerProfileData } from "@/lib/employer/fetch-employer-profile-details";

// components
import { LocationInput } from "@/components/location-input";
import { RichTextEditor } from "@/components/rich-text-editor";
import { Spinner } from "@/components/spinner";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  FieldGroup,
  Field,
  FieldLabel,
  FieldError,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";

// 3rd party
import { useMutation } from "@tanstack/react-query";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, SubmitHandler, useWatch } from "react-hook-form";
import { toast } from "sonner";
import { useSession } from "next-auth/react";
import { ImageIcon, SquarePen, X } from "lucide-react";

// ----------------------------------------
// Helper function
// ----------------------------------------
function stripHtmlTags(html: string): string {
  return html.replace(/(<([^>]+)>)/gi, "").trim();
}

// ----------------------------------------
// Types (assuming these are what UpdateEmployerProfile returns)
// ----------------------------------------
type ActionSuccess = {
  success: true;
  status: 200;
  message: string;
  imageUrl: string | undefined;
  name?: string;
  companyName?: string;
  industry?: string;
  location?: string;
  about?: string;
};

type ActionError = {
  success: false;
  status: number;
  message: string;
};

type UpdateEmployerProfileResponse = ActionSuccess | ActionError;

// ----------------------------------------
// Main component
// ----------------------------------------
export function EditEmployerProfileForm({
  details,
}: {
  details: EmployerProfileData;
}) {
  const [suggestions, setSuggestions] = useState<{ label: string }[]>([]);
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [resetKey, setResetKey] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { data: session, update } = useSession();
  const router = useRouter();

  const originalData = {
    name: details.name || "",
    companyName: details.companyName || "",
    industry: details.industry || "",
    location: details.location || "",
    about: details.about || "",
    profileImage: undefined as FileList | undefined,
  };

  const form = useForm<EmployerProfileFormData>({
    resolver: zodResolver(employerProfileSchema),
    defaultValues: {
      ...originalData,
    },
    mode: "onSubmit",
    reValidateMode: "onChange",
  });

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
    watch,
  } = form;

  const watchedValues = watch();

  // Calculate hasChanges properly
  const hasChanges = (() => {
    // Check image changes
    if (selectedImage) return true;

    // Check all simple text fields
    if (watchedValues.name !== originalData.name) return true;
    if (watchedValues.companyName !== originalData.companyName) return true;
    if (watchedValues.industry !== originalData.industry) return true;
    if (watchedValues.location !== originalData.location) return true;

    // Check about (strip HTML tags)
    const currentAbout = stripHtmlTags(watchedValues.about || "");
    const originalAbout = stripHtmlTags(originalData.about || "");
    if (currentAbout !== originalAbout) return true;

    // Check profile image (if a file was selected)
    if (watchedValues.profileImage && watchedValues.profileImage.length > 0) {
      return true;
    }

    return false;
  })();

  // Handle image change
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (file) {
      if (!file.type.startsWith("image/")) {
        toast.error("Please select an image file");
        return;
      }

      if (file.size > 5 * 1024 * 1024) {
        toast.error("Image size should be less than 5MB");
        return;
      }

      setSelectedImage(file);

      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);

      const dataTransfer = new DataTransfer();
      dataTransfer.items.add(file);
      setValue("profileImage", dataTransfer.files, {
        shouldValidate: true,
        shouldDirty: true,
      });
    }
  };

  // Handle remove image
  const handleRemoveImage = () => {
    setSelectedImage(null);
    setImagePreview(null);
    setValue("profileImage", undefined, {
      shouldValidate: true,
      shouldDirty: true,
    });

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // Handle reset all state
  const resetAllState = () => {
    setSelectedImage(null);
    setImagePreview(null);
    setSuggestions([]);
    reset(originalData);
    setResetKey((prev) => prev + 1);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // On mount reset to defaults
  useEffect(() => {
    resetAllState();
  }, [details]);

  // Tanstack mutation for editing profile
  const { mutate, isPending } = useMutation({
    mutationFn: async (
      data: EmployerProfileFormData
    ): Promise<UpdateEmployerProfileResponse> => {
      const imageFile = data.profileImage?.[0];
      return await UpdateEmployerProfile(data, imageFile);
    },
    onSuccess: async (response: UpdateEmployerProfileResponse) => {
      if (response.success) {
        // Handle success
        if (session && response.imageUrl) {
          await update({
            ...session,
            user: {
              ...session.user,
              image: response.imageUrl,
            },
          });
        }

        toast.success(response.message);

        // Update originalData with the returned values from the server
        const updatedOriginalData = {
          name: response.name || watchedValues.name,
          companyName: response.companyName || watchedValues.companyName,
          industry: response.industry || watchedValues.industry,
          location: response.location || watchedValues.location,
          about: response.about || watchedValues.about,
          profileImage: undefined as FileList | undefined,
        };

        // Reset form to updated values
        reset(updatedOriginalData);
        setSelectedImage(null);
        setImagePreview(response.imageUrl || null);
        setSuggestions([]);

        // Optionally refresh the page or navigate
        router.push("/employer/profile");
      } else {
        // Handle error
        toast.error(response.message);
      }
    },
    onError: (error: Error) => {
      console.error("Unexpected error while updating employer profile:", error);
      toast.error("Something went wrong. Please try again.");
    },
  });

  // Handle form submit
  const onSubmit: SubmitHandler<EmployerProfileFormData> = async (data) => {
    mutate(data);
  };

  // Handle form reset
  const handleFormReset = () => {
    setSelectedImage(null);
    setImagePreview(null);
    reset(originalData);
    setSuggestions([]);
    setResetKey((prev) => prev + 1); // Force reset LocationInput and RichTextEditor
  };

  return (
    <div className="min-h-screen max-w-custom w-full pt-32 pb-16 mx-auto px-4">
      <div className="max-w-xl w-full mx-auto">
        <Card>
          <CardHeader className="border-b">
            <CardTitle className="font-bold text-brand">
              Edit Employer Profile
            </CardTitle>
            <CardDescription>
              {details.hasProfile
                ? "Update your employer profile information."
                : "Complete your employer profile by filling in the details below."}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form
              id="post-job-form"
              onSubmit={handleSubmit(onSubmit)}
              className="space-y-6"
            >
              <FieldGroup>
                {/* Profile Image */}
                <Field>
                  <div className="space-y-4">
                    {/* Image preview with edit icon */}
                    <div className="relative inline-block">
                      {imagePreview || details.profileImage ? (
                        <div className="relative h-28 w-28">
                          <Image
                            src={imagePreview || details.profileImage || ""}
                            alt="Profile preview"
                            className="rounded-xl object-cover border-2"
                            fill
                            sizes="112px"
                            priority
                          />

                          {/* Small edit icon button */}
                          <label
                            htmlFor="profileImage"
                            className="absolute -top-2 -right-2 cursor-pointer bg-brand text-white dark:text-background p-1.5 rounded-full shadow-md hover:bg-brand-hover transition-colors border-4 border-background"
                            title="Change image"
                          >
                            <SquarePen size={14} />
                          </label>

                          {/* Remove button for new images */}
                          {imagePreview && (
                            <button
                              type="button"
                              onClick={handleRemoveImage}
                              className="absolute border-4 border-background -bottom-2 -right-2 bg-red-500 text-white p-1.5 rounded-full hover:bg-red-600 transition-colors"
                              aria-label="Remove image"
                              title="Remove image"
                            >
                              <X size={14} />
                            </button>
                          )}
                        </div>
                      ) : (
                        /* Empty state */
                        <div className="relative w-32 h-32 rounded-full border-2 border-dashed border-gray-300 dark:border-gray-700 flex items-center justify-center">
                          <label
                            htmlFor="profileImage"
                            className="cursor-pointer flex flex-col items-center gap-2 p-4"
                          >
                            <div className="w-12 h-12 rounded-full bg-brand/10 flex items-center justify-center">
                              <ImageIcon className="text-brand" size={24} />
                            </div>
                            <span className="text-sm text-muted-foreground">
                              Add photo
                            </span>
                          </label>
                        </div>
                      )}
                    </div>

                    {/* Hidden file input */}
                    <Input
                      id="profileImage"
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      className="hidden"
                      ref={fileInputRef}
                      onChange={handleImageChange}
                    />

                    {/* File info */}
                    {selectedImage && (
                      <div className="text-sm text-muted-foreground">
                        Selected: {selectedImage.name} (
                        {(selectedImage.size / 1024).toFixed(1)} KB)
                      </div>
                    )}

                    {/* Instructions */}
                    <p className="text-sm text-muted-foreground">
                      Maximum file size: 5MB. Supported formats: JPEG, PNG,
                      WebP.
                    </p>
                  </div>

                  {errors.profileImage && (
                    <FieldError>
                      {errors.profileImage.message?.toString()}
                    </FieldError>
                  )}
                </Field>

                {/* Name */}
                <Field>
                  <FieldLabel htmlFor="name">Name</FieldLabel>
                  <Input
                    id="name"
                    placeholder="John Doe"
                    {...register("name")}
                  />
                  {errors.name && (
                    <FieldError>{errors.name.message}</FieldError>
                  )}
                </Field>

                {/* Company Name */}
                <Field>
                  <FieldLabel htmlFor="company-name">Company Name</FieldLabel>
                  <Input
                    id="company-name"
                    placeholder="Acme Inc."
                    {...register("companyName")}
                  />
                  {errors.companyName && (
                    <FieldError>{errors.companyName.message}</FieldError>
                  )}
                </Field>

                {/* Industry */}
                <Field>
                  <FieldLabel htmlFor="industry">Industry</FieldLabel>
                  <Input
                    id="industry"
                    placeholder="IT / Software"
                    {...register("industry")}
                  />
                  {errors.industry && (
                    <FieldError>{errors.industry.message}</FieldError>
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

                {/* About */}
                <RichTextEditor
                  key={`about-${resetKey}`}
                  register={register}
                  setValue={setValue}
                  errors={errors}
                  name="about"
                  label="About Employer / Company"
                  initialContent={details.about || ""}
                />
              </FieldGroup>
            </form>
          </CardContent>
          <CardFooter className="grid grid-cols-2 gap-2 sm:gap-4 border-t pt-6">
            <Button
              type="button"
              variant="secondary"
              onClick={handleFormReset}
              disabled={isPending || !hasChanges}
            >
              Reset
            </Button>
            <Button
              type="submit"
              disabled={isPending || !hasChanges}
              form="post-job-form"
              className="bg-brand text-white dark:text-background hover:bg-brand-hover"
            >
              {isPending ? (
                <span className="flex items-center gap-2">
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
