"use client";

import * as React from "react";
import { createInitialDemoState } from "@/data/demo-state";
import { CAREER_ROLES_CATALOG } from "@/data/roles";
import {
  applyAgentMessagesAppend,
  applyApplicationAdd,
  applyApplicationStatusUpdate,
  applyInterviewAttemptAdd,
  applyLearningBookmarkToggle,
  applyLearningStatusUpdate,
  applyNotificationPush,
  applyNotificationRead,
  applyOnboardingProfile,
  applyOpportunityBookmarkToggle,
  applyProfileUpdate,
  applyProjectUpsert,
  applyResumeVersionAdd,
  applyRoadmapNodeStatus,
  applyTargetRoleSwitch,
  applyUserSkillRemove,
  applyUserSkillUpsert,
  type OnboardingProfilePayload,
} from "@/lib/engine/state-transitions";
import type {
  ApplicationStatus,
  CareerAgentMessage,
  CareerNotification,
  CareerOSState,
  InterviewAttempt,
  JobApplication,
  LearningStatus,
  ResumeVersion,
  RoadmapNodeStatus,
  SkillLevel,
  StudentProfile,
  StudentProject,
} from "@/types/career";

const STORAGE_KEY = "careeros_state_v1";

export interface CareerOSContextValue {
  state: CareerOSState;
  hydrated: boolean;
  switchTargetRole: (roleIdOrTitle: string) => void;
  updateProfile: (patch: Partial<StudentProfile>) => void;
  upsertUserSkill: (name: string, level: SkillLevel) => void;
  removeUserSkill: (skillId: string) => void;
  setRoadmapNodeStatus: (nodeId: string, status: RoadmapNodeStatus) => void;
  setLearningStatus: (
    resourceId: string,
    status: LearningStatus,
    minutesToAdd?: number
  ) => void;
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
  const [state, setState] = React.useState<CareerOSState>(() =>
    createInitialDemoState()
  );
  const [hydrated, setHydrated] = React.useState(false);

  // Hydrate from localStorage (including onboarding wizard or profile overrides)
  React.useEffect(() => {
    try {
      const savedRaw = window.localStorage.getItem(STORAGE_KEY);
      let nextState = savedRaw
        ? (JSON.parse(savedRaw) as CareerOSState)
        : createInitialDemoState();

      const onboardingRaw = window.localStorage.getItem("careeros_onboarding_profile");
      if (onboardingRaw) {
        const ob = JSON.parse(onboardingRaw) as OnboardingProfilePayload;
        nextState = applyOnboardingProfile(nextState, ob);
        window.localStorage.removeItem("careeros_onboarding_profile");
      }

      const overrideRaw = window.localStorage.getItem("careeros_profile_override");
      if (overrideRaw) {
        const ov = JSON.parse(overrideRaw) as Partial<StudentProfile>;
        nextState = applyProfileUpdate(nextState, ov);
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
      // Ignore storage quota errors
    }
  }, [state, hydrated]);

  const switchTargetRole = React.useCallback((roleIdOrTitle: string) => {
    setState((prev) => applyTargetRoleSwitch(prev, roleIdOrTitle));
  }, []);

  const updateProfile = React.useCallback((patch: Partial<StudentProfile>) => {
    setState((prev) => applyProfileUpdate(prev, patch));
  }, []);

  const upsertUserSkill = React.useCallback((name: string, level: SkillLevel) => {
    setState((prev) => applyUserSkillUpsert(prev, name, level));
  }, []);

  const removeUserSkill = React.useCallback((skillId: string) => {
    setState((prev) => applyUserSkillRemove(prev, skillId));
  }, []);

  const setRoadmapNodeStatus = React.useCallback(
    (nodeId: string, status: RoadmapNodeStatus) => {
      setState((prev) => applyRoadmapNodeStatus(prev, nodeId, status));
    },
    []
  );

  const setLearningStatus = React.useCallback(
    (resourceId: string, status: LearningStatus, minutesToAdd = 0) => {
      setState((prev) =>
        applyLearningStatusUpdate(prev, resourceId, status, minutesToAdd)
      );
    },
    []
  );

  const toggleLearningBookmark = React.useCallback((resourceId: string) => {
    setState((prev) => applyLearningBookmarkToggle(prev, resourceId));
  }, []);

  const addOrUpdateProject = React.useCallback((project: StudentProject) => {
    setState((prev) => applyProjectUpsert(prev, project));
  }, []);

  const addApplication = React.useCallback((app: Omit<JobApplication, "id">) => {
    setState((prev) => applyApplicationAdd(prev, app));
  }, []);

  const updateApplicationStatus = React.useCallback(
    (appId: string, status: ApplicationStatus) => {
      setState((prev) => applyApplicationStatusUpdate(prev, appId, status));
    },
    []
  );

  const addResumeVersion = React.useCallback(
    (version: Omit<ResumeVersion, "id" | "createdAt">) => {
      setState((prev) => applyResumeVersionAdd(prev, version));
    },
    []
  );

  const addInterviewAttempt = React.useCallback(
    (attempt: Omit<InterviewAttempt, "id" | "createdAt">) => {
      setState((prev) => applyInterviewAttemptAdd(prev, attempt));
    },
    []
  );

  const appendAgentMessages = React.useCallback((messages: CareerAgentMessage[]) => {
    setState((prev) => applyAgentMessagesAppend(prev, messages));
  }, []);

  const markNotificationRead = React.useCallback((notifId: string) => {
    setState((prev) => applyNotificationRead(prev, notifId));
  }, []);

  const pushNotification = React.useCallback(
    (notif: Omit<CareerNotification, "id" | "createdAt" | "read">) => {
      setState((prev) => applyNotificationPush(prev, notif));
    },
    []
  );

  const toggleBookmarkOpportunity = React.useCallback((opportunityId: string) => {
    setState((prev) => applyOpportunityBookmarkToggle(prev, opportunityId));
  }, []);

  const resetDemoState = React.useCallback(() => {
    const fresh = createInitialDemoState();
    setState(fresh);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
    } catch {
      // Ignore storage quota errors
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
    <CareerOSContext.Provider value={value}>{children}</CareerOSContext.Provider>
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
