"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, RotateCcw, Save, Shield, User } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input, Label, Select, Textarea } from "@/components/ui/input";
import { DEMO_STUDENT_PROFILE } from "@/data/demo-profile";
import { CAREER_ROLES_CATALOG } from "@/data/roles";
import { useCareerOS } from "@/lib/context/CareerOSContext";
import { settingsFormSchema, type SettingsFormValues } from "@/lib/validation/schemas";
import { updateProfileAction } from "@/actions/profile";
import { signOutAction } from "@/actions/auth";

export default function SettingsPage() {
  const { state, updateProfile, resetDemoState } = useCareerOS();
  const [savedBanner, setSavedBanner] = React.useState<string | null>(null);
  const [errorBanner, setErrorBanner] = React.useState<string | null>(null);
  const [saving, setSaving] = React.useState(false);

  const form = useForm<SettingsFormValues>({
    resolver: zodResolver(settingsFormSchema),
    defaultValues: {
      name: state.profile.name,
      college: state.profile.college,
      degree: state.profile.degree,
      year: state.profile.year,
      location: state.profile.location,
      targetRoleTitle: state.profile.targetRoleTitle,
      preferredIndustry: state.profile.preferredIndustry,
      preferredLocation: state.profile.preferredLocation,
      targetCompaniesText: state.profile.targetCompanies.join(", "),
      interestsText: state.profile.interests.join(", "),
      goals: state.profile.goals,
    },
  });

  const onSubmit = async (values: SettingsFormValues) => {
    setSaving(true);
    setSavedBanner(null);
    setErrorBanner(null);
    try {
      const companies = values.targetCompaniesText
        .split(",")
        .map((c) => c.trim())
        .filter(Boolean);
      const interests = values.interestsText
        .split(",")
        .map((c) => c.trim())
        .filter(Boolean);

      const res = await updateProfileAction({
        name: values.name,
        college: values.college,
        degree: values.degree,
        year: values.year,
        location: values.location,
        targetRoleTitle: values.targetRoleTitle,
        preferredIndustry: values.preferredIndustry,
        preferredLocation: values.preferredLocation,
        goals: values.goals,
        targetCompanies: companies,
        interests,
      });

      if (!res.ok) {
        setErrorBanner(res.error ?? "Could not save profile.");
        return;
      }

      updateProfile({
        name: values.name,
        college: values.college,
        degree: values.degree,
        year: values.year,
        location: values.location,
        targetRoleTitle: values.targetRoleTitle,
        preferredIndustry: values.preferredIndustry,
        preferredLocation: values.preferredLocation,
        targetCompanies: companies,
        interests,
        goals: values.goals,
      });

      setSavedBanner("Profile updated. CareerOS context refreshed across all modules.");
    } finally {
      setSaving(false);
    }
  };

  const handleResetDemo = () => {
    resetDemoState();
    form.reset({
      name: DEMO_STUDENT_PROFILE.name,
      college: DEMO_STUDENT_PROFILE.college,
      degree: DEMO_STUDENT_PROFILE.degree,
      year: DEMO_STUDENT_PROFILE.year,
      location: DEMO_STUDENT_PROFILE.location,
      targetRoleTitle: DEMO_STUDENT_PROFILE.targetRoleTitle,
      preferredIndustry: DEMO_STUDENT_PROFILE.preferredIndustry,
      preferredLocation: DEMO_STUDENT_PROFILE.preferredLocation,
      targetCompaniesText: DEMO_STUDENT_PROFILE.targetCompanies.join(", "),
      interestsText: DEMO_STUDENT_PROFILE.interests.join(", "),
      goals: DEMO_STUDENT_PROFILE.goals,
    });
    setSavedBanner("Restored Bhavya Sri demo profile defaults.");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Badge>System &amp; Profile</Badge>
          <h1 className="mt-2 text-2xl sm:text-3xl font-bold text-white">
            Career Profile &amp; Settings
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Your central CareerOS source of truth. Changes propagate across Discover, Roadmap, Opportunities, and the AI Career Agent.
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          <Button variant="outline" size="sm" onClick={handleResetDemo}>
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Demo Profile
          </Button>
          <form action={signOutAction}>
            <Button variant="danger" size="sm" type="submit">
              Sign Out
            </Button>
          </form>
        </div>
      </div>

      {savedBanner && (
        <div className="flex items-center gap-2 rounded-2xl border border-[#007BA7]/45 bg-[#007BA7]/15 px-4 py-3 text-sm text-[#7DD3FC]">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{savedBanner}</span>
        </div>
      )}

      {errorBanner && (
        <div className="rounded-2xl border border-red-500/35 bg-red-500/10 px-4 py-3 text-sm text-red-200">
          {errorBanner}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-4 w-4 text-[#00A6D6]" />
              Editable Student Profile
            </CardTitle>
            <CardDescription>
              Edit Bhavya Sri&apos;s demo profile or customize with your own academic &amp; career target details.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="settings-name">Full Name</Label>
                  <Input id="settings-name" {...form.register("name")} />
                  {form.formState.errors.name && (
                    <p className="text-xs text-rose-400">{form.formState.errors.name.message}</p>
                  )}
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="settings-college">College</Label>
                  <Input id="settings-college" {...form.register("college")} />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="settings-degree">Degree</Label>
                  <Input id="settings-degree" {...form.register("degree")} />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="settings-year">Year</Label>
                  <Select id="settings-year" {...form.register("year")}>
                    <option value="1st Year">1st Year</option>
                    <option value="2nd Year">2nd Year</option>
                    <option value="3rd Year">3rd Year</option>
                    <option value="4th Year">4th Year</option>
                    <option value="Recent Graduate">Recent Graduate</option>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="settings-location">Location</Label>
                  <Input id="settings-location" {...form.register("location")} />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="settings-role">Target Role</Label>
                  <Select id="settings-role" {...form.register("targetRoleTitle")}>
                    {CAREER_ROLES_CATALOG.map((role) => (
                      <option key={role.id} value={role.title}>
                        {role.title}
                      </option>
                    ))}
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="settings-industry">Preferred Industry</Label>
                  <Input id="settings-industry" {...form.register("preferredIndustry")} />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="settings-pref-loc">Preferred Work Location</Label>
                  <Input id="settings-pref-loc" {...form.register("preferredLocation")} />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="settings-companies">Target Companies (comma separated)</Label>
                <Input id="settings-companies" {...form.register("targetCompaniesText")} />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="settings-interests">Interests (comma separated)</Label>
                <Input id="settings-interests" {...form.register("interestsText")} />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="settings-goals">Career Goal</Label>
                <Textarea id="settings-goals" {...form.register("goals")} />
              </div>

              <Button type="submit" disabled={saving}>
                <Save className="h-4 w-4" />
                {saving ? "Saving Profile..." : "Save Profile Changes"}
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card className="h-fit">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Shield className="h-4 w-4 text-[#FF4F8B]" />
              Security &amp; Mode
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-xs text-[#A7B0BE]">
            <div className="rounded-xl border border-white/[0.08] bg-[#050505] p-3 space-y-1">
              <p className="font-semibold text-white">Row Level Security</p>
              <p>
                Supabase PostgreSQL schema enforces per-user isolation on all 23 normalized tables.
              </p>
            </div>
            <div className="rounded-xl border border-white/[0.08] bg-[#050505] p-3 space-y-1">
              <p className="font-semibold text-white">Server-Side AI Calls</p>
              <p>
                All Gemini API calls execute strictly inside Next.js API routes with structured fallback when keys are absent.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
