"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm, useFieldArray, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Rocket, Sparkles } from "lucide-react";
import { CareerosLogo } from "@/components/brand/CareerosLogo";
import {
  Step1AboutYou,
  Step2Interests,
  Step3Skills,
  Step4CareerTarget,
  Step5SystemBuild,
} from "@/components/onboarding/OnboardingSteps";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { computeOnboardingPreview } from "@/lib/engine/onboarding-preview";
import { cn } from "@/lib/utils/cn";
import {
  SKILL_LEVEL_OPTIONS,
  onboardingFullSchema,
  type OnboardingFormValues,
} from "@/lib/validation/onboarding-schema";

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

const STEP_LABELS = [
  "About You",
  "Interests",
  "Current Skills",
  "Career Target",
  "System Build",
];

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

  const previewMetrics = React.useMemo(
    () =>
      computeOnboardingPreview(
        (watchedValues.skills ?? []).filter(
          (s): s is { name: string; level: (typeof SKILL_LEVEL_OPTIONS)[number] } =>
            Boolean(s?.name && s?.level)
        ),
        watchedValues.targetRoleTitle,
        (watchedValues.interests ?? []).filter((i): i is string => Boolean(i))
      ),
    [watchedValues.skills, watchedValues.targetRoleTitle, watchedValues.interests]
  );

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

  return (
    <div className="min-h-screen bg-[#050505] bg-careeros-radial px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl space-y-6">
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
              <Sparkles className="h-3.5 w-3.5 text-[#FF4F8B]" aria-hidden="true" />
              Instant Demo Build (Bhavya Sri)
            </Button>
            <Link href="/dashboard">
              <Button variant="outline" size="sm">
                Skip to Dashboard
              </Button>
            </Link>
          </div>
        </div>

        <Card className="p-4 sm:p-5">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
            <span>
              Step {step} of 5 • {STEP_LABELS[step - 1]}
            </span>
            <span>{Math.round((step / 5) * 100)}% complete</span>
          </div>
          <Progress value={(step / 5) * 100} className="h-2" />
          <div className="mt-3 grid grid-cols-5 gap-2">
            {STEP_LABELS.map((label, idx) => {
              const sNum = (idx + 1) as 1 | 2 | 3 | 4 | 5;
              const isActive = step === sNum;
              const isCompleted = step > sNum;
              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => {
                    if (sNum <= step) setStep(sNum);
                  }}
                  aria-current={isActive ? "step" : undefined}
                  className={cn(
                    "rounded-lg border px-2 py-1.5 text-[11px] font-medium transition-colors text-left truncate",
                    isActive
                      ? "border-[#00A6D6] bg-[#007BA7]/20 text-white"
                      : isCompleted
                      ? "border-[#007BA7]/50 bg-[#007BA7]/10 text-[#00A6D6] cursor-pointer"
                      : "border-white/[0.08] bg-[#050505] text-[#6B7280] cursor-default"
                  )}
                >
                  {sNum}. {label}
                </button>
              );
            })}
          </div>
        </Card>

        <Card className="overflow-hidden border-white/[0.08]">
          <CardContent className="p-6 sm:p-8">
            <AnimatePresence mode="wait">
              {step === 1 && <Step1AboutYou form={form} />}
              {step === 2 && (
                <Step2Interests
                  selectedInterests={(watchedValues.interests ?? []).filter(
                    (i): i is string => Boolean(i)
                  )}
                  errorMessage={form.formState.errors.interests?.message}
                  onToggleInterest={toggleInterest}
                />
              )}
              {step === 3 && (
                <Step3Skills
                  fields={fields}
                  newSkillName={newSkillName}
                  newSkillLevel={newSkillLevel}
                  errorMessage={form.formState.errors.skills?.message}
                  onNewSkillNameChange={setNewSkillName}
                  onNewSkillLevelChange={setNewSkillLevel}
                  onAddSkill={addSkill}
                  onUpdateSkill={update}
                  onRemoveSkill={remove}
                />
              )}
              {step === 4 && <Step4CareerTarget form={form} />}
              {step === 5 && (
                <Step5SystemBuild
                  analysisDone={analysisDone}
                  analysisPhase={analysisPhase}
                  studentName={watchedValues.name}
                  targetRoleTitle={watchedValues.targetRoleTitle}
                  previewMetrics={previewMetrics}
                />
              )}
            </AnimatePresence>

            <div className="mt-8 flex items-center justify-between border-t border-slate-800 pt-5">
              <Button
                type="button"
                variant="outline"
                onClick={handleBack}
                disabled={step === 1}
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back
              </Button>

              {step < 5 ? (
                <Button type="button" onClick={handleNext}>
                  {step === 4 ? "Build My CareerOS" : "Continue"}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              ) : (
                <Button
                  type="button"
                  size="lg"
                  disabled={!analysisDone}
                  onClick={handleEnterCareerOS}
                >
                  <Rocket className="h-4 w-4" aria-hidden="true" />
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
