import { z } from "zod";
import type { ApplicationStatus } from "@/types/career";

export const APPLICATION_STATUSES: readonly ApplicationStatus[] = [
  "Saved",
  "Applied",
  "Assessment",
  "Interview",
  "Final Round",
  "Offer",
  "Rejected",
] as const;

export const safeUrlSchema = z
  .string()
  .trim()
  .refine(
    (value) => value === "" || /^https?:\/\/.+/.test(value),
    "Must be a valid http:// or https:// URL"
  );

export const dateStringSchema = z
  .string()
  .trim()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Date must be in YYYY-MM-DD format");

export const scoreRangeSchema = z.number().min(0).max(100);

export const skillMutationSchema = z.object({
  name: z.string().trim().min(1, "Skill name is required").max(50),
  level: z.enum(["Beginner", "Intermediate", "Advanced"]),
});

export const projectFormSchema = z.object({
  name: z.string().trim().min(2, "Project name is required").max(80),
  description: z.string().trim().min(10, "Describe what the project does").max(600),
  technologiesText: z.string().trim().min(2, "List at least one technology").max(300),
  githubUrl: safeUrlSchema,
  liveUrl: safeUrlSchema,
  role: z.string().trim().min(2, "Specify your role").max(80),
  featuresText: z.string().trim().min(5, "List key features (comma or newline separated)").max(800),
  challenges: z.string().trim().min(5, "Describe an engineering challenge").max(500),
  outcomes: z.string().trim().min(5, "Describe outcomes or impact").max(500),
  status: z.enum(["In Progress", "Completed", "Polishing"]),
});

export type ProjectFormValues = z.infer<typeof projectFormSchema>;

export const applicationFormSchema = z.object({
  company: z.string().trim().min(2, "Company name is required").max(80),
  role: z.string().trim().min(2, "Role title is required").max(100),
  appliedDate: dateStringSchema,
  deadline: dateStringSchema,
  resumeVersion: z.string().trim().min(1, "Resume version is required").max(60),
  atsScore: scoreRangeSchema,
  status: z.enum([
    "Saved",
    "Applied",
    "Assessment",
    "Interview",
    "Final Round",
    "Offer",
    "Rejected",
  ]),
  notes: z.string().trim().max(400),
  nextAction: z.string().trim().min(3, "Add a next action").max(250),
});

export type ApplicationFormValues = z.infer<typeof applicationFormSchema>;

export const identityFormSchema = z.object({
  headline: z.string().trim().min(5, "Headline is required").max(160),
  about: z.string().trim().min(20, "About section should be at least 20 characters").max(900),
  experienceSummary: z.string().trim().min(10, "Experience summary is required").max(600),
  certificationsText: z.string().trim().max(1500),
  achievementsText: z.string().trim().max(1500),
  githubUrl: safeUrlSchema,
  linkedinUrl: safeUrlSchema,
  portfolioUrl: safeUrlSchema,
});

export type IdentityFormValues = z.infer<typeof identityFormSchema>;

export const settingsFormSchema = z.object({
  name: z.string().trim().min(2, "Name is required").max(80),
  college: z.string().trim().min(2, "College is required").max(120),
  degree: z.string().trim().min(2, "Degree is required").max(120),
  year: z.string().trim().min(1, "Academic year is required").max(40),
  location: z.string().trim().min(2, "Location is required").max(80),
  targetRoleTitle: z.string().trim().min(2, "Target role is required").max(80),
  preferredIndustry: z.string().trim().min(2, "Preferred industry is required").max(80),
  preferredLocation: z.string().trim().min(2, "Preferred work location is required").max(80),
  targetCompaniesText: z.string().trim().min(2, "List at least one company").max(300),
  interestsText: z.string().trim().min(2, "List at least one interest").max(300),
  goals: z.string().trim().min(5, "Describe your career goal").max(400),
});

export type SettingsFormValues = z.infer<typeof settingsFormSchema>;

/**
 * Prevents open-redirect vulnerabilities on auth callbacks by allowing only
 * internal relative paths starting with a single forward slash.
 */
export function sanitizeRedirectPath(
  candidate: string | null | undefined,
  fallback = "/dashboard"
): string {
  if (!candidate) return fallback;
  const trimmed = candidate.trim();
  if (
    !trimmed.startsWith("/") ||
    trimmed.startsWith("//") ||
    trimmed.includes("\\") ||
    trimmed.includes("://")
  ) {
    return fallback;
  }
  return trimmed;
}
