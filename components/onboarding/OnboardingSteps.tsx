"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  Bot,
  CheckCircle2,
  Compass,
  Cpu,
  Database,
  GitBranch,
  Layers,
  Palette,
  Plus,
  Search,
  Shield,
  Sparkles,
  Trash2,
} from "lucide-react";
import type { FieldArrayWithId, UseFormReturn } from "react-hook-form";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input, Label, Select } from "@/components/ui/input";
import { CAREER_ROLES_CATALOG } from "@/data/roles";
import type { OnboardingPreviewMetrics } from "@/lib/engine/onboarding-preview";
import { cn } from "@/lib/utils/cn";
import {
  INTEREST_OPTIONS,
  SKILL_LEVEL_OPTIONS,
  type OnboardingFormValues,
} from "@/lib/validation/onboarding-schema";

const INTEREST_META: Record<
  (typeof INTEREST_OPTIONS)[number],
  { desc: string; icon: React.ComponentType<{ className?: string }> }
> = {
  "Software Engineering": { desc: "Backend, frontend, APIs & systems", icon: Layers },
  "AI/ML": { desc: "LLMs, ML pipelines & applied intelligence", icon: Bot },
  Data: { desc: "Analytics, SQL, modeling & insights", icon: Database },
  Cybersecurity: { desc: "AppSec, threat modeling & defense", icon: Shield },
  "Cloud/DevOps": { desc: "AWS/GCP, CI/CD, containers & infra", icon: Cpu },
  Product: { desc: "User problems, metrics & execution", icon: Compass },
  Design: { desc: "UI systems, interaction & usability", icon: Palette },
  Research: { desc: "Deep technical exploration & papers", icon: Search },
};

const QUICK_SKILLS = [
  "Java",
  "JavaScript",
  "TypeScript",
  "Python",
  "React",
  "SQL",
  "Git",
  "MongoDB",
  "Node.js",
  "Docker",
  "Data Structures",
  "HTML/CSS",
];

