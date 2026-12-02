"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Award,
  CheckCircle2,
  ExternalLink,
  FileText,
  Printer,
  Save,
  UserCheck,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input, Label, Textarea } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useCareerOS } from "@/lib/context/CareerOSContext";
import { computeIdentityStrength } from "@/lib/engine/identity-score";

const optionalUrl = z
  .string()
  .trim()
  .refine((v) => v === "" || /^https?:\/\/.+/.test(v), "Enter a valid http(s) URL");

const identitySchema = z.object({
  headline: z.string().trim().min(5, "Headline is required").max(160),
  about: z.string().trim().min(20, "About section should be at least 20 characters").max(900),
  experienceSummary: z.string().trim().min(10).max(600),
  certificationsText: z.string().trim(),
  achievementsText: z.string().trim(),
  githubUrl: optionalUrl,
  linkedinUrl: optionalUrl,
  portfolioUrl: optionalUrl,
});

type IdentityValues = z.infer<typeof identitySchema>;

export function IdentityWorkspace({
  aiOptimizerSlot,
}: {
  aiOptimizerSlot?: React.ReactNode;
}) {
  const { state, updateProfile, addResumeVersion } = useCareerOS();
  const [savedMsg, setSavedMsg] = React.useState<string | null>(null);
  const [tab, setTab] = React.useState<"editor" | "resume" | "versions">("editor");

  const strength = React.useMemo(
    () => computeIdentityStrength(state.profile, state.skills, state.projects),
    [state.profile, state.skills, state.projects]
  );

  const form = useForm<IdentityValues>({
    resolver: zodResolver(identitySchema),
    defaultValues: {
      headline: state.profile.headline,
      about: state.profile.about,
      experienceSummary: state.profile.experienceSummary,
      certificationsText: state.profile.certifications.join("\n"),
      achievementsText: state.profile.achievements.join("\n"),
      githubUrl: state.profile.githubUrl,
      linkedinUrl: state.profile.linkedinUrl,
      portfolioUrl: state.profile.portfolioUrl,
    },
  });

  React.useEffect(() => {
    form.reset({
      headline: state.profile.headline,
      about: state.profile.about,
      experienceSummary: state.profile.experienceSummary,
      certificationsText: state.profile.certifications.join("\n"),
      achievementsText: state.profile.achievements.join("\n"),
      githubUrl: state.profile.githubUrl,
      linkedinUrl: state.profile.linkedinUrl,
      portfolioUrl: state.profile.portfolioUrl,
    });
  }, [state.profile, form]);

  const onSubmit = (values: IdentityValues) => {
    const certifications = values.certificationsText
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);
    const achievements = values.achievementsText
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);

    updateProfile({
      headline: values.headline,
      about: values.about,
      experienceSummary: values.experienceSummary,
      certifications,
      achievements,
      githubUrl: values.githubUrl,
      linkedinUrl: values.linkedinUrl,
      portfolioUrl: values.portfolioUrl,
    });
    setSavedMsg("Professional Identity saved and synced with your Resume & Career Graph.");
    setTimeout(() => setSavedMsg(null), 3000);
  };

  const handleSaveSnapshot = () => {
    addResumeVersion({
      name: `${state.profile.targetRoleTitle} Snapshot #${state.resumeVersions.length + 1}`,
      targetRole: state.profile.targetRoleTitle,
      headline: state.profile.headline,
      summary: state.profile.about,
      linkedinSummary: state.profile.about,
      bullets: state.projects.flatMap(
        (p) =>
          p.analysis?.resumeBullets ?? [
            `Built ${p.name} (${p.technologies.slice(0, 3).join(", ")}) — ${p.outcomes}`,
          ]
      ),
      identityScore: strength.score,
    });
    setSavedMsg("Saved new resume snapshot version.");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 no-print">
        <div>
          <Badge>06 • Professional Identity</Badge>
          <h1 className="mt-2 text-2xl sm:text-3xl font-bold text-white">
            Professional Identity &amp; Resume Studio
          </h1>
          <p className="mt-1 text-sm text-[#A7B0BE]">
            How do I present myself? Turn verified skills, projects, and achievements into a cohesive engineering identity.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={handleSaveSnapshot}>
            <FileText className="h-3.5 w-3.5" />
            Save Version Snapshot
          </Button>
          <Button variant="secondary" size="sm" onClick={() => window.print()}>
            <Printer className="h-3.5 w-3.5" />
            Print / Export PDF
          </Button>
        </div>
      </div>

      {savedMsg && (
        <div className="flex items-center gap-2 rounded-2xl border border-emerald-500/35 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200 no-print">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{savedMsg}</span>
        </div>
      )}

      {/* Identity Strength Card with transparent calculation */}
      <Card className="border-[#007BA7]/35 bg-[#0A0A0A] no-print">
        <CardHeader className="pb-3">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <CardTitle className="flex items-center gap-2 text-base">
                <UserCheck className="h-4 w-4 text-[#00A6D6]" />
                Identity Strength Score
              </CardTitle>
              <CardDescription>
                Transparently computed from completeness across headline, narrative, skills, projects, links, and credentials.
              </CardDescription>
            </div>
            <div className="text-right">
              <span className="text-3xl font-extrabold text-[#00A6D6]">
                {strength.score}
              </span>
              <span className="text-sm text-[#A7B0BE]"> / 100</span>
            </div>
          </div>
          <Progress value={strength.score} className="mt-2" />
        </CardHeader>
        <CardContent className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4 text-xs">
          {strength.breakdown.map((part) => (
            <div
              key={part.label}
              className="rounded-xl border border-white/[0.08] bg-[#050505] p-3 space-y-1"
            >
              <div className="flex items-center justify-between">
                <span className="font-semibold text-white">{part.label}</span>
                <span className="font-mono text-[#00A6D6]">
                  {part.points}/{part.maxPoints}
                </span>
              </div>
              <p className="text-[11px] text-[#A7B0BE]">{part.explanation}</p>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* AI Optimizer Slot */}
      <div className="no-print">{aiOptimizerSlot}</div>

      <Tabs value={tab} onValueChange={(v) => setTab(v as typeof tab)}>
        <TabsList className="no-print">
          <TabsTrigger value="editor">Identity Profile Editor</TabsTrigger>
          <TabsTrigger value="resume">Live Resume Preview</TabsTrigger>
          <TabsTrigger value="versions">
            Saved Versions ({state.resumeVersions.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="editor" className="no-print">
          <Card>
            <CardContent className="p-6">
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <div className="space-y-1.5">
                  <Label htmlFor="id-headline">Professional Headline</Label>
                  <Input id="id-headline" {...form.register("headline")} />
                  {form.formState.errors.headline && (
                    <p className="text-xs text-red-400">{form.formState.errors.headline.message}</p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="id-about">About / Executive Summary</Label>
                  <Textarea id="id-about" {...form.register("about")} />
                  {form.formState.errors.about && (
                    <p className="text-xs text-red-400">{form.formState.errors.about.message}</p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="id-exp">Experience &amp; Engineering Delivery Summary</Label>
                  <Textarea id="id-exp" {...form.register("experienceSummary")} />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="id-certs">Certifications (one per line)</Label>
                    <Textarea id="id-certs" {...form.register("certificationsText")} />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="id-ach">Achievements (one per line)</Label>
                    <Textarea id="id-ach" {...form.register("achievementsText")} />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="space-y-1.5">
                    <Label htmlFor="id-github">GitHub URL</Label>
                    <Input id="id-github" {...form.register("githubUrl")} />
                    {form.formState.errors.githubUrl && (
                      <p className="text-xs text-red-400">{form.formState.errors.githubUrl.message}</p>
                    )}
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="id-linkedin">LinkedIn URL</Label>
                    <Input id="id-linkedin" {...form.register("linkedinUrl")} />
                    {form.formState.errors.linkedinUrl && (
                      <p className="text-xs text-red-400">{form.formState.errors.linkedinUrl.message}</p>
                    )}
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="id-portfolio">Portfolio URL</Label>
                    <Input id="id-portfolio" {...form.register("portfolioUrl")} />
                    {form.formState.errors.portfolioUrl && (
                      <p className="text-xs text-red-400">{form.formState.errors.portfolioUrl.message}</p>
                    )}
                  </div>
                </div>

                <Button type="submit">
                  <Save className="h-4 w-4" />
                  Save Identity Changes
                </Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="resume">
          <Card className="bg-white text-slate-900 border-slate-200">
            <CardContent className="p-5 sm:p-8 space-y-5 max-w-4xl mx-auto">
              <div className="border-b border-slate-300 pb-4">
                <h2 className="text-2xl font-bold text-slate-900">
                  {state.profile.name}
                </h2>
                <p className="text-sm font-medium text-[#007BA7] mt-0.5">
                  {state.profile.headline}
                </p>
                <p className="text-xs text-slate-600 mt-1.5 break-words">
                  {state.profile.location} • {state.profile.email} •{" "}
                  {state.profile.githubUrl} • {state.profile.linkedinUrl}
                </p>
              </div>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#6B7280]">
                  Summary
                </h3>
                <p className="mt-1 text-sm text-slate-800 leading-relaxed">
                  {state.profile.about}
                </p>
              </div>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#6B7280]">
                  Education
                </h3>
                <p className="mt-1 text-sm font-semibold text-slate-900">
                  {state.profile.degree} — {state.profile.college} ({state.profile.year})
                </p>
              </div>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#6B7280]">
                  Technical Skills
                </h3>
                <p className="mt-1 text-sm text-slate-800">
                  {state.skills.map((s) => `${s.name} (${s.level})`).join(" • ")}
                </p>
              </div>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#6B7280]">
                  Engineering Projects
                </h3>
                <div className="mt-2 space-y-3">
                  {state.projects.map((proj) => (
                    <div key={proj.id}>
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-bold text-slate-900">
                          {proj.name}{" "}
                          <span className="font-normal text-slate-600">
                            ({proj.technologies.slice(0, 4).join(", ")})
                          </span>
                        </p>
                      </div>
                      <ul className="mt-1 list-disc pl-5 text-xs text-slate-700 space-y-0.5">
                        {(proj.analysis?.resumeBullets ?? [proj.description, proj.outcomes]).map(
                          (b) => (
                            <li key={b}>{b}</li>
                          )
                        )}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#6B7280]">
                    Certifications
                  </h3>
                  <ul className="mt-1 list-disc pl-5 text-xs text-slate-700">
                    {state.profile.certifications.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#6B7280]">
                    Achievements
                  </h3>
                  <ul className="mt-1 list-disc pl-5 text-xs text-slate-700">
                    {state.profile.achievements.map((a) => (
                      <li key={a}>{a}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="versions" className="no-print">
          <div className="grid gap-4 md:grid-cols-2">
            {state.resumeVersions.map((ver) => (
              <Card key={ver.id}>
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base flex items-center gap-2">
                      <Award className="h-4 w-4 text-[#00A6D6]" />
                      {ver.name}
                    </CardTitle>
                    <Badge variant="cyan">{ver.identityScore}/100</Badge>
                  </div>
                  <CardDescription>
                    Target: {ver.targetRole} • Created {ver.createdAt.slice(0, 10)}
                  </CardDescription>
                </CardHeader>
                <CardContent className="text-xs space-y-2 text-[#A7B0BE]">
                  <p className="font-medium text-white">{ver.headline}</p>
                  <p className="text-[#A7B0BE] line-clamp-3">{ver.summary}</p>
                  <div className="pt-1 flex items-center gap-3 text-[#00A6D6]">
                    <a
                      href={state.profile.githubUrl || "#"}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 hover:underline"
                    >
                      GitHub <ExternalLink className="h-3 w-3" />
                    </a>
                    <a
                      href={state.profile.linkedinUrl || "#"}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 hover:underline"
                    >
                      LinkedIn <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
