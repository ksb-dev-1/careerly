import { auth } from "@/auth";
import { UserRole } from "@/generated/prisma/client";

interface SessionInfo {
  userId?: string;
  email: string | null | undefined;
  image: string | null | undefined;
  role?: UserRole;
}

export async function getSession(): Promise<SessionInfo | null> {
  const session = await auth();

  const userId = session?.user.id;
  const email = session?.user.email;
  const image = session?.user.image;
  const role = session?.user.role;

  return { userId, email, image, role };
}
