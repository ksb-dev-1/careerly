"use client";

import { Suspense } from "react";
import { SessionProvider } from "./session-provider";
import { TanstackProvider } from "./tanstack-provider";
import { ThemeProvider } from "./theme-provider";
import { Toaster } from "@/components/ui/sonner";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <Suspense>{/* <ProgressBar /> */}</Suspense>
      <TanstackProvider>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </TanstackProvider>
      <Toaster position="top-center" />
    </SessionProvider>
  );
}
