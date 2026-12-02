"use client";

import * as React from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  ArrowRight,
  Briefcase,
  Calendar,
  FileCheck,
  Plus,
  Sparkles,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ModalDialog } from "@/components/ui/dialog";
import { Input, Label, Select, Textarea } from "@/components/ui/input";
import { ModuleEmptyState } from "@/components/ui/state-views";
import { useCareerOS } from "@/lib/context/CareerOSContext";
import { cn } from "@/lib/utils/cn";
import type { ApplicationStatus, JobApplication } from "@/types/career";

const COLUMNS: ApplicationStatus[] = [
  "Saved",
  "Applied",
  "Assessment",
  "Interview",
  "Final Round",
  "Offer",
  "Rejected",
];

const applicationSchema = z.object({
  company: z.string().trim().min(2, "Company name is required").max(80),
  role: z.string().trim().min(2, "Role title is required").max(100),
  appliedDate: z.string().min(4, "Date is required"),
  deadline: z.string().min(4, "Deadline is required"),
  resumeVersion: z.string().trim().min(1, "Resume version is required"),
  atsScore: z.number().min(0).max(100),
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

type ApplicationFormValues = z.infer<typeof applicationSchema>;

export function ApplicationsTracker() {
  const { state, addApplication, updateApplicationStatus, pushNotification } =
    useCareerOS();
  const [modalOpen, setModalOpen] = React.useState(false);
  const [draggedId, setDraggedId] = React.useState<string | null>(null);

  const form = useForm<ApplicationFormValues>({
    resolver: zodResolver(applicationSchema),
    defaultValues: {
      company: "",
      role: state.profile.targetRoleTitle,
      appliedDate: new Date().toISOString().slice(0, 10),
      deadline: "2026-12-25",
      resumeVersion: state.resumeVersions[0]?.name ?? "SWE-v2.1",
      atsScore: 80,
      status: "Applied",
      notes: "",
      nextAction: "Review company engineering blog and prepare 2 project stories.",
    },
  });

  const handleAdd = (values: ApplicationFormValues) => {
    addApplication(values);
    setModalOpen(false);
    form.reset();
    pushNotification({
      title: `Application tracked: ${values.company}`,
      description: `${values.role} added to ${values.status} column.`,
      priority: "low",
      category: "deadline",
      actionLabel: "Open Tracker",
      actionRoute: "/applications",
    });
  };

  const interviewApp = state.applications.find(
    (a) => a.status === "Interview" || a.status === "Final Round"
  );

  const moveApp = (app: JobApplication, nextStatus: ApplicationStatus) => {
    updateApplicationStatus(app.id, nextStatus);
    if (nextStatus === "Interview" || nextStatus === "Final Round") {
      pushNotification({
        title: `Interview stage reached: ${app.company}`,
        description: `Prepare ${app.role} technical & project questions in Interview Prep.`,
        priority: "high",
        category: "interview",
        actionLabel: "Prepare Now",
        actionRoute: "/interview",
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Badge variant="violet">07 • Internships &amp; Jobs</Badge>
          <h1 className="mt-2 text-2xl sm:text-3xl font-bold text-white">
            Application Pipeline &amp; Next Actions
          </h1>
          <p className="mt-1 text-sm text-[#A7B0BE]">
            How do I get selected? Track every internship, job, ATS score, and AI-recommended next move across 7 Kanban stages.
          </p>
        </div>
        <Button onClick={() => setModalOpen(true)}>
          <Plus className="h-4 w-4" />
          Add Application
        </Button>
      </div>

      {/* Connected AI Recommendation Banner */}
      {interviewApp && (
        <Card className="border-[#007BA7]/45 bg-[#111111]">
          <CardContent className="p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#007BA7]/20 text-[#00A6D6]">
                <Sparkles className="h-4 w-4" />
              </div>
              <div className="space-y-1 text-xs">
                <p className="font-semibold text-white">
                  Priority Action for {interviewApp.company} ({interviewApp.status})
                </p>
                <p className="text-[#A7B0BE]">{interviewApp.nextAction}</p>
              </div>
            </div>
            <Link href="/interview">
              <Button size="sm" variant="cyan">
                Practice Interview
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </Link>
          </CardContent>
        </Card>
      )}

      {state.applications.length === 0 ? (
        <ModuleEmptyState
          title="No applications tracked yet"
          description="Start by exploring opportunities matched to your career goal or add an application manually."
          actionLabel="Explore Opportunities"
          onAction={() => setModalOpen(true)}
          icon={<Briefcase className="h-5 w-5" />}
        />
      ) : (
        <div className="flex gap-4 overflow-x-auto pb-4">
          {COLUMNS.map((column) => {
            const colApps = state.applications.filter((a) => a.status === column);
            return (
              <div
                key={column}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => {
                  if (draggedId) {
                    const target = state.applications.find(
                      (a) => a.id === draggedId
                    );
                    if (target && target.status !== column) {
                      moveApp(target, column);
                    }
                    setDraggedId(null);
                  }
                }}
                className="w-72 shrink-0 rounded-2xl border border-white/[0.08] bg-[#0A0A0A] p-3.5 flex flex-col gap-3"
              >
                <div className="flex items-center justify-between px-1">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#A7B0BE]">
                    {column}
                  </span>
                  <Badge variant="neutral" className="text-[10px]">
                    {colApps.length}
                  </Badge>
                </div>

                <div className="space-y-2.5 min-h-[120px]">
                  {colApps.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-white/[0.08] p-4 text-center text-[11px] text-[#6B7280]">
                      Drag or move cards here
                    </div>
                  ) : (
                    colApps.map((app) => (
                      <div
                        key={app.id}
                        draggable
                        onDragStart={() => setDraggedId(app.id)}
                        className={cn(
                          "rounded-xl border border-white/[0.08] bg-[#111111] p-3.5 space-y-2.5 text-xs cursor-grab active:cursor-grabbing hover:border-[#007BA7]/50 transition-colors"
                        )}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="font-bold text-white">{app.company}</p>
                            <p className="text-[#A7B0BE]">{app.role}</p>
                          </div>
                          <Badge
                            variant={app.atsScore >= 82 ? "success" : "cyan"}
                            className="text-[10px] shrink-0"
                          >
                            ATS {app.atsScore}%
                          </Badge>
                        </div>

                        <div className="flex flex-wrap gap-2 text-[11px] text-[#A7B0BE]">
                          <span className="inline-flex items-center gap-1">
                            <Calendar className="h-3 w-3" /> Due {app.deadline}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <FileCheck className="h-3 w-3" /> {app.resumeVersion}
                          </span>
                        </div>

                        {app.notes && (
                          <p className="text-[11px] text-[#A7B0BE] line-clamp-2">
                            {app.notes}
                          </p>
                        )}

                        <div className="rounded-lg border border-[#007BA7]/30 bg-[#050505] p-2 text-[11px]">
                          <p className="font-semibold text-[#00A6D6]">Next Action</p>
                          <p className="text-[#A7B0BE] mt-0.5">{app.nextAction}</p>
                        </div>

                        <Select
                          value={app.status}
                          aria-label={`Change status for ${app.company} ${app.role}`}
                          onChange={(e) =>
                            moveApp(app, e.target.value as ApplicationStatus)
                          }
                          className="h-8 text-[11px]"
                        >
                          {COLUMNS.map((opt) => (
                            <option key={opt} value={opt}>
                              Stage: {opt}
                            </option>
                          ))}
                        </Select>
                      </div>
                    ))
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Add Application Modal */}
      <ModalDialog
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Track New Application"
        description="Log an internship, job, or hackathon application with its resume version and next action."
      >
        <form onSubmit={form.handleSubmit(handleAdd)} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="app-company">Company / Organization</Label>
              <Input id="app-company" {...form.register("company")} placeholder="e.g. Atlassian" />
              {form.formState.errors.company && (
                <p className="text-xs text-red-400">{form.formState.errors.company.message}</p>
              )}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="app-role">Role</Label>
              <Input id="app-role" {...form.register("role")} />
              {form.formState.errors.role && (
                <p className="text-xs text-red-400">{form.formState.errors.role.message}</p>
              )}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="app-date">Applied / Saved Date</Label>
              <Input id="app-date" type="date" {...form.register("appliedDate")} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="app-deadline">Deadline</Label>
              <Input id="app-deadline" type="date" {...form.register("deadline")} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="app-resume">Resume Version</Label>
              <Input id="app-resume" {...form.register("resumeVersion")} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="app-ats">Estimated ATS Match (0-100)</Label>
              <Input id="app-ats" type="number" min={0} max={100} {...form.register("atsScore", { valueAsNumber: true })} />
            </div>
            <div className="space-y-1.5 sm:col-span-2">
              <Label htmlFor="app-status">Column Status</Label>
              <Select id="app-status" {...form.register("status")}>
                {COLUMNS.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </Select>
            </div>
            <div className="space-y-1.5 sm:col-span-2">
              <Label htmlFor="app-next">Recommended Next Action</Label>
              <Input id="app-next" {...form.register("nextAction")} />
            </div>
            <div className="space-y-1.5 sm:col-span-2">
              <Label htmlFor="app-notes">Notes</Label>
              <Textarea id="app-notes" {...form.register("notes")} />
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Save Application</Button>
          </div>
        </form>
      </ModalDialog>
    </div>
  );
}
