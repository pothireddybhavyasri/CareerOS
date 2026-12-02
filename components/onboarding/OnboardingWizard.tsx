"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm, useFieldArray, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  CheckCircle2,
  Compass,
  Cpu,
  Database,
  GitBranch,
  Layers,
  Palette,
  Plus,
  Rocket,
  Search,
  Shield,
  Sparkles,
  Trash2,
} from "lucide-react";
import { CareerosLogo } from "@/components/brand/CareerosLogo";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input, Label, Select } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils/cn";
import {
  INTEREST_OPTIONS,
  SKILL_LEVEL_OPTIONS,
  onboardingFullSchema,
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

const TARGET_ROLE_OPTIONS = [
  "Software Engineer",
  "AI Engineer",
  "Full Stack Developer",
  "Backend Engineer",
  "Frontend Engineer",
  "Data Analyst",
  "ML Engineer",
  "Cloud / DevOps Engineer",
  "Product Engineer",
  "Cybersecurity Analyst",
];

const DEFAULT_VALUES: OnboardingFormValues = {
  name: "Bhavya Sri",
  college: "ACE Engineering College",
  degree: "B.Tech Computer Science Engineering",
  year: "3rd Year",
  location: "Hyderabad, India",
  interests: ["Software Engineering", "AI/ML", "Product"],
  skills: [
    { name: "Java", level: "Intermediate" },
    { name: "JavaScript", level: "Intermediate" },
    { name: "React", level: "Intermediate" },
    { name: "SQL", level: "Intermediate" },
    { name: "Python", level: "Intermediate" },
    { name: "Git", level: "Intermediate" },
    { name: "MongoDB", level: "Beginner" },
  ],
  targetRoleTitle: "Software Engineer",
  targetCompanies: "Google, Atlassian, Razorpay, Microsoft",
  preferredIndustry: "Cloud & AI SaaS",
  preferredLocation: "Hyderabad / Bengaluru / Remote",
};

export function OnboardingWizard() {
  const router = useRouter();
  const [step, setStep] = React.useState<1 | 2 | 3 | 4 | 5>(1);
  const [newSkillName, setNewSkillName] = React.useState("");
  const [newSkillLevel, setNewSkillLevel] =
    React.useState<(typeof SKILL_LEVEL_OPTIONS)[number]>("Intermediate");
  const [analysisPhase, setAnalysisPhase] = React.useState(0);
  const [analysisDone, setAnalysisDone] = React.useState(false);

  const form = useForm<OnboardingFormValues>({
    resolver: zodResolver(onboardingFullSchema),
    defaultValues: DEFAULT_VALUES,
    mode: "onChange",
  });

  const { fields, append, remove, update } = useFieldArray({
    control: form.control,
    name: "skills",
  });

  const watchedValues = useWatch({ control: form.control });

  // Compute live preview insights for Step 5
  const previewMetrics = React.useMemo(() => {
    const skillCount = watchedValues.skills?.length ?? 0;
    const advCount =
      watchedValues.skills?.filter((s) => s.level === "Advanced").length ?? 0;
    const intCount =
      watchedValues.skills?.filter((s) => s.level === "Intermediate").length ?? 0;
    const readiness = Math.min(88, Math.max(42, 34 + skillCount * 3 + advCount * 5 + intCount * 2));
    const targetTitle = watchedValues.targetRoleTitle ?? "Software Engineer";
    const isAi = targetTitle.toLowerCase().includes("ai");
    return {
      readiness,
      topMatches: isAi
        ? [
            { role: "AI Engineer", match: 86 },
            { role: "Software Engineer", match: 84 },
            { role: "ML Engineer", match: 78 },
          ]
        : [
            { role: targetTitle, match: 92 },
            { role: "Full Stack Developer", match: 88 },
            { role: "AI Engineer", match: 81 },
          ],
      topGaps: isAi
        ? ["PyTorch & Model Training", "RAG Evaluation", "Vector Databases"]
        : ["Binary Trees & Graphs", "System Design", "Automated Testing & CI/CD"],
      initialRoadmap: isAi
        ? ["Python & Linear Algebra", "ML Foundations", "LLM & RAG Systems", "Evaluation & Deployment", "AI Portfolio & Interviews"]
        : ["Programming Core", "Data Structures & Algorithms", "Full Stack & APIs", "Databases & Caching", "System Design & Interviews"],
      firstActions: isAi
        ? [
            "Complete RAG Evaluation Pipeline — 60 min",
            "Add Vector Search Benchmark to Project — 45 min",
            "Practice 5 Applied AI Interview Questions — 30 min",
          ]
        : [
            "Complete Binary Trees — 75 min",
            "Build REST API endpoint & validation — 60 min",
            "Improve resume project bullets — 30 min",
          ],
    };
  }, [watchedValues.skills, watchedValues.targetRoleTitle]);

  const goToStep5 = () => {
    setAnalysisDone(false);
    setAnalysisPhase(0);
    setStep(5);
  };

  React.useEffect(() => {
    if (step !== 5) return;
    const timers = [
      setTimeout(() => setAnalysisPhase(1), 550),
      setTimeout(() => setAnalysisPhase(2), 1150),
      setTimeout(() => setAnalysisPhase(3), 1750),
      setTimeout(() => setAnalysisDone(true), 2350),
    ];
    return () => timers.forEach(clearTimeout);
  }, [step]);

  const validateCurrentStep = async (): Promise<boolean> => {
    if (step === 1) {
      return form.trigger(["name", "college", "degree", "year", "location"]);
    }
    if (step === 2) {
      return form.trigger(["interests"]);
    }
    if (step === 3) {
      return form.trigger(["skills"]);
    }
    if (step === 4) {
      return form.trigger([
        "targetRoleTitle",
        "targetCompanies",
        "preferredIndustry",
        "preferredLocation",
      ]);
    }
    return true;
  };

  const handleNext = async () => {
    const valid = await validateCurrentStep();
    if (!valid) return;
    if (step === 4) {
      goToStep5();
    } else if (step < 4) {
      setStep((s) => (s + 1) as 1 | 2 | 3 | 4 | 5);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep((s) => (s - 1) as 1 | 2 | 3 | 4 | 5);
    }
  };

  const toggleInterest = (interest: string) => {
    const current = form.getValues("interests");
    const next = current.includes(interest)
      ? current.filter((item) => item !== interest)
      : [...current, interest];
    form.setValue("interests", next, { shouldValidate: true });
  };

  const addSkill = (nameToAdd?: string) => {
    const clean = (nameToAdd ?? newSkillName).trim();
    if (!clean) return;
    const exists = fields.some(
      (f) => f.name.toLowerCase() === clean.toLowerCase()
    );
    if (exists) return;
    append({ name: clean, level: newSkillLevel });
    if (!nameToAdd) setNewSkillName("");
  };

  const handleEnterCareerOS = () => {
    const values = form.getValues();
    try {
      window.localStorage.setItem(
        "careeros_onboarding_profile",
        JSON.stringify({
          ...values,
          targetCompaniesList: values.targetCompanies
            .split(",")
            .map((c) => c.trim())
            .filter(Boolean),
          completedAt: new Date().toISOString(),
        })
      );
    } catch {
      // Ignore storage quota errors gracefully
    }
    router.push("/dashboard");
  };

  const stepLabels = [
    "About You",
    "Interests",
    "Current Skills",
    "Career Target",
    "System Build",
  ];

  return (
    <div className="min-h-screen bg-[#050814] bg-careeros-radial px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl space-y-6">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link href="/">
            <CareerosLogo showSubtitle />
          </Link>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                form.reset(DEFAULT_VALUES);
                goToStep5();
              }}
            >
              <Sparkles className="h-3.5 w-3.5 text-cyan-300" />
              Instant Demo Build (Bhavya Sri)
            </Button>
            <Link href="/dashboard">
              <Button variant="outline" size="sm">
                Skip to Dashboard
              </Button>
            </Link>
          </div>
        </div>

        {/* Stepper */}
        <Card className="p-4 sm:p-5">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
            <span>Step {step} of 5</span>
            <span className="font-medium text-cyan-300">{stepLabels[step - 1]}</span>
          </div>
          <Progress value={step * 20} />
          <div className="mt-3 grid grid-cols-5 gap-2">
            {stepLabels.map((label, idx) => {
              const stepNum = (idx + 1) as 1 | 2 | 3 | 4 | 5;
              const active = step === stepNum;
              const done = step > stepNum;
              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => {
                    if (stepNum <= step) setStep(stepNum);
                  }}
                  className={cn(
                    "rounded-lg py-1.5 px-2 text-center text-[11px] font-medium transition-colors cursor-pointer",
                    active
                      ? "bg-indigo-500/20 text-white border border-indigo-500/40"
                      : done
                      ? "bg-emerald-500/10 text-emerald-300 border border-emerald-500/25"
                      : "bg-[#070b18] text-slate-500 border border-slate-800/70"
                  )}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </Card>

        {/* Main Step Card */}
        <Card className="overflow-hidden border-slate-800/90">
          <CardContent className="p-6 sm:p-8">
            <AnimatePresence mode="wait">
              {step === 1 && (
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
                    <h1 className="mt-2 text-2xl font-bold text-white">
                      Tell us about yourself
                    </h1>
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
                        <p className="text-xs text-rose-400">{form.formState.errors.college.message}</p>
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
                        <p className="text-xs text-rose-400">{form.formState.errors.degree.message}</p>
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
                        <p className="text-xs text-rose-400">{form.formState.errors.location.message}</p>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}

              {step === 2 && (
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
                      const selected = watchedValues.interests?.includes(interest);
                      return (
                        <button
                          key={interest}
                          type="button"
                          onClick={() => toggleInterest(interest)}
                          className={cn(
                            "flex flex-col items-start rounded-2xl border p-4 text-left transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400",
                            selected
                              ? "border-indigo-400 bg-indigo-500/15 shadow-md shadow-indigo-500/10"
                              : "border-slate-800 bg-[#070b18] hover:border-slate-700"
                          )}
                        >
                          <div className="flex w-full items-center justify-between">
                            <div
                              className={cn(
                                "flex h-8 w-8 items-center justify-center rounded-lg",
                                selected
                                  ? "bg-indigo-500/25 text-cyan-300"
                                  : "bg-slate-800/80 text-slate-400"
                              )}
                            >
                              <Icon className="h-4 w-4" aria-hidden="true" />
                            </div>
                            {selected && (
                              <CheckCircle2 className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                            )}
                          </div>
                          <p className="mt-3 text-sm font-semibold text-white">{interest}</p>
                          <p className="mt-1 text-xs text-slate-400">{meta.desc}</p>
                        </button>
                      );
                    })}
                  </div>
                  {form.formState.errors.interests && (
                    <p className="text-xs text-rose-400">
                      {form.formState.errors.interests.message}
                    </p>
                  )}
                </motion.div>
              )}

              {step === 3 && (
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
                    <h1 className="mt-2 text-2xl font-bold text-white">
                      What do you already know?
                    </h1>
                    <p className="mt-1 text-sm text-slate-400">
                      Add your current skills and proficiency so CareerOS can identify high-impact gaps.
                    </p>
                  </div>

                  {/* Add skill bar */}
                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <Input
                      value={newSkillName}
                      onChange={(e) => setNewSkillName(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          addSkill();
                        }
                      }}
                      placeholder="Add a skill (e.g. TypeScript, Docker, DSA)"
                      aria-label="New skill name"
                    />
                    <Select
                      value={newSkillLevel}
                      onChange={(e) =>
                        setNewSkillLevel(e.target.value as (typeof SKILL_LEVEL_OPTIONS)[number])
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
                    <Button type="button" onClick={() => addSkill()} className="shrink-0">
                      <Plus className="h-4 w-4" />
                      Add Skill
                    </Button>
                  </div>

                  {/* Quick-add chips */}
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
                            onClick={() => addSkill(skill)}
                            className={cn(
                              "rounded-full border px-2.5 py-1 text-xs transition-colors cursor-pointer",
                              already
                                ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300 opacity-75 cursor-default"
                                : "border-slate-700 bg-[#070b18] text-slate-300 hover:border-indigo-400 hover:text-white"
                            )}
                          >
                            {already ? `✓ ${skill}` : `+ ${skill}`}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Current skill list */}
                  <div className="grid gap-2.5 sm:grid-cols-2">
                    {fields.map((field, index) => (
                      <div
                        key={field.id}
                        className="flex items-center justify-between gap-2 rounded-xl border border-slate-800 bg-[#070b18] px-3.5 py-2.5"
                      >
                        <span className="text-sm font-medium text-white truncate">
                          {field.name}
                        </span>
                        <div className="flex items-center gap-2">
                          <Select
                            value={field.level}
                            onChange={(e) =>
                              update(index, {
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
                            onClick={() => remove(index)}
                            aria-label={`Remove ${field.name}`}
                            className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-500/15 hover:text-rose-300 cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                  {form.formState.errors.skills && (
                    <p className="text-xs text-rose-400">
                      {form.formState.errors.skills.message}
                    </p>
                  )}
                </motion.div>
              )}

              {step === 4 && (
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
                    <h1 className="mt-2 text-2xl font-bold text-white">
                      Where do you want to go?
                    </h1>
                    <p className="mt-1 text-sm text-slate-400">
                      Every CareerOS module aligns around your target destination.
                    </p>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <Label htmlFor="targetRoleTitle">Target Role</Label>
                      <Select id="targetRoleTitle" {...form.register("targetRoleTitle")}>
                        {TARGET_ROLE_OPTIONS.map((role) => (
                          <option key={role} value={role}>
                            {role}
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
              )}

              {step === 5 && (
                <motion.div
                  key="step-5"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-6"
                >
                  {!analysisDone ? (
                    <div className="py-8 text-center space-y-6">
                      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-indigo-500/40 bg-indigo-500/15 text-cyan-300">
                        <Sparkles className="h-8 w-8 animate-pulse" aria-hidden="true" />
                      </div>
                      <div className="space-y-2">
                        <h1 className="text-2xl font-bold text-white">
                          CareerOS is building your career system.
                        </h1>
                        <p className="text-sm text-slate-400">
                          Connecting profile, skill gaps, roadmap, learning, and actions for{" "}
                          <span className="text-cyan-300 font-medium">
                            {watchedValues.targetRoleTitle}
                          </span>
                          .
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
                                ? "border-indigo-500/40 bg-indigo-500/10 text-slate-100"
                                : "border-slate-800/70 bg-[#070b18] text-slate-500"
                            )}
                          >
                            <CheckCircle2
                              className={cn(
                                "h-4 w-4 shrink-0",
                                analysisPhase > idx ? "text-emerald-400" : "text-indigo-400"
                              )}
                            />
                            <span>{label}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
                        <div>
                          <Badge variant="success">System Initialized</Badge>
                          <h1 className="mt-2 text-2xl font-bold text-white">
                            Your CareerOS is ready.
                          </h1>
                          <p className="text-sm text-slate-400">
                            Personalized for {watchedValues.name} targeting{" "}
                            <span className="text-cyan-300 font-medium">
                              {watchedValues.targetRoleTitle}
                            </span>
                            .
                          </p>
                        </div>
                        <div className="rounded-2xl border border-indigo-500/30 bg-[#070b18] px-4 py-3 text-right">
                          <p className="text-[10px] uppercase tracking-wider text-slate-400">
                            CareerOS Readiness
                          </p>
                          <p className="text-2xl font-bold text-cyan-300">
                            {previewMetrics.readiness}%
                          </p>
                          <p className="text-[10px] text-slate-400">
                            AI-assisted progress indicator
                          </p>
                        </div>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div className="rounded-2xl border border-slate-800 bg-[#070b18] p-4 space-y-2.5">
                          <p className="text-xs font-semibold uppercase tracking-wider text-indigo-300">
                            Top Career Matches
                          </p>
                          {previewMetrics.topMatches.map((m) => (
                            <div key={m.role} className="flex items-center justify-between text-sm">
                              <span className="text-slate-200">{m.role}</span>
                              <Badge variant="cyan">{m.match}% match</Badge>
                            </div>
                          ))}
                        </div>

                        <div className="rounded-2xl border border-slate-800 bg-[#070b18] p-4 space-y-2.5">
                          <p className="text-xs font-semibold uppercase tracking-wider text-amber-300">
                            Top Skill Gaps
                          </p>
                          <ul className="space-y-1.5 text-sm text-slate-300">
                            {previewMetrics.topGaps.map((gap) => (
                              <li key={gap} className="flex items-center gap-2">
                                <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                                {gap}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="rounded-2xl border border-slate-800 bg-[#070b18] p-4 space-y-2.5">
                          <p className="text-xs font-semibold uppercase tracking-wider text-violet-300 flex items-center gap-1.5">
                            <GitBranch className="h-3.5 w-3.5" />
                            Initial Roadmap
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {previewMetrics.initialRoadmap.map((node, i) => (
                              <span
                                key={node}
                                className="rounded-lg border border-slate-700/70 bg-[#0b1020] px-2.5 py-1 text-xs text-slate-200"
                              >
                                {i + 1}. {node}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="rounded-2xl border border-indigo-500/30 bg-[#0b1228] p-4 space-y-2.5">
                          <p className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
                            First Three Actions
                          </p>
                          <ul className="space-y-1.5 text-xs text-slate-200">
                            {previewMetrics.firstActions.map((act) => (
                              <li key={act} className="flex items-start gap-2">
                                <CheckCircle2 className="h-3.5 w-3.5 text-cyan-300 mt-0.5 shrink-0" />
                                <span>{act}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Footer Controls */}
            <div className="mt-8 flex items-center justify-between border-t border-slate-800 pt-5">
              <Button
                type="button"
                variant="outline"
                onClick={handleBack}
                disabled={step === 1}
              >
                <ArrowLeft className="h-4 w-4" />
                Back
              </Button>

              {step < 5 ? (
                <Button type="button" onClick={handleNext}>
                  {step === 4 ? "Build My CareerOS" : "Continue"}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              ) : (
                <Button
                  type="button"
                  size="lg"
                  disabled={!analysisDone}
                  onClick={handleEnterCareerOS}
                >
                  <Rocket className="h-4 w-4" />
                  Enter CareerOS
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
