"use server";

// ----------------------------------------
// Imports
// ----------------------------------------
import { updateTag } from "next/cache";

// auth
import { auth } from "@/auth";

// lib
import { prisma } from "@/lib/prisma";
import {
  employerProfileSchema,
  EmployerProfileFormData,
} from "@/lib/validation";
import cloudinary from "@/lib/cloudinary";

// ----------------------------------------
// Types
// ----------------------------------------
export type UpdateEmployerProfileActionSuccess = {
  success: true;
  status: 200;
  message: string;
  imageUrl: string | undefined;
};

export type UpdateEmployerProfileActionError = {
  success: false;
  status: 400 | 401 | 404 | 500;
  message: string;
};

export type UpdateEmployerProfileActionResponse =
  | UpdateEmployerProfileActionSuccess
  | UpdateEmployerProfileActionError;

// ----------------------------------------
// Update Employer Profile Server Action
// ----------------------------------------
export async function UpdateEmployerProfile(
  formData: EmployerProfileFormData,
  imageFile?: File
): Promise<UpdateEmployerProfileActionResponse> {
  const session = await auth();
  const employerId = session?.user.id;

  if (!employerId) {
    return {
      success: false,
      status: 401,
      message: "You must be signed in to update a profile.",
    };
  }

  const parsed = employerProfileSchema.safeParse(formData);

  if (!parsed.success) {
    return {
      success: false,
      status: 400,
      message: parsed.error.issues.map((i) => i.message).join(", "),
    };
  }

  const user = await prisma.user.findUnique({
    where: { id: employerId },
    select: { id: true, email: true, name: true, image: true },
  });

  if (!user) {
    return {
      success: false,
      status: 404,
      message: "User not found.",
    };
  }

  try {
    const updateUserData: Record<string, any> = {};

    if (imageFile instanceof File) {
      const buffer = Buffer.from(await imageFile.arrayBuffer());

      const uploadResult = await new Promise<any>((resolve, reject) => {
        cloudinary.uploader
          .upload_stream(
            {
              folder: "careerly/employers/profile-images",
              public_id: employerId,
              overwrite: true,
            },
            (err, result) => {
              if (err) reject(err);
              else resolve(result);
            }
          )
          .end(buffer);
      });

      updateUserData.image = uploadResult.secure_url;
    }

    if (!user.name && formData.name) {
      updateUserData.name = formData.name;
    }

    if (Object.keys(updateUserData).length > 0) {
      await prisma.user.update({
        where: { id: employerId },
        data: updateUserData,
      });
    }

    await prisma.employerProfile.upsert({
      where: { userId: employerId },
      create: {
        userId: employerId,
        companyName: formData.companyName || null,
        industry: formData.industry || null,
        location: formData.location || null,
        about: formData.about || null,
      },
      update: {
        companyName: formData.companyName || null,
        industry: formData.industry || null,
        location: formData.location || null,
        about: formData.about || null,
      },
    });

    updateTag(`employer-profile-${employerId}`);

    return {
      success: true,
      status: 200,
      message: "Profile updated successfully.",
      imageUrl: updateUserData.image ?? user.image,
    };
  } catch (error) {
    console.error("Profile update error:", error);
    return {
      success: false,
      status: 500,
      message: "Failed to update profile.",
    };
  }
}
