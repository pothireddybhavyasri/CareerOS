import { DEMO_STUDENT_PROFILE } from "@/data/demo-profile";
import { findRoleByIdOrTitle } from "@/lib/engine/skill-matching";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { StudentProfile } from "@/types/career";

export async function getStudentProfile(): Promise<StudentProfile> {
  if (!isSupabaseConfigured()) {
    return DEMO_STUDENT_PROFILE;
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return DEMO_STUDENT_PROFILE;
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return DEMO_STUDENT_PROFILE;
  }

  const { data } = await supabase
    .from("profiles")
    .select("*")
    .eq("user_id", user.id)
    .maybeSingle();

  if (!data) {
    return {
      ...DEMO_STUDENT_PROFILE,
      id: user.id,
      email: user.email ?? DEMO_STUDENT_PROFILE.email,
      isDemo: false,
    };
  }

  return {
    id: data.id,
    name: data.name,
    email: user.email ?? DEMO_STUDENT_PROFILE.email,
    college: data.college,
    degree: data.degree,
    year: data.academic_year,
    location: data.location,
    preferredIndustry: data.preferred_industry,
    preferredLocation: data.preferred_location,
    preferredWorkStyle: data.preferred_work_style ?? "Builder",
    targetRoleId: data.target_role_id ?? "role-swe",
    targetRoleTitle: data.target_role_title,
    targetCompanies: data.target_companies ?? [],
    interests: data.interests ?? [],
    strengths: data.strengths ?? [],
    weaknesses: data.weaknesses ?? [],
    preferredSubjects: data.preferred_subjects ?? [],
    goals: data.goals ?? "",
    headline: data.headline ?? "",
    about: data.about ?? "",
    githubUrl: data.github_url ?? "",
    linkedinUrl: data.linkedin_url ?? "",
    portfolioUrl: data.portfolio_url ?? "",
    experienceSummary: data.experience_summary ?? "",
    certifications: [],
    achievements: [],
    onboardingCompleted: Boolean(data.onboarding_completed),
    isDemo: false,
    updatedAt: data.updated_at,
  };
}

export async function saveStudentProfile(
  profile: Partial<StudentProfile>
): Promise<{ ok: boolean; persistedToSupabase: boolean; error?: string }> {
  if (!isSupabaseConfigured()) {
    return { ok: true, persistedToSupabase: false };
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return { ok: true, persistedToSupabase: false };
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { ok: true, persistedToSupabase: false };
  }

  const resolvedRole = findRoleByIdOrTitle(
    profile.targetRoleTitle ?? profile.targetRoleId ?? "Software Engineer"
  );

  const { error } = await supabase.from("profiles").upsert(
    {
      user_id: user.id,
      name: profile.name ?? DEMO_STUDENT_PROFILE.name,
      college: profile.college ?? "",
      degree: profile.degree ?? "",
      academic_year: profile.year ?? "",
      location: profile.location ?? "",
      preferred_industry: profile.preferredIndustry ?? "",
      preferred_location: profile.preferredLocation ?? "",
      preferred_work_style: profile.preferredWorkStyle ?? "Builder",
      target_role_id: resolvedRole.id,
      target_role_title: resolvedRole.title,
      target_companies: profile.targetCompanies ?? [],
      interests: profile.interests ?? [],
      strengths: profile.strengths ?? [],
      weaknesses: profile.weaknesses ?? [],
      preferred_subjects: profile.preferredSubjects ?? [],
      goals: profile.goals ?? "",
      headline: profile.headline ?? "",
      about: profile.about ?? "",
      github_url: profile.githubUrl ?? "",
      linkedin_url: profile.linkedinUrl ?? "",
      portfolio_url: profile.portfolioUrl ?? "",
      experience_summary: profile.experienceSummary ?? "",
      onboarding_completed: profile.onboardingCompleted ?? true,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "user_id" }
  );

  if (error) {
    return {
      ok: false,
      persistedToSupabase: false,
      error: "Unable to save profile to database right now.",
    };
  }

  return { ok: true, persistedToSupabase: true };
}
