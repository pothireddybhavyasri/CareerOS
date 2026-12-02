"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  ExternalLink,
  FolderGit2,
  GitBranch,
  Layers,
  Plus,
  Rocket,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ModalDialog } from "@/components/ui/dialog";
import { Input, Label, Select, Textarea } from "@/components/ui/input";
import { ModuleEmptyState } from "@/components/ui/state-views";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PROJECT_BLUEPRINTS_CATALOG } from "@/data/projects";
import { useCareerOS } from "@/lib/context/CareerOSContext";
import { cn } from "@/lib/utils/cn";
import type { StudentProject } from "@/types/career";

const optionalUrlSchema = z
  .string()
  .trim()
  .refine(
    (v) => v === "" || /^https?:\/\/.+/.test(v),
    "Enter a valid http(s) URL or leave empty"
  );

const projectFormSchema = z.object({
  name: z.string().trim().min(2, "Project name is required").max(80),
  description: z.string().trim().min(10, "Describe what the project does").max(600),
  technologiesText: z.string().trim().min(2, "List at least one technology"),
  githubUrl: optionalUrlSchema,
  liveUrl: optionalUrlSchema,
  role: z.string().trim().min(2, "Specify your role").max(80),
  featuresText: z.string().trim().min(5, "List key features (comma or newline separated)"),
  challenges: z.string().trim().min(5, "Describe an engineering challenge").max(500),
  outcomes: z.string().trim().min(5, "Describe outcomes or impact").max(500),
  status: z.enum(["In Progress", "Completed", "Polishing"]),
});

type ProjectFormValues = z.infer<typeof projectFormSchema>;

