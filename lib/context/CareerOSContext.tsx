"use client";

import * as React from "react";
import { DEMO_STUDENT_PROFILE, DEMO_USER_SKILLS } from "@/data/demo-profile";
import { DEMO_STUDENT_PROJECTS } from "@/data/projects";
import { CAREER_ROLES_CATALOG } from "@/data/roles";
import { SKILLS_CATALOG } from "@/data/skills";
import { generateRoadmapForRole } from "@/lib/engine/roadmap-generator";
import { findRoleByIdOrTitle } from "@/lib/engine/skill-matching";
import type {
  ApplicationStatus,
  CareerAgentMessage,
  CareerNotification,
  CareerOSState,
  InterviewAttempt,
  JobApplication,
  LearningProgressItem,
  LearningStatus,
  ResumeVersion,
  RoadmapNodeStatus,
  SkillLevel,
  StudentProfile,
  StudentProject,
  UserSkill,
} from "@/types/career";

const STORAGE_KEY = "careeros_state_v1";

function createInitialDemoState(): CareerOSState {
  const initialRoadmap = generateRoadmapForRole(
    DEMO_STUDENT_PROFILE.targetRoleId,
    DEMO_USER_SKILLS
  );

  const initialApplications: JobApplication[] = [
    {
      id: "app-1",
      company: "Atlassian",
      role: "Software Engineer Intern",
      appliedDate: "2026-11-26",
      deadline: "2026-12-20",
      resumeVersion: "SWE-v2.1",
      atsScore: 84,
      notes: "Strong Java + SQL alignment; emphasize CloudCost Guardian architecture.",
      status: "Interview",
      nextAction:
        "You have an upcoming technical screen. Practice 5 Java/DSA tree questions and review your CloudCost Guardian project.",
      opportunityId: "opp-1",
    },
    {
      id: "app-2",
      company: "Microsoft",
      role: "Software Engineer Intern — IDC",
      appliedDate: "2026-11-29",
      deadline: "2026-12-15",
      resumeVersion: "SWE-v2.1",
      atsScore: 81,
      notes: "Submitted with updated GitHub portfolio links.",
      status: "Assessment",
      nextAction: "Complete Binary Trees & Graphs timed practice before OA window.",
      opportunityId: "opp-5",
    },
    {
      id: "app-3",
      company: "Razorpay",
      role: "Full Stack Engineering Intern",
      appliedDate: "2026-12-01",
      deadline: "2026-12-28",
      resumeVersion: "FullStack-v1.4",
      atsScore: 79,
      notes: "Highlight Procurement Pilot approval state machine & REST validation.",
      status: "Applied",
      nextAction: "Add automated API test badge to Student Task Manager repo.",
      opportunityId: "opp-3",
    },
    {
      id: "app-4",
      company: "ACE Engineering College",
      role: "ACE National AI & Cloud Systems Hackathon",
      appliedDate: "2026-12-01",
      deadline: "2026-12-12",
      resumeVersion: "SWE-v2.1",
      atsScore: 88,
      notes: "Demo team registration prepared.",
      status: "Saved",
      nextAction: "Finalize team pitch and submit hackathon track registration.",
      opportunityId: "opp-10",
    },
  ];

  const initialLearning: LearningProgressItem[] = [
    {
      resourceId: "res-dsa-trees",
      status: "in_progress",
      bookmarked: true,
      minutesLogged: 35,
      updatedAt: "2026-12-01T08:00:00.000Z",
    },
    {
      resourceId: "res-react-advanced",
      status: "in_progress",
      bookmarked: true,
      minutesLogged: 40,
      updatedAt: "2026-11-30T15:00:00.000Z",
    },
    {
      resourceId: "res-git-workflows",
      status: "completed",
      bookmarked: false,
      minutesLogged: 35,
      updatedAt: "2026-11-25T10:00:00.000Z",
    },
    {
      resourceId: "res-rest-design",
      status: "completed",
      bookmarked: true,
      minutesLogged: 60,
      updatedAt: "2026-11-27T11:00:00.000Z",
    },
  ];

  const initialResumes: ResumeVersion[] = [
    {
      id: "rv-1",
      name: "SWE-v2.1 (Primary)",
      targetRole: "Software Engineer",
      headline: DEMO_STUDENT_PROFILE.headline,
      summary: DEMO_STUDENT_PROFILE.about,
      linkedinSummary:
        "B.Tech CSE undergraduate at ACE Engineering College building CloudCost Guardian, Procurement Pilot, and Student Task Manager. Focused on Java, React, Python, SQL, and scalable full-stack engineering.",
      bullets: [
        "Architected CloudCost Guardian (Python, React, SQL) to detect idle cloud compute and cut simulated staging waste by 28%.",
        "Built Procurement Pilot (Java, SQL, React) with transactional approval state checks and vendor comparison matrices.",
        "Developed Student Task Manager (React, Node.js, MongoDB) featuring priority queues and deadline tracking.",
      ],
      identityScore: 81,
      createdAt: "2026-11-29T10:00:00.000Z",
    },
  ];

  const initialAttempts: InterviewAttempt[] = [
    {
      id: "att-1",
      questionId: "iq-6",
      questionText:
        "Walk me through the architecture of CloudCost Guardian. How did you normalize cloud spend data and keep queries fast?",
      company: "General",
      roleTitle: "Software Engineer",
      kind: "Project Deep-Dive",
      difficulty: "Intermediate",
      userAnswer:
        "CloudCost Guardian ingests simulated cloud billing telemetry into normalized SQL tables indexed by service and date, then runs Python anomaly rules to flag idle instances and budget spikes.",
      evaluation: {
        score: 78,
        correctness: 82,
        clarity: 80,
        structure: 76,
        technicalDepth: 75,
        communication: 79,
        strengths: [
          "Clear end-to-end data flow from ingestion to anomaly detection",
          "Mentioned SQL indexing by service and timestamp",
        ],
        weaknesses: [
          "Could quantify query latency or explain caching/materialized views at scale",
        ],
        betterAnswer:
          "Start with the 3-layer architecture (ingestion, normalized SQL billing schema with composite (service_id, usage_date) indexes, and Python anomaly rules), then note how pre-aggregated daily rollups keep dashboard reads fast.",
        followUpTip: "Always mention one concrete bottleneck and how you would benchmark it.",
        source: "deterministic",
      },
      createdAt: "2026-11-30T12:00:00.000Z",
    },
  ];

  const initialAgentMessages: CareerAgentMessage[] = [
    {
      id: "msg-welcome",
      role: "assistant",
      content:
        "I am connected to your live CareerOS profile (Bhavya Sri • Target: Software Engineer). Ask me what to study today, how to close skill gaps, which project to upgrade, or how to prepare for your Atlassian interview.",
      contextUsed: [
        "Profile: Bhavya Sri (3rd Year CSE)",
        "Target Role: Software Engineer",
        "Skills: 9 tracked",
        "Projects: 3 active",
        "Applications: 4 tracked",
      ],
      source: "deterministic",
      createdAt: "2026-12-02T09:00:00.000Z",
    },
  ];

  const initialNotifications: CareerNotification[] = [
    {
      id: "notif-1",
      title: "Atlassian interview prep priority",
      description:
        "Practice 5 Java & Binary Tree questions and review your CloudCost Guardian SQL schema.",
      priority: "high",
      category: "interview",
      actionLabel: "Practice Now",
      actionRoute: "/interview",
      read: false,
      createdAt: "2026-12-02T08:30:00.000Z",
    },
    {
      id: "notif-2",
      title: "3 high-match opportunities found",
      description:
        "Atlassian SWE Intern, Microsoft IDC Intern, and ACE Hackathon match your current profile.",
      priority: "medium",
      category: "opportunity",
      actionLabel: "View Matches",
      actionRoute: "/opportunities",
      read: false,
      createdAt: "2026-12-02T08:00:00.000Z",
    },
    {
      id: "notif-3",
      title: "Application deadline approaching",
      description:
        "ACE National AI & Cloud Systems Hackathon closes Dec 12, 2026.",
      priority: "medium",
      category: "deadline",
      actionLabel: "Open Tracker",
      actionRoute: "/applications",
      read: false,
      createdAt: "2026-12-01T18:00:00.000Z",
    },
  ];

  return {
    profile: DEMO_STUDENT_PROFILE,
    skills: DEMO_USER_SKILLS,
    roadmapNodes: initialRoadmap,
    learningProgress: initialLearning,
    projects: DEMO_STUDENT_PROJECTS,
    applications: initialApplications,
    resumeVersions: initialResumes,
    interviewAttempts: initialAttempts,
    agentMessages: initialAgentMessages,
    notifications: initialNotifications,
    bookmarkedOpportunityIds: ["opp-1", "opp-5", "opp-10"],
    lastReadinessTrend: [
      { label: "Wk 1 (Demo)", score: 49, isDemo: true },
      { label: "Wk 2 (Demo)", score: 54, isDemo: true },
      { label: "Wk 3 (Demo)", score: 59, isDemo: true },
      { label: "Wk 4 (Demo)", score: 63, isDemo: true },
      { label: "Current", score: 68, isDemo: true },
    ],
  };
}

