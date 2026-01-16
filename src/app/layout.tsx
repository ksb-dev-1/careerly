// ----------------------------------------
// Imports
// ----------------------------------------
import type { Metadata } from "next";
import { Mulish } from "next/font/google";
import "./globals.css";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Providers } from "@/providers/providers";

// components
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

const fontFamily = Mulish({
  subsets: ["latin"],
});

// ----------------------------------------
// Metadata
// ----------------------------------------
export const metadata: Metadata = {
  title: "Home - Careerly",
  description: "A go to platform for job seekers and employers",
};

// ----------------------------------------
// Root layout
// ----------------------------------------
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`
        ${fontFamily.className} 
        antialiased`}
      >
        <Providers>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <SpeedInsights />
        </Providers>
      </body>
    </html>
  );
}
