import Google from "next-auth/providers/google";
import GitHub from "next-auth/providers/github";
import Resend from "next-auth/providers/resend";
import type { NextAuthConfig } from "next-auth";
import { sendVerificationEmail } from "./emails/_lib/send-verification-email";
import { UserRole } from "@/generated/prisma/client";

export default {
  providers: [
    Google,
    GitHub,
    ...(process.env.EMAIL_PROVIDER_ENABLED === "true"
      ? [
          Resend({
            from: process.env.EMAIL_FROM!,

            async sendVerificationRequest({ identifier, url, provider }) {
              await sendVerificationEmail({
                to: identifier,
                url,
                from: provider.from!,
              });
            },
          }),
        ]
      : []),
  ],
  pages: {
    signIn: "/sign-in",
    newUser: "/select-user-role",
    verifyRequest: "/verify-email",
    error: "/auth-error",
  },
  callbacks: {
    async signIn({ user, account, profile }) {
      return true;
    },

    async jwt({ token, user, trigger, session }) {
      if (user) {
        token.id = user.id;
        token.role = user.role; // may be null initially
      }

      if (trigger === "update" && session?.user?.role) {
        token.role = session.user.role;
      }

      if (trigger === "update" && session?.user?.image) {
        token.picture = session.user.image;
      }

      return token;
    },

    async session({ session, token }) {
      try {
        if (token?.id) {
          session.user.id = token.id as string;
          session.user.role = token.role as UserRole; // UserRole

          session.user.name = token.name as string;
          session.user.email = token.email as string;
          session.user.image = token.picture as string;
        }
        return session;
      } catch (error) {
        console.error("Session callback error:", error);
        return session;
      }
    },
  },
} satisfies NextAuthConfig;

// --------------------------------------------------------

// async jwt({ token, user, trigger, session }) {
//       // Initial sign-in
//       if (user) {
//         token.id = user.id;
//         token.role = user.role;
//         token.image = user.image; // ✅ IMPORTANT
//         token.name = user.name;
//         token.email = user.email;
//       }

//       // Session update (useSession().update)
//       if (trigger === "update" && session?.user) {
//         if (session.user.image) token.image = session.user.image;
//         if (session.user.role) token.role = session.user.role;
//         if (session.user.name) token.name = session.user.name;
//         if (session.user.email) token.email = session.user.email;
//       }

//       return token;
//     },

//     async session({ session, token }) {
//       if (session.user) {
//         session.user.id = token.id as string;
//         session.user.role = token.role as any;
//         session.user.name = token.name as string;
//         session.user.email = token.email as string;
//         session.user.image = token.image as string; // ✅ FIXED
//       }

//       return session;
//     },

// --------------------------------------------------------

//  callbacks: {
//     async signIn({ user, account, profile }) {
//       return true;
//     },

//     async jwt({ token, user, trigger, session }) {
//       // When user first signs in, set all user data including image
//       if (user) {
//         token.id = user.id;
//         token.role = user.role;
//         token.image = user.image; // 👈 ADD THIS LINE
//         token.name = user.name; // 👈 Also add name for consistency
//         token.email = user.email; // 👈 Also add email for consistency
//       }

//       // When session is updated (via update() call)
//       if (trigger === "update") {
//         // Update role if provided
//         if (session?.user?.role) {
//           token.role = session.user.role;
//         }

//         // Update image if provided
//         if (session?.user?.image !== undefined) {
//           token.image = session.user.image;
//         }

//         // Update name if provided
//         if (session?.user?.name !== undefined) {
//           token.name = session.user.name;
//         }

//         // Update email if provided
//         if (session?.user?.email !== undefined) {
//           token.email = session.user.email;
//         }
//       }

//       return token;
//     },

//     async session({ session, token }) {
//       try {
//         if (token?.id) {
//           session.user.id = token.id as string;
//           session.user.role = token.role;
//           session.user.name = token.name as string;
//           session.user.email = token.email as string;
//           session.user.image = token.image as string;
//         }
//         return session;
//       } catch (error) {
//         console.error("Session callback error:", error);
//         return session;
//       }
//     },
//   },
