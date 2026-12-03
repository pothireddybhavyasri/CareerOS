import { SKILLS_CATALOG } from "@/data/skills";
import { generateRoadmapForRole } from "@/lib/engine/roadmap-generator";
import { findRoleByIdOrTitle } from "@/lib/engine/skill-matching";
import { createClientId } from "@/lib/utils/id";
import type {
  ApplicationStatus,
  CareerAgentMessage,
  CareerNotification,
  CareerOSState,
  InterviewAttempt,
  JobApplication,
  LearningStatus,
  ResumeVersion,
  RoadmapNode,
  RoadmapNodeStatus,
  SkillLevel,
  StudentProfile,
  StudentProject,
  UserSkill,
} from "@/types/career";

export interface OnboardingProfilePayload {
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
}

function buildStatusMap(nodes: RoadmapNode[]): Record<string, RoadmapNodeStatus> {
  const statusMap: Record<string, RoadmapNodeStatus> = {};
  for (const node of nodes) {
    statusMap[node.id] = node.status;
  }
  return statusMap;
}

export function resolveUserSkill(name: string, level: SkillLevel): UserSkill | null {
  const clean = name.trim();
  if (!clean) return null;

  const catalogMatch = SKILLS_CATALOG.find(
    (c) => c.name.toLowerCase() === clean.toLowerCase()
  );
  const skillId =
    catalogMatch?.id ?? `skill-${clean.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

  return {
    skillId,
    name: catalogMatch?.name ?? clean,
    category: catalogMatch?.category ?? "Programming",
    level,
  };
}

export function applyOnboardingProfile(
  prev: CareerOSState,
  ob: OnboardingProfilePayload
): CareerOSState {
  const matchedRole = findRoleByIdOrTitle(
    ob.targetRoleTitle ?? prev.profile.targetRoleTitle
  );
  const mappedSkills: UserSkill[] = (ob.skills ?? [])
    .map((s) => resolveUserSkill(s.name, s.level))
    .filter((s): s is UserSkill => s !== null);
  const nextSkills = mappedSkills.length > 0 ? mappedSkills : prev.skills;

  return {
    ...prev,
    profile: {
      ...prev.profile,
      name: ob.name ?? prev.profile.name,
      college: ob.college ?? prev.profile.college,
      degree: ob.degree ?? prev.profile.degree,
      year: ob.year ?? prev.profile.year,
      location: ob.location ?? prev.profile.location,
      interests: ob.interests ?? prev.profile.interests,
      targetRoleId: matchedRole.id,
      targetRoleTitle: matchedRole.title,
      targetCompanies: ob.targetCompaniesList ?? prev.profile.targetCompanies,
      preferredIndustry: ob.preferredIndustry ?? prev.profile.preferredIndustry,
      preferredLocation: ob.preferredLocation ?? prev.profile.preferredLocation,
      updatedAt: new Date().toISOString(),
    },
    skills: nextSkills,
    roadmapNodes: generateRoadmapForRole(matchedRole.id, nextSkills),
  };
}

export function applyTargetRoleSwitch(
  prev: CareerOSState,
  roleIdOrTitle: string
): CareerOSState {
  const role = findRoleByIdOrTitle(roleIdOrTitle);
  const nextRoadmap = generateRoadmapForRole(
    role.id,
    prev.skills,
    buildStatusMap(prev.roadmapNodes)
  );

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
        id: createClientId("notif-role"),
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
}

export function applyProfileUpdate(
  prev: CareerOSState,
  patch: Partial<StudentProfile>
): CareerOSState {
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
      ? generateRoadmapForRole(nextRole.id, prev.skills, buildStatusMap(prev.roadmapNodes))
      : prev.roadmapNodes,
  };
}

export function applyUserSkillUpsert(
  prev: CareerOSState,
  name: string,
  level: SkillLevel
): CareerOSState {
  const resolved = resolveUserSkill(name, level);
  if (!resolved) return prev;

  const existingIndex = prev.skills.findIndex(
    (s) =>
      s.skillId === resolved.skillId ||
      s.name.toLowerCase() === resolved.name.toLowerCase()
  );
  const nextSkills = [...prev.skills];
  if (existingIndex >= 0) {
    nextSkills[existingIndex] = { ...nextSkills[existingIndex], level };
  } else {
    nextSkills.push(resolved);
  }

  return {
    ...prev,
    skills: nextSkills,
    roadmapNodes: generateRoadmapForRole(
      prev.profile.targetRoleId,
      nextSkills,
      buildStatusMap(prev.roadmapNodes)
    ),
  };
}

export function applyUserSkillRemove(
  prev: CareerOSState,
  skillId: string
): CareerOSState {
  const nextSkills = prev.skills.filter((s) => s.skillId !== skillId);
  return {
    ...prev,
    skills: nextSkills,
    roadmapNodes: generateRoadmapForRole(
      prev.profile.targetRoleId,
      nextSkills,
      buildStatusMap(prev.roadmapNodes)
    ),
  };
}

export function applyRoadmapNodeStatus(
  prev: CareerOSState,
  nodeId: string,
  status: RoadmapNodeStatus
): CareerOSState {
  return {
    ...prev,
    roadmapNodes: prev.roadmapNodes.map((n) =>
      n.id === nodeId ? { ...n, status } : n
    ),
  };
}

export function applyLearningStatusUpdate(
  prev: CareerOSState,
  resourceId: string,
  status: LearningStatus,
  minutesToAdd = 0
): CareerOSState {
  const safeMinutes = Math.max(0, minutesToAdd);
  const idx = prev.learningProgress.findIndex((l) => l.resourceId === resourceId);
  const next = [...prev.learningProgress];
  if (idx >= 0) {
    next[idx] = {
      ...next[idx],
      status,
      minutesLogged: next[idx].minutesLogged + safeMinutes,
      updatedAt: new Date().toISOString(),
    };
  } else {
    next.push({
      resourceId,
      status,
      bookmarked: false,
      minutesLogged: safeMinutes,
      updatedAt: new Date().toISOString(),
    });
  }
  return { ...prev, learningProgress: next };
}

export function applyLearningBookmarkToggle(
  prev: CareerOSState,
  resourceId: string
): CareerOSState {
  const idx = prev.learningProgress.findIndex((l) => l.resourceId === resourceId);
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
}

export function applyProjectUpsert(
  prev: CareerOSState,
  project: StudentProject
): CareerOSState {
  const idx = prev.projects.findIndex((p) => p.id === project.id);
  const nextProjects = [...prev.projects];
  if (idx >= 0) {
    nextProjects[idx] = project;
  } else {
    nextProjects.unshift(project);
  }
  return { ...prev, projects: nextProjects };
}

export function applyApplicationAdd(
  prev: CareerOSState,
  app: Omit<JobApplication, "id">
): CareerOSState {
  return {
    ...prev,
    applications: [{ ...app, id: createClientId("app") }, ...prev.applications],
  };
}

export function applyApplicationStatusUpdate(
  prev: CareerOSState,
  appId: string,
  status: ApplicationStatus
): CareerOSState {
  return {
    ...prev,
    applications: prev.applications.map((a) =>
      a.id === appId ? { ...a, status } : a
    ),
  };
}

export function applyResumeVersionAdd(
  prev: CareerOSState,
  version: Omit<ResumeVersion, "id" | "createdAt">
): CareerOSState {
  return {
    ...prev,
    resumeVersions: [
      {
        ...version,
        id: createClientId("rv"),
        createdAt: new Date().toISOString(),
      },
      ...prev.resumeVersions,
    ],
  };
}

export function applyInterviewAttemptAdd(
  prev: CareerOSState,
  attempt: Omit<InterviewAttempt, "id" | "createdAt">
): CareerOSState {
  return {
    ...prev,
    interviewAttempts: [
      {
        ...attempt,
        id: createClientId("att"),
        createdAt: new Date().toISOString(),
      },
      ...prev.interviewAttempts,
    ],
  };
}

export function applyAgentMessagesAppend(
  prev: CareerOSState,
  messages: CareerAgentMessage[]
): CareerOSState {
  if (messages.length === 0) return prev;
  return {
    ...prev,
    agentMessages: [...prev.agentMessages, ...messages],
  };
}

export function applyNotificationRead(
  prev: CareerOSState,
  notifId: string
): CareerOSState {
  return {
    ...prev,
    notifications: prev.notifications.map((n) =>
      n.id === notifId ? { ...n, read: true } : n
    ),
  };
}

export function applyNotificationPush(
  prev: CareerOSState,
  notif: Omit<CareerNotification, "id" | "createdAt" | "read">
): CareerOSState {
  return {
    ...prev,
    notifications: [
      {
        ...notif,
        id: createClientId("notif"),
        read: false,
        createdAt: new Date().toISOString(),
      },
      ...prev.notifications.slice(0, 11),
    ],
  };
}

export function applyOpportunityBookmarkToggle(
  prev: CareerOSState,
  opportunityId: string
): CareerOSState {
  const exists = prev.bookmarkedOpportunityIds.includes(opportunityId);
  return {
    ...prev,
    bookmarkedOpportunityIds: exists
      ? prev.bookmarkedOpportunityIds.filter((id) => id !== opportunityId)
      : [...prev.bookmarkedOpportunityIds, opportunityId],
  };
}