export interface CareerOSContextValue {
  state: CareerOSState;
  hydrated: boolean;
  switchTargetRole: (roleIdOrTitle: string) => void;
  updateProfile: (patch: Partial<StudentProfile>) => void;
  upsertUserSkill: (name: string, level: SkillLevel) => void;
  removeUserSkill: (skillId: string) => void;
  setRoadmapNodeStatus: (nodeId: string, status: RoadmapNodeStatus) => void;
  setLearningStatus: (resourceId: string, status: LearningStatus, minutesToAdd?: number) => void;
  toggleLearningBookmark: (resourceId: string) => void;
  addOrUpdateProject: (project: StudentProject) => void;
  addApplication: (app: Omit<JobApplication, "id">) => void;
  updateApplicationStatus: (appId: string, status: ApplicationStatus) => void;
  addResumeVersion: (version: Omit<ResumeVersion, "id" | "createdAt">) => void;
  addInterviewAttempt: (attempt: Omit<InterviewAttempt, "id" | "createdAt">) => void;
  appendAgentMessages: (messages: CareerAgentMessage[]) => void;
  markNotificationRead: (notifId: string) => void;
  pushNotification: (notif: Omit<CareerNotification, "id" | "createdAt" | "read">) => void;
  toggleBookmarkOpportunity: (opportunityId: string) => void;
  resetDemoState: () => void;
}

