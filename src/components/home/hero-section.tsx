// ----------------------------------------
// Imports
// ----------------------------------------
// components (local)
import { AnimatedUnderline } from "./animated-underline";
import { StartExploringButton } from "./start-exploring-button";

// ----------------------------------------
// Main component
// ----------------------------------------
export function HeroSection() {
  return (
    <div className="absolute z-20 inset-0 flex flex-col items-center justify-center px-6">
      {/* Main Headline */}
      <h1 className="font-extrabold text-4xl sm:text-5xl md:text-6xl tracking-tight text-center">
        Unlock Your <span className="text-brand">Career</span> Potential
      </h1>

      {/* Subheadline */}
      <p className="text-xl sm:text-2xl md:text-3xl font-extrabold text-center max-w-3xl mx-auto mt-6">
        Discover <span className="text-brand">Dream Jobs</span> That Inspire You
      </p>

      {/* Description */}
      <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed text-center max-w-2xl mx-auto mt-8">
        Discover jobs effortlessly with intelligent filtering, instant search
        results, and an elegant, modern UI designed for your success.
      </p>

      <AnimatedUnderline />

      {/* CTA Section */}
      <div className="mt-10 sm:mt-12">
        <StartExploringButton />
      </div>
    </div>
  );
}
