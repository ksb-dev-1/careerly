// ----------------------------------------
// Imports
// ----------------------------------------
import { cacheLife, cacheTag } from "next/cache";

// lib
import { prisma } from "@/lib/prisma";

// ----------------------------------------
// Types
// ----------------------------------------
export type EmployerProfileData = {
  name?: string | null;
  email: string;
  profileImage?: string | null;
  companyName?: string | null;
  industry?: string | null;
  location?: string | null;
  about?: string | null;
  hasProfile: boolean;
};

export type FetchEmployerProfileDetailsSuccess = {
  success: true;
  status: 200;
  data: EmployerProfileData;
};

export type FetchEmployerProfileDetailsError = {
  success: false;
  status: 401 | 404 | 500;
  message: string;
};

export type FetchEmployerProfileDetailsResponse =
  | FetchEmployerProfileDetailsSuccess
  | FetchEmployerProfileDetailsError;

// ----------------------------------------
// Fetch Employer Profile Details
// ----------------------------------------
export async function fetchEmployerProfileDetails(
  employerId: string,
): Promise<FetchEmployerProfileDetailsResponse> {
  "use cache";
  cacheLife("max");
  cacheTag(`employer-profile-${employerId}`);
  console.log("🔵 DB HIT: fetching employer details");

  try {
    const userWithProfile = await prisma.user.findUnique({
      where: { id: employerId },
      select: {
        email: true,
        name: true,
        image: true,
        employerProfile: {
          select: {
            companyName: true,
            industry: true,
            location: true,
            about: true,
          },
        },
      },
    });

    if (!userWithProfile) {
      return { success: false, status: 404, message: "User not found." };
    }

    const hasProfile = !!userWithProfile.employerProfile;

    const data: EmployerProfileData = {
      name: userWithProfile.name,
      email: userWithProfile.email,
      profileImage: userWithProfile.image,
      companyName: userWithProfile.employerProfile?.companyName || undefined,
      industry: userWithProfile.employerProfile?.industry || undefined,
      location: userWithProfile.employerProfile?.location || undefined,
      about: userWithProfile.employerProfile?.about || undefined,
      hasProfile,
    };

    return {
      success: true,
      status: 200,
      data,
    };
  } catch (error) {
    console.error("Failed to fetch employer details:", error);
    return {
      success: false,
      status: 500,
      message: "Failed to fetch employer details. Please try again.",
    };
  }
}

// ----------------------------------------
// Fetch Posted Job Details
// ----------------------------------------
// export async function fetchEmployerProfileDetails(): Promise<FetchEmployerProfileDetailsResponse> {
//   const session = await auth();
//   const employerId = session?.user.id;
//   const role = session?.user.role;

//   if (!employerId) {
//     return {
//       success: false,
//       status: 401,
//       message: "You must be signed in to fetch employer profile details.",
//     };
//   }

//   if (role !== UserRole.EMPLOYER) {
//     return {
//       success: false,
//       status: 403,
//       message:
//         "Fetching employer profile details is restricted to users with the Employer role.",
//     };
//   }

//   return fetchEmployerProfileDetailsHelper(employerId);
// }
