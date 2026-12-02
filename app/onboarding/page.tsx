import { Suspense } from "react";
import type { Metadata } from "next";
import { OnboardingWizard } from "@/components/onboarding/OnboardingWizard";
import { ModuleLoadingSkeleton } from "@/components/ui/state-views";

export const metadata: Metadata = {
  title: "Onboarding — Build Your CareerOS",
  description:
    "Set up your CareerOS profile, skills, interests, and target career in five guided steps.",
};

export default function OnboardingPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#050814] p-8 max-w-4xl mx-auto">
          <ModuleLoadingSkeleton cards={3} />
        </div>
      }
    >
      <OnboardingWizard />
    </Suspense>
  );
}