export function BuildShowcaseWorkspace({
  analysisPanelSlot,
}: {
  analysisPanelSlot?: (project: StudentProject) => React.ReactNode;
}) {
  const { state, addOrUpdateProject, pushNotification } = useCareerOS();
  const [selectedId, setSelectedId] = React.useState<string>(
    state.projects[0]?.id ?? ""
  );
  const [modalOpen, setModalOpen] = React.useState(false);
  const [activeTab, setActiveTab] = React.useState<"portfolio" | "blueprints">("portfolio");

  React.useEffect(() => {
    if (
      state.projects.length > 0 &&
      !state.projects.some((p) => p.id === selectedId)
    ) {
      setSelectedId(state.projects[0].id);
    }
  }, [state.projects, selectedId]);

  const selectedProject =
    state.projects.find((p) => p.id === selectedId) ?? state.projects[0];

  const form = useForm<ProjectFormValues>({
    resolver: zodResolver(projectFormSchema),
    defaultValues: {
      name: "",
      description: "",
      technologiesText: "React, TypeScript, PostgreSQL",
      githubUrl: "",
      liveUrl: "",
      role: "Lead Developer",
      featuresText: "",
      challenges: "",
      outcomes: "",
      status: "In Progress",
    },
  });

  const handleCreateProject = (values: ProjectFormValues) => {
    const newProj: StudentProject = {
      id: `proj-${Date.now()}`,
      name: values.name,
      description: values.description,
      technologies: values.technologiesText
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      githubUrl: values.githubUrl,
      liveUrl: values.liveUrl,
      role: values.role,
      features: values.featuresText
        .split(/\n|,/)
        .map((f) => f.trim())
        .filter(Boolean),
      challenges: values.challenges,
      outcomes: values.outcomes,
      status: values.status,
      updatedAt: new Date().toISOString(),
    };
    addOrUpdateProject(newProj);
    setSelectedId(newProj.id);
    setModalOpen(false);
    form.reset();
    pushNotification({
      title: `Project added: ${newProj.name}`,
      description: "Run AI Project Analysis to generate resume bullets and technical upgrades.",
      priority: "low",
      category: "agent",
      actionLabel: "Analyze Project",
      actionRoute: "/build",
    });
  };

  const handleAdoptBlueprint = (bpId: string) => {
    const bp = PROJECT_BLUEPRINTS_CATALOG.find((b) => b.id === bpId);
    if (!bp) return;
    const adopted: StudentProject = {
      id: `proj-${Date.now()}`,
      name: bp.title,
      description: bp.summary,
      technologies: bp.skillsPracticed,
      githubUrl: "",
      liveUrl: "",
      role: "Solo Architect & Builder",
      features: bp.keyFeatures,
      challenges: "Designing modular architecture and automated tests for core workflows.",
      outcomes: `Started to close skill gaps for ${state.profile.targetRoleTitle}.`,
      status: "In Progress",
      updatedAt: new Date().toISOString(),
    };
    addOrUpdateProject(adopted);
    setSelectedId(adopted.id);
    setActiveTab("portfolio");
  };

  const sortedBlueprints = React.useMemo(() => {
    const roleTitle = state.profile.targetRoleTitle.toLowerCase();
    return [...PROJECT_BLUEPRINTS_CATALOG].sort((a, b) => {
      const aMatch = a.targetRoleTags.some((t) =>
        t.toLowerCase().includes(roleTitle) || roleTitle.includes(t.toLowerCase())
      )
        ? 1
        : 0;
      const bMatch = b.targetRoleTags.some((t) =>
        t.toLowerCase().includes(roleTitle) || roleTitle.includes(t.toLowerCase())
      )
        ? 1
        : 0;
      return bMatch - aMatch;
    });
  }, [state.profile.targetRoleTitle]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Badge variant="violet">04 • Build &amp; Showcase</Badge>
          <h1 className="mt-2 text-2xl sm:text-3xl font-bold text-white">
            Project Intelligence &amp; Showcase
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            What can I create? Turn engineering builds into verified resume bullets, READMEs, and interview proof.
          </p>
        </div>
        <Button onClick={() => setModalOpen(true)}>
          <Plus className="h-4 w-4" />
          Add Project
        </Button>
      </div>

      <Tabs
        value={activeTab}
        onValueChange={(v) => setActiveTab(v as "portfolio" | "blueprints")}
      >
        <TabsList>
          <TabsTrigger value="portfolio">
            My Projects ({state.projects.length})
          </TabsTrigger>
          <TabsTrigger value="blueprints">
            Recommended Blueprints ({PROJECT_BLUEPRINTS_CATALOG.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="portfolio" className="space-y-6">
          {state.projects.length === 0 ? (
            <ModuleEmptyState
              title="No projects added yet"
              description="Add an existing build or adopt a role-aligned blueprint to unlock AI project intelligence."
              actionLabel="Add First Project"
              onAction={() => setModalOpen(true)}
              icon={<FolderGit2 className="h-5 w-5" />}
            />
          ) : (
            <div className="grid gap-6 lg:grid-cols-12 items-start">
              {/* Project Selector List */}
              <div className="lg:col-span-4 space-y-3">
                {state.projects.map((proj) => {
                  const active = selectedProject?.id === proj.id;
                  return (
                    <button
                      key={proj.id}
                      type="button"
                      onClick={() => setSelectedId(proj.id)}
                      className={cn(
                        "w-full rounded-2xl border p-4 text-left transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400",
                        active
                          ? "border-indigo-400 bg-indigo-500/15"
                          : "border-slate-800 bg-[#0b1020] hover:border-slate-700"
                      )}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-white truncate">
                          {proj.name}
                        </span>
                        <Badge
                          variant={
                            proj.status === "Completed"
                              ? "success"
                              : proj.status === "Polishing"
                              ? "cyan"
                              : "warning"
                          }
                          className="text-[10px]"
                        >
                          {proj.status}
                        </Badge>
                      </div>
                      <p className="mt-1.5 text-xs text-slate-400 line-clamp-2">
                        {proj.description}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-1">
                        {proj.technologies.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-slate-800 bg-[#070b18] px-2 py-0.5 text-[10px] text-slate-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Project Details + AI Intelligence */}
              {selectedProject && (
                <div className="lg:col-span-8 space-y-5">
                  <Card>
                    <CardHeader>
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <div className="flex items-center gap-2">
                            <Badge>{selectedProject.role}</Badge>
                            <Badge variant="neutral">{selectedProject.status}</Badge>
                          </div>
                          <CardTitle className="mt-2 text-xl">
                            {selectedProject.name}
                          </CardTitle>
                        </div>
                        <div className="flex gap-2">
                          {selectedProject.githubUrl && (
                            <a
                              href={selectedProject.githubUrl}
                              target="_blank"
                              rel="noreferrer"
                            >
                              <Button variant="outline" size="sm">
                                <GitBranch className="h-3.5 w-3.5" />
                                GitHub
                              </Button>
                            </a>
                          )}
                          {selectedProject.liveUrl && (
                            <a
                              href={selectedProject.liveUrl}
                              target="_blank"
                              rel="noreferrer"
                            >
                              <Button variant="secondary" size="sm">
                                <ExternalLink className="h-3.5 w-3.5" />
                                Live Demo
                              </Button>
                            </a>
                          )}
                        </div>
                      </div>
                      <CardDescription className="pt-2">
                        {selectedProject.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4 text-xs">
                      <div className="flex flex-wrap gap-1.5">
                        {selectedProject.technologies.map((tech) => (
                          <Badge key={tech} variant="cyan">
                            {tech}
                          </Badge>
                        ))}
                      </div>

                      <div className="grid gap-3 sm:grid-cols-2">
                        <div className="rounded-xl border border-slate-800 bg-[#070b18] p-3.5 space-y-1.5">
                          <p className="font-semibold text-white">Key Features</p>
                          <ul className="space-y-1 text-slate-300">
                            {selectedProject.features.map((f) => (
                              <li key={f}>• {f}</li>
                            ))}
                          </ul>
                        </div>
                        <div className="rounded-xl border border-slate-800 bg-[#070b18] p-3.5 space-y-2">
                          <div>
                            <p className="font-semibold text-white">Engineering Challenge</p>
                            <p className="text-slate-300 mt-0.5">{selectedProject.challenges}</p>
                          </div>
                          <div>
                            <p className="font-semibold text-emerald-300">Outcomes</p>
                            <p className="text-slate-300 mt-0.5">{selectedProject.outcomes}</p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* AI Project Intelligence Slot */}
                  {analysisPanelSlot && analysisPanelSlot(selectedProject)}
                </div>
              )}
            </div>
          )}
        </TabsContent>

        <TabsContent value="blueprints">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {sortedBlueprints.map((bp) => {
              const roleMatch = bp.targetRoleTags.some((t) =>
                t.toLowerCase().includes(state.profile.targetRoleTitle.toLowerCase()) ||
                state.profile.targetRoleTitle.toLowerCase().includes(t.toLowerCase())
              );
              return (
                <Card
                  key={bp.id}
                  className={cn(
                    "flex flex-col justify-between",
                    roleMatch && "border-indigo-500/40"
                  )}
                >
                  <CardContent className="p-5 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <Badge variant={roleMatch ? "cyan" : "neutral"}>
                        {roleMatch ? `Matches ${state.profile.targetRoleTitle}` : bp.targetRoleTags[0]}
                      </Badge>
                      <Badge variant="violet">{bp.difficulty}</Badge>
                    </div>
                    <h3 className="text-base font-semibold text-white">{bp.title}</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">{bp.summary}</p>
                    <div className="flex flex-wrap gap-1">
                      {bp.skillsPracticed.map((s) => (
                        <span
                          key={s}
                          className="rounded-md border border-slate-800 bg-[#070b18] px-2 py-0.5 text-[10px] text-slate-300"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                    <Button
                      size="sm"
                      className="w-full mt-2"
                      onClick={() => handleAdoptBlueprint(bp.id)}
                    >
                      <Rocket className="h-3.5 w-3.5" />
                      Start This Project
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>
      </Tabs>

      {/* Add Project Modal */}
      <ModalDialog
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Add Engineering Project"
        description="Document your project so CareerOS can score its depth, generate upgrades, and sync it with your resume."
      >
        <form onSubmit={form.handleSubmit(handleCreateProject)} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="proj-name">Project Name</Label>
              <Input id="proj-name" {...form.register("name")} placeholder="e.g. API Rate Limiter" />
              {form.formState.errors.name && (
                <p className="text-xs text-rose-400">{form.formState.errors.name.message}</p>
              )}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="proj-role">Your Role</Label>
              <Input id="proj-role" {...form.register("role")} />
            </div>
            <div className="space-y-1.5 sm:col-span-2">
              <Label htmlFor="proj-desc">Description</Label>
              <Textarea id="proj-desc" {...form.register("description")} />
              {form.formState.errors.description && (
                <p className="text-xs text-rose-400">{form.formState.errors.description.message}</p>
              )}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="proj-tech">Technologies (comma separated)</Label>
              <Input id="proj-tech" {...form.register("technologiesText")} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="proj-status">Status</Label>
              <Select id="proj-status" {...form.register("status")}>
                <option value="In Progress">In Progress</option>
                <option value="Polishing">Polishing</option>
                <option value="Completed">Completed</option>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="proj-git">GitHub URL (optional)</Label>
              <Input id="proj-git" {...form.register("githubUrl")} placeholder="https://github.com/..." />
              {form.formState.errors.githubUrl && (
                <p className="text-xs text-rose-400">{form.formState.errors.githubUrl.message}</p>
              )}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="proj-live">Live URL (optional)</Label>
              <Input id="proj-live" {...form.register("liveUrl")} placeholder="https://..." />
              {form.formState.errors.liveUrl && (
                <p className="text-xs text-rose-400">{form.formState.errors.liveUrl.message}</p>
              )}
            </div>
            <div className="space-y-1.5 sm:col-span-2">
              <Label htmlFor="proj-features">Key Features (comma or newline separated)</Label>
              <Textarea id="proj-features" {...form.register("featuresText")} />
              {form.formState.errors.featuresText && (
                <p className="text-xs text-rose-400">{form.formState.errors.featuresText.message}</p>
              )}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="proj-challenges">Technical Challenges</Label>
              <Textarea id="proj-challenges" {...form.register("challenges")} />
              {form.formState.errors.challenges && (
                <p className="text-xs text-rose-400">{form.formState.errors.challenges.message}</p>
              )}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="proj-outcomes">Outcomes &amp; Impact</Label>
              <Textarea id="proj-outcomes" {...form.register("outcomes")} />
              {form.formState.errors.outcomes && (
                <p className="text-xs text-rose-400">{form.formState.errors.outcomes.message}</p>
              )}
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">
              <Layers className="h-4 w-4" />
              Save Project
            </Button>
          </div>
        </form>
      </ModalDialog>
    </div>
  );
}