export function Step1AboutYou({
  form,
}: {
  form: UseFormReturn<OnboardingFormValues>;
}) {
  return (
    <motion.div
      key="step-1"
      initial={{ opacity: 0, x: 12 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -12 }}
      transition={{ duration: 0.2 }}
      className="space-y-6"
    >
      <div>
        <Badge>Step 1</Badge>
        <h1 className="mt-2 text-2xl font-bold text-white">Tell us about yourself</h1>
        <p className="mt-1 text-sm text-slate-400">
          This forms the foundation of your central CareerOS profile.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="name">Full Name</Label>
          <Input id="name" {...form.register("name")} placeholder="e.g. Bhavya Sri" />
          {form.formState.errors.name && (
            <p className="text-xs text-rose-400">{form.formState.errors.name.message}</p>
          )}
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="college">College / University</Label>
          <Input
            id="college"
            {...form.register("college")}
            placeholder="e.g. ACE Engineering College"
          />
          {form.formState.errors.college && (
            <p className="text-xs text-rose-400">
              {form.formState.errors.college.message}
            </p>
          )}
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="degree">Degree</Label>
          <Input
            id="degree"
            {...form.register("degree")}
            placeholder="e.g. B.Tech Computer Science Engineering"
          />
          {form.formState.errors.degree && (
            <p className="text-xs text-rose-400">
              {form.formState.errors.degree.message}
            </p>
          )}
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="year">Current Year</Label>
          <Select id="year" {...form.register("year")}>
            <option value="1st Year">1st Year</option>
            <option value="2nd Year">2nd Year</option>
            <option value="3rd Year">3rd Year</option>
            <option value="4th Year">4th Year</option>
            <option value="Recent Graduate">Recent Graduate</option>
          </Select>
          {form.formState.errors.year && (
            <p className="text-xs text-rose-400">{form.formState.errors.year.message}</p>
          )}
        </div>
        <div className="space-y-1.5 sm:col-span-2">
          <Label htmlFor="location">Location</Label>
          <Input
            id="location"
            {...form.register("location")}
            placeholder="e.g. Hyderabad, India"
          />
          {form.formState.errors.location && (
            <p className="text-xs text-rose-400">
              {form.formState.errors.location.message}
            </p>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export function Step2Interests({
  selectedInterests,
  errorMessage,
  onToggleInterest,
}: {
  selectedInterests: string[];
  errorMessage?: string;
  onToggleInterest: (interest: string) => void;
}) {
  return (
    <motion.div
      key="step-2"
      initial={{ opacity: 0, x: 12 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -12 }}
      transition={{ duration: 0.2 }}
      className="space-y-6"
    >
      <div>
        <Badge variant="violet">Step 2</Badge>
        <h1 className="mt-2 text-2xl font-bold text-white">
          What are you interested in?
        </h1>
        <p className="mt-1 text-sm text-slate-400">
          Select the domains you want CareerOS to evaluate and connect.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {INTEREST_OPTIONS.map((interest) => {
          const meta = INTEREST_META[interest];
          const Icon = meta.icon;
          const selected = selectedInterests.includes(interest);
          return (
            <button
              key={interest}
              type="button"
              aria-pressed={selected}
              onClick={() => onToggleInterest(interest)}
              className={cn(
                "flex flex-col items-start rounded-2xl border p-4 text-left transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A6D6]",
                selected
                  ? "border-[#00A6D6] bg-[#007BA7]/15"
                  : "border-white/[0.08] bg-[#050505] hover:border-white/20"
              )}
            >
              <div className="flex w-full items-center justify-between">
                <div
                  className={cn(
                    "flex h-8 w-8 items-center justify-center rounded-lg",
                    selected
                      ? "bg-[#007BA7]/25 text-[#00A6D6]"
                      : "bg-[#111111] text-[#A7B0BE]"
                  )}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </div>
                {selected && (
                  <CheckCircle2 className="h-4 w-4 text-[#00A6D6]" aria-hidden="true" />
                )}
              </div>
              <p className="mt-3 text-sm font-semibold text-white">{interest}</p>
              <p className="mt-1 text-xs text-slate-400">{meta.desc}</p>
            </button>
          );
        })}
      </div>
      {errorMessage && <p className="text-xs text-rose-400">{errorMessage}</p>}
    </motion.div>
  );
}

export function Step3Skills({
  fields,
  newSkillName,
  newSkillLevel,
  errorMessage,
  onNewSkillNameChange,
  onNewSkillLevelChange,
  onAddSkill,
  onUpdateSkill,
  onRemoveSkill,
}: {
  fields: FieldArrayWithId<OnboardingFormValues, "skills", "id">[];
  newSkillName: string;
  newSkillLevel: (typeof SKILL_LEVEL_OPTIONS)[number];
  errorMessage?: string;
  onNewSkillNameChange: (val: string) => void;
  onNewSkillLevelChange: (lvl: (typeof SKILL_LEVEL_OPTIONS)[number]) => void;
  onAddSkill: (nameToAdd?: string) => void;
  onUpdateSkill: (
    index: number,
    value: { name: string; level: (typeof SKILL_LEVEL_OPTIONS)[number] }
  ) => void;
  onRemoveSkill: (index: number) => void;
}) {
  return (
    <motion.div
      key="step-3"
      initial={{ opacity: 0, x: 12 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -12 }}
      transition={{ duration: 0.2 }}
      className="space-y-6"
    >
      <div>
        <Badge variant="cyan">Step 3</Badge>
        <h1 className="mt-2 text-2xl font-bold text-white">What do you already know?</h1>
        <p className="mt-1 text-sm text-slate-400">
          Add your current skills and proficiency so CareerOS can identify high-impact
          gaps.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-2.5">
        <Input
          value={newSkillName}
          onChange={(e) => onNewSkillNameChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              onAddSkill();
            }
          }}
          placeholder="Add a skill (e.g. TypeScript, Docker, DSA)"
          aria-label="New skill name"
        />
        <Select
          value={newSkillLevel}
          onChange={(e) =>
            onNewSkillLevelChange(e.target.value as (typeof SKILL_LEVEL_OPTIONS)[number])
          }
          aria-label="Skill proficiency level"
          className="sm:w-44"
        >
          {SKILL_LEVEL_OPTIONS.map((lvl) => (
            <option key={lvl} value={lvl}>
              {lvl}
            </option>
          ))}
        </Select>
        <Button type="button" onClick={() => onAddSkill()} className="shrink-0">
          <Plus className="h-4 w-4" aria-hidden="true" />
          Add Skill
        </Button>
      </div>

      <div className="space-y-1.5">
        <p className="text-xs text-slate-400">Quick add:</p>
        <div className="flex flex-wrap gap-1.5">
          {QUICK_SKILLS.map((skill) => {
            const already = fields.some(
              (f) => f.name.toLowerCase() === skill.toLowerCase()
            );
            return (
              <button
                key={skill}
                type="button"
                disabled={already}
                onClick={() => onAddSkill(skill)}
                className={cn(
                  "rounded-full border px-2.5 py-1 text-xs transition-colors cursor-pointer",
                  already
                    ? "border-[#007BA7]/40 bg-[#007BA7]/15 text-[#00A6D6] opacity-80 cursor-default"
                    : "border-white/10 bg-[#050505] text-[#A7B0BE] hover:border-[#00A6D6] hover:text-white"
                )}
              >
                {already ? `✓ ${skill}` : `+ ${skill}`}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-2.5 sm:grid-cols-2">
        {fields.map((field, index) => (
          <div
            key={field.id}
            className="flex items-center justify-between gap-2 rounded-xl border border-white/[0.08] bg-[#050505] px-3.5 py-2.5"
          >
            <span className="text-sm font-medium text-white truncate">{field.name}</span>
            <div className="flex items-center gap-2">
              <Select
                value={field.level}
                onChange={(e) =>
                  onUpdateSkill(index, {
                    name: field.name,
                    level: e.target.value as (typeof SKILL_LEVEL_OPTIONS)[number],
                  })
                }
                className="h-8 w-32 text-xs"
                aria-label={`${field.name} proficiency`}
              >
                {SKILL_LEVEL_OPTIONS.map((lvl) => (
                  <option key={lvl} value={lvl}>
                    {lvl}
                  </option>
                ))}
              </Select>
              <button
                type="button"
                onClick={() => onRemoveSkill(index)}
                aria-label={`Remove ${field.name}`}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-500/15 hover:text-rose-300 cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        ))}
      </div>
      {errorMessage && <p className="text-xs text-rose-400">{errorMessage}</p>}
    </motion.div>
  );
}

export function Step4CareerTarget({
  form,
}: {
  form: UseFormReturn<OnboardingFormValues>;
}) {
  return (
    <motion.div
      key="step-4"
      initial={{ opacity: 0, x: 12 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -12 }}
      transition={{ duration: 0.2 }}
      className="space-y-6"
    >
      <div>
        <Badge>Step 4</Badge>
        <h1 className="mt-2 text-2xl font-bold text-white">Where do you want to go?</h1>
        <p className="mt-1 text-sm text-slate-400">
          Every CareerOS module aligns around your target destination.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="targetRoleTitle">Target Role</Label>
          <Select id="targetRoleTitle" {...form.register("targetRoleTitle")}>
            {CAREER_ROLES_CATALOG.map((role) => (
              <option key={role.id} value={role.title}>
                {role.title}
              </option>
            ))}
          </Select>
          {form.formState.errors.targetRoleTitle && (
            <p className="text-xs text-rose-400">
              {form.formState.errors.targetRoleTitle.message}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="preferredIndustry">Preferred Industry</Label>
          <Select id="preferredIndustry" {...form.register("preferredIndustry")}>
            <option value="Cloud & AI SaaS">Cloud &amp; AI SaaS</option>
            <option value="FinTech">FinTech</option>
            <option value="Developer Tools">Developer Tools</option>
            <option value="Enterprise Software">Enterprise Software</option>
            <option value="Consumer Tech">Consumer Tech</option>
            <option value="HealthTech / EdTech">HealthTech / EdTech</option>
          </Select>
        </div>

        <div className="space-y-1.5 sm:col-span-2">
          <Label htmlFor="targetCompanies">Target Companies (comma separated)</Label>
          <Input
            id="targetCompanies"
            {...form.register("targetCompanies")}
            placeholder="e.g. Google, Atlassian, Razorpay, Microsoft"
          />
          {form.formState.errors.targetCompanies && (
            <p className="text-xs text-rose-400">
              {form.formState.errors.targetCompanies.message}
            </p>
          )}
        </div>

        <div className="space-y-1.5 sm:col-span-2">
          <Label htmlFor="preferredLocation">Preferred Location / Work Mode</Label>
          <Input
            id="preferredLocation"
            {...form.register("preferredLocation")}
            placeholder="e.g. Hyderabad / Bengaluru / Remote"
          />
          {form.formState.errors.preferredLocation && (
            <p className="text-xs text-rose-400">
              {form.formState.errors.preferredLocation.message}
            </p>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export function Step5SystemBuild({
  analysisDone,
  analysisPhase,
  studentName,
  targetRoleTitle,
  previewMetrics,
}: {
  analysisDone: boolean;
  analysisPhase: number;
  studentName?: string;
  targetRoleTitle?: string;
  previewMetrics: OnboardingPreviewMetrics;
}) {
  return (
    <motion.div
      key="step-5"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="space-y-6"
    >
      {!analysisDone ? (
        <div className="py-8 text-center space-y-6" role="status" aria-live="polite">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-[#FF2D75]/45 bg-[#FF2D75]/10 text-[#FF4F8B]">
            <Sparkles className="h-8 w-8 animate-pulse" aria-hidden="true" />
          </div>
          <div className="space-y-2">
            <h1 className="text-2xl font-bold text-white">Analyzing your CareerOS...</h1>
            <p className="text-sm text-[#A7B0BE]">
              Connecting your roadmap, skills and opportunities for{" "}
              <span className="text-[#00A6D6] font-medium">{targetRoleTitle}</span>.
            </p>
          </div>
          <div className="mx-auto max-w-md space-y-2 text-left">
            {[
              "Calculating CareerOS Readiness baseline...",
              "Matching top career roles & skill gaps...",
              "Generating personalized milestone roadmap...",
              "Synthesizing your first three high-impact actions...",
            ].map((label, idx) => (
              <div
                key={label}
                className={cn(
                  "flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-xs transition-all",
                  analysisPhase >= idx
                    ? "border-[#007BA7]/50 bg-[#007BA7]/12 text-[#F8FAFC]"
                    : "border-white/[0.08] bg-[#050505] text-[#6B7280]"
                )}
              >
                <CheckCircle2
                  aria-hidden="true"
                  className={cn(
                    "h-4 w-4 shrink-0",
                    analysisPhase > idx ? "text-[#00A6D6]" : "text-[#FF4F8B]"
                  )}
                />
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
            <div>
              <Badge variant="cyan">System Initialized</Badge>
              <h1 className="mt-2 text-2xl font-bold text-white">Your CareerOS is ready.</h1>
              <p className="text-sm text-[#A7B0BE]">
                Personalized for {studentName} targeting{" "}
                <span className="text-[#00A6D6] font-medium">{targetRoleTitle}</span>.
              </p>
            </div>
            <div className="rounded-2xl border border-[#007BA7]/45 bg-[#050505] px-4 py-3 text-right">
              <p className="text-[10px] uppercase tracking-wider text-[#A7B0BE]">
                CareerOS Readiness
              </p>
              <p className="text-2xl font-bold text-[#00A6D6]">
                {previewMetrics.readiness}/100
              </p>
              <p className="text-[10px] text-[#6B7280]">AI-assisted readiness indicator</p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/[0.08] bg-[#050505] p-4 space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#00A6D6]">
                Top Career Matches
              </p>
              {previewMetrics.topMatches.map((m) => (
                <div key={m.role} className="flex items-center justify-between text-sm">
                  <span className="text-[#F8FAFC]">{m.role}</span>
                  <Badge variant="cyan">{m.match}% match</Badge>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-[#050505] p-4 space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#FF4F8B]">
                Top Skill Gaps
              </p>
              <ul className="space-y-1.5 text-sm text-[#A7B0BE]">
                {previewMetrics.topGaps.map((gap) => (
                  <li key={gap} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#FF2D75]" />
                    {gap}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-[#050505] p-4 space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#00A6D6] flex items-center gap-1.5">
                <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
                Initial Roadmap
              </p>
              <div className="flex flex-wrap gap-1.5">
                {previewMetrics.initialRoadmap.map((node, i) => (
                  <span
                    key={node}
                    className="rounded-lg border border-white/10 bg-[#0A0A0A] px-2.5 py-1 text-xs text-[#F8FAFC]"
                  >
                    {i + 1}. {node}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[#007BA7]/40 bg-[#111111] p-4 space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#FF4F8B]">
                First Three Actions
              </p>
              <ul className="space-y-1.5 text-xs text-[#F8FAFC]">
                {previewMetrics.firstActions.map((act) => (
                  <li key={act} className="flex items-start gap-2">
                    <CheckCircle2
                      className="h-3.5 w-3.5 text-[#00A6D6] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{act}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
}