const CareerOSContext = React.createContext<CareerOSContextValue | null>(null);

export function CareerOSProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = React.useState<CareerOSState>(() => createInitialDemoState());
  const [hydrated, setHydrated] = React.useState(false);

  // Hydrate from localStorage (including onboarding wizard or profile overrides)
  React.useEffect(() => {
    try {
      const savedRaw = window.localStorage.getItem(STORAGE_KEY);
      let nextState = savedRaw ? (JSON.parse(savedRaw) as CareerOSState) : createInitialDemoState();

      const onboardingRaw = window.localStorage.getItem("careeros_onboarding_profile");
      if (onboardingRaw) {
        const ob = JSON.parse(onboardingRaw) as {
          name?: string;
          college?: string;
          degree?: string;
          year?: string;
          location?: string;
          interests?: string[];
          skills?: Array<{ name: string; level: SkillLevel }>;
          targetRoleTitle?: string;
          targetCompaniesList?: string[];
          preferredIndustry?: string;
          preferredLocation?: string;
        };
        const matchedRole = findRoleByIdOrTitle(ob.targetRoleTitle ?? nextState.profile.targetRoleTitle);
        const mappedSkills: UserSkill[] = (ob.skills ?? []).map((s) => {
          const cat = SKILLS_CATALOG.find(
            (c) => c.name.toLowerCase() === s.name.toLowerCase()
          );
          return {
            skillId: cat?.id ?? `skill-${s.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
            name: cat?.name ?? s.name,
            category: cat?.category ?? "Programming",
            level: s.level,
          };
        });
        nextState = {
          ...nextState,
          profile: {
            ...nextState.profile,
            name: ob.name ?? nextState.profile.name,
            college: ob.college ?? nextState.profile.college,
            degree: ob.degree ?? nextState.profile.degree,
            year: ob.year ?? nextState.profile.year,
            location: ob.location ?? nextState.profile.location,
            interests: ob.interests ?? nextState.profile.interests,
            targetRoleId: matchedRole.id,
            targetRoleTitle: matchedRole.title,
            targetCompanies: ob.targetCompaniesList ?? nextState.profile.targetCompanies,
            preferredIndustry: ob.preferredIndustry ?? nextState.profile.preferredIndustry,
            preferredLocation: ob.preferredLocation ?? nextState.profile.preferredLocation,
            updatedAt: new Date().toISOString(),
          },
          skills: mappedSkills.length > 0 ? mappedSkills : nextState.skills,
          roadmapNodes: generateRoadmapForRole(
            matchedRole.id,
            mappedSkills.length > 0 ? mappedSkills : nextState.skills
          ),
        };
        window.localStorage.removeItem("careeros_onboarding_profile");
      }

      const overrideRaw = window.localStorage.getItem("careeros_profile_override");
      if (overrideRaw) {
        const ov = JSON.parse(overrideRaw) as Partial<StudentProfile>;
        const matchedRole = findRoleByIdOrTitle(ov.targetRoleTitle ?? nextState.profile.targetRoleTitle);
        nextState = {
          ...nextState,
          profile: {
            ...nextState.profile,
            ...ov,
            targetRoleId: matchedRole.id,
            targetRoleTitle: matchedRole.title,
            updatedAt: new Date().toISOString(),
          },
          roadmapNodes: generateRoadmapForRole(matchedRole.id, nextState.skills),
        };
        window.localStorage.removeItem("careeros_profile_override");
      }

      queueMicrotask(() => {
        setState(nextState);
        setHydrated(true);
      });
    } catch {
      queueMicrotask(() => {
        setHydrated(true);
      });
    }
  }, []);

  React.useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors
    }
  }, [state, hydrated]);

  const switchTargetRole = React.useCallback((roleIdOrTitle: string) => {
    const role = findRoleByIdOrTitle(roleIdOrTitle);
    setState((prev) => {
      const statusMap: Record<string, RoadmapNodeStatus> = {};
      for (const n of prev.roadmapNodes) {
        statusMap[n.id] = n.status;
      }
      const nextRoadmap = generateRoadmapForRole(role.id, prev.skills, statusMap);
      return {
        ...prev,
        profile: {
          ...prev.profile,
          targetRoleId: role.id,
          targetRoleTitle: role.title,
          updatedAt: new Date().toISOString(),
        },
        roadmapNodes: nextRoadmap,
        notifications: [
          {
            id: `notif-role-${Date.now()}`,
            title: `Target role switched to ${role.title}`,
            description:
              "Roadmap, skill gaps, learning recommendations, opportunity scores, and AI Career Agent context updated.",
            priority: "medium",
            category: "roadmap",
            actionLabel: "View Roadmap",
            actionRoute: "/roadmap",
            read: false,
            createdAt: new Date().toISOString(),
          },
          ...prev.notifications.slice(0, 7),
        ],
      };
    });
  }, []);

  const updateProfile = React.useCallback((patch: Partial<StudentProfile>) => {
    setState((prev) => {
      const nextRole = patch.targetRoleTitle
        ? findRoleByIdOrTitle(patch.targetRoleTitle)
        : findRoleByIdOrTitle(prev.profile.targetRoleId);
      const roleChanged = nextRole.id !== prev.profile.targetRoleId;
      return {
        ...prev,
        profile: {
          ...prev.profile,
          ...patch,
          targetRoleId: nextRole.id,
          targetRoleTitle: nextRole.title,
          updatedAt: new Date().toISOString(),
        },
        roadmapNodes: roleChanged
          ? generateRoadmapForRole(nextRole.id, prev.skills)
          : prev.roadmapNodes,
      };
    });
  }, []);

  const upsertUserSkill = React.useCallback((name: string, level: SkillLevel) => {
    const clean = name.trim();
    if (!clean) return;
    setState((prev) => {
      const catalogMatch = SKILLS_CATALOG.find(
        (c) => c.name.toLowerCase() === clean.toLowerCase()
      );
      const skillId =
        catalogMatch?.id ?? `skill-${clean.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
      const existingIndex = prev.skills.findIndex(
        (s) => s.skillId === skillId || s.name.toLowerCase() === clean.toLowerCase()
      );
      const nextSkills = [...prev.skills];
      if (existingIndex >= 0) {
        nextSkills[existingIndex] = { ...nextSkills[existingIndex], level };
      } else {
        nextSkills.push({
          skillId,
          name: catalogMatch?.name ?? clean,
          category: catalogMatch?.category ?? "Programming",
          level,
        });
      }
      const statusMap: Record<string, RoadmapNodeStatus> = {};
      for (const n of prev.roadmapNodes) statusMap[n.id] = n.status;
      return {
        ...prev,
        skills: nextSkills,
        roadmapNodes: generateRoadmapForRole(prev.profile.targetRoleId, nextSkills, statusMap),
      };
    });
  }, []);

  const removeUserSkill = React.useCallback((skillId: string) => {
    setState((prev) => {
      const nextSkills = prev.skills.filter((s) => s.skillId !== skillId);
      return {
        ...prev,
        skills: nextSkills,
        roadmapNodes: generateRoadmapForRole(prev.profile.targetRoleId, nextSkills),
      };
    });
  }, []);

  const setRoadmapNodeStatus = React.useCallback(
    (nodeId: string, status: RoadmapNodeStatus) => {
      setState((prev) => ({
        ...prev,
        roadmapNodes: prev.roadmapNodes.map((n) =>
          n.id === nodeId ? { ...n, status } : n
        ),
      }));
    },
    []
  );

  const setLearningStatus = React.useCallback(
    (resourceId: string, status: LearningStatus, minutesToAdd = 0) => {
      setState((prev) => {
        const idx = prev.learningProgress.findIndex(
          (l) => l.resourceId === resourceId
        );
        const next = [...prev.learningProgress];
        if (idx >= 0) {
          next[idx] = {
            ...next[idx],
            status,
            minutesLogged: next[idx].minutesLogged + minutesToAdd,
            updatedAt: new Date().toISOString(),
          };
        } else {
          next.push({
            resourceId,
            status,
            bookmarked: false,
            minutesLogged: minutesToAdd,
            updatedAt: new Date().toISOString(),
          });
        }
        return { ...prev, learningProgress: next };
      });
    },
    []
  );

  const toggleLearningBookmark = React.useCallback((resourceId: string) => {
    setState((prev) => {
      const idx = prev.learningProgress.findIndex(
        (l) => l.resourceId === resourceId
      );
      const next = [...prev.learningProgress];
      if (idx >= 0) {
        next[idx] = { ...next[idx], bookmarked: !next[idx].bookmarked };
      } else {
        next.push({
          resourceId,
          status: "not_started",
          bookmarked: true,
          minutesLogged: 0,
          updatedAt: new Date().toISOString(),
        });
      }
      return { ...prev, learningProgress: next };
    });
  }, []);

  const addOrUpdateProject = React.useCallback((project: StudentProject) => {
    setState((prev) => {
      const idx = prev.projects.findIndex((p) => p.id === project.id);
      const nextProjects = [...prev.projects];
      if (idx >= 0) {
        nextProjects[idx] = project;
      } else {
        nextProjects.unshift(project);
      }
      return { ...prev, projects: nextProjects };
    });
  }, []);

  const addApplication = React.useCallback((app: Omit<JobApplication, "id">) => {
    setState((prev) => ({
      ...prev,
      applications: [
        { ...app, id: `app-${Date.now()}` },
        ...prev.applications,
      ],
    }));
  }, []);

  const updateApplicationStatus = React.useCallback(
    (appId: string, status: ApplicationStatus) => {
      setState((prev) => ({
        ...prev,
        applications: prev.applications.map((a) =>
          a.id === appId ? { ...a, status } : a
        ),
      }));
    },
    []
  );

  const addResumeVersion = React.useCallback(
    (version: Omit<ResumeVersion, "id" | "createdAt">) => {
      setState((prev) => ({
        ...prev,
        resumeVersions: [
          {
            ...version,
            id: `rv-${Date.now()}`,
            createdAt: new Date().toISOString(),
          },
          ...prev.resumeVersions,
        ],
      }));
    },
    []
  );

  const addInterviewAttempt = React.useCallback(
    (attempt: Omit<InterviewAttempt, "id" | "createdAt">) => {
      setState((prev) => ({
        ...prev,
        interviewAttempts: [
          {
            ...attempt,
            id: `att-${Date.now()}`,
            createdAt: new Date().toISOString(),
          },
          ...prev.interviewAttempts,
        ],
      }));
    },
    []
  );

  const appendAgentMessages = React.useCallback((messages: CareerAgentMessage[]) => {
    setState((prev) => ({
      ...prev,
      agentMessages: [...prev.agentMessages, ...messages],
    }));
  }, []);

  const markNotificationRead = React.useCallback((notifId: string) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) =>
        n.id === notifId ? { ...n, read: true } : n
      ),
    }));
  }, []);

  const pushNotification = React.useCallback(
    (notif: Omit<CareerNotification, "id" | "createdAt" | "read">) => {
      setState((prev) => ({
        ...prev,
        notifications: [
          {
            ...notif,
            id: `notif-${Date.now()}`,
            read: false,
            createdAt: new Date().toISOString(),
          },
          ...prev.notifications.slice(0, 11),
        ],
      }));
    },
    []
  );

  const toggleBookmarkOpportunity = React.useCallback((opportunityId: string) => {
    setState((prev) => {
      const exists = prev.bookmarkedOpportunityIds.includes(opportunityId);
      return {
        ...prev,
        bookmarkedOpportunityIds: exists
          ? prev.bookmarkedOpportunityIds.filter((id) => id !== opportunityId)
          : [...prev.bookmarkedOpportunityIds, opportunityId],
      };
    });
  }, []);

  const resetDemoState = React.useCallback(() => {
    const fresh = createInitialDemoState();
    setState(fresh);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
    } catch {
      // Ignore
    }
  }, []);

  const value = React.useMemo<CareerOSContextValue>(
    () => ({
      state,
      hydrated,
      switchTargetRole,
      updateProfile,
      upsertUserSkill,
      removeUserSkill,
      setRoadmapNodeStatus,
      setLearningStatus,
      toggleLearningBookmark,
      addOrUpdateProject,
      addApplication,
      updateApplicationStatus,
      addResumeVersion,
      addInterviewAttempt,
      appendAgentMessages,
      markNotificationRead,
      pushNotification,
      toggleBookmarkOpportunity,
      resetDemoState,
    }),
    [
      state,
      hydrated,
      switchTargetRole,
      updateProfile,
      upsertUserSkill,
      removeUserSkill,
      setRoadmapNodeStatus,
      setLearningStatus,
      toggleLearningBookmark,
      addOrUpdateProject,
      addApplication,
      updateApplicationStatus,
      addResumeVersion,
      addInterviewAttempt,
      appendAgentMessages,
      markNotificationRead,
      pushNotification,
      toggleBookmarkOpportunity,
      resetDemoState,
    ]
  );

  return (
    <CareerOSContext.Provider value={value}>
      {children}
    </CareerOSContext.Provider>
  );
}

export function useCareerOS() {
  const ctx = React.useContext(CareerOSContext);
  if (!ctx) {
    throw new Error("useCareerOS must be used within CareerOSProvider");
  }
  return ctx;
}

export const AVAILABLE_TARGET_ROLES = CAREER_ROLES_CATALOG.map((r) => ({
  id: r.id,
  title: r.title,
}));
