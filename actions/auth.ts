"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import { DEMO_MODE_COOKIE, isSupabaseConfigured } from "@/lib/supabase/config";
import { createSupabaseServerClient } from "@/lib/supabase/server";

const authSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address"),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters")
    .max(100),
});

export interface AuthActionResult {
  ok: boolean;
  error?: string;
  info?: string;
}

export async function signInAction(formData: {
  email: string;
  password: string;
}): Promise<AuthActionResult> {
  const parsed = authSchema.safeParse(formData);
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid credentials." };
  }

  if (!isSupabaseConfigured()) {
    return {
      ok: false,
      error:
        "Supabase credentials are not configured in this environment. Use Demo Mode below to explore CareerOS immediately.",
    };
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return { ok: false, error: "Authentication service unavailable." };
  }

  const { error } = await supabase.auth.signInWithPassword(parsed.data);
  if (error) {
    return { ok: false, error: "Incorrect email or password. Please try again." };
  }

  const cookieStore = await cookies();
  cookieStore.delete(DEMO_MODE_COOKIE);
  return { ok: true };
}

export async function signUpAction(formData: {
  email: string;
  password: string;
}): Promise<AuthActionResult> {
  const parsed = authSchema.safeParse(formData);
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid registration details." };
  }

  if (!isSupabaseConfigured()) {
    return {
      ok: false,
      error:
        "Supabase credentials are not configured in this environment. Use Demo Mode below to explore CareerOS.",
    };
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return { ok: false, error: "Authentication service unavailable." };
  }

  const { error } = await supabase.auth.signUp({
    email: parsed.data.email,
    password: parsed.data.password,
  });

  if (error) {
    return { ok: false, error: "Unable to create account with those details." };
  }

  return {
    ok: true,
    info: "Account created. Check your inbox if email verification is enabled, or sign in now.",
  };
}

export async function enterDemoModeAction() {
  const cookieStore = await cookies();
  cookieStore.set(DEMO_MODE_COOKIE, "1", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
  redirect("/dashboard");
}

export async function signOutAction() {
  const supabase = await createSupabaseServerClient();
  if (supabase) {
    await supabase.auth.signOut();
  }
  const cookieStore = await cookies();
  cookieStore.delete(DEMO_MODE_COOKIE);
  redirect("/login");
}
