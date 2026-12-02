import type { Metadata } from "next";
import { OnboardingWizard } from "@/components/onboarding/OnboardingWizard";

export const metadata: Metadata = {
  title: "Onboarding — Build Your CareerOS",
  description:
    "Set up your CareerOS profile, skills, interests, and target career in five guided steps.",
};

export default function OnboardingPage() {
  return <OnboardingWizard />;
}
