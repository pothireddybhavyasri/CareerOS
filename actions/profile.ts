"use server";

import { z } from "zod";
import { saveStudentProfile } from "@/lib/db/profile-repository";

const profileUpdateSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(80),
  college: z.string().trim().min(2, "College is required").max(120),
  degree: z.string().trim().min(2, "Degree is required").max(120),
  year: z.string().trim().min(1, "Year is required").max(40),
  location: z.string().trim().min(2, "Location is required").max(80),
  targetRoleTitle: z.string().trim().min(2, "Target role is required").max(80),
  preferredIndustry: z.string().trim().max(80),
  preferredLocation: z.string().trim().max(80),
  goals: z.string().trim().max(400),
  targetCompanies: z.array(z.string().trim()).max(15),
  interests: z.array(z.string().trim()).max(15),
});

export async function updateProfileAction(
  payload: z.infer<typeof profileUpdateSchema>
) {
  const parsed = profileUpdateSchema.safeParse(payload);
  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message ?? "Invalid profile input.",
    };
  }

  return saveStudentProfile(parsed.data);
}
