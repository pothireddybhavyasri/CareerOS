import { z } from "zod";

export const INTEREST_OPTIONS = [
  "Software Engineering",
  "AI/ML",
  "Data",
  "Cybersecurity",
  "Cloud/DevOps",
  "Product",
  "Design",
  "Research",
] as const;

export const SKILL_LEVEL_OPTIONS = ["Beginner", "Intermediate", "Advanced"] as const;

export const onboardingStep1Schema = z.object({
  name: z.string().trim().min(2, "Please enter your full name").max(80),
  college: z.string().trim().min(2, "Please enter your college or university").max(120),
  degree: z.string().trim().min(2, "Please enter your degree program").max(100),
  year: z.string().trim().min(1, "Please select your academic year"),
  location: z.string().trim().min(2, "Please enter your city/location").max(80),
});

export const onboardingStep2Schema = z.object({
  interests: z
    .array(z.string())
    .min(1, "Select at least one area of interest to personalize CareerOS"),
});

export const onboardingSkillItemSchema = z.object({
  name: z.string().trim().min(1, "Skill name is required").max(40),
  level: z.enum(SKILL_LEVEL_OPTIONS),
});

export const onboardingStep3Schema = z.object({
  skills: z
    .array(onboardingSkillItemSchema)
    .min(1, "Add at least one skill you already know"),
});

export const onboardingStep4Schema = z.object({
  targetRoleTitle: z.string().trim().min(2, "Select or enter a target role"),
  targetCompanies: z
    .string()
    .trim()
    .min(2, "Enter at least one target company or type of company"),
  preferredIndustry: z.string().trim().min(2, "Select a preferred industry"),
  preferredLocation: z.string().trim().min(2, "Enter a preferred work location"),
});

export const onboardingFullSchema = onboardingStep1Schema
  .merge(onboardingStep2Schema)
  .merge(onboardingStep3Schema)
  .merge(onboardingStep4Schema);

export type OnboardingFormValues = z.infer<typeof onboardingFullSchema>;
