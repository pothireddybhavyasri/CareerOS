import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { createInitialDemoState } from "@/data/demo-state";
import { computeOnboardingPreview } from "@/lib/engine/onboarding-preview";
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
  resolveUserSkill,
} from "@/lib/engine/state-transitions";
import type { StudentProject } from "@/types/career";

describe("CareerOS Pure State Transitions", () => {
  it("switches target role, regenerates roadmap, and notifies user", () => {
    const initial = createInitialDemoState();
    const initialNotifs = initial.notifications.length;

    const switched = applyTargetRoleSwitch(initial, "AI Engineer");
    assert.equal(switched.profile.targetRoleTitle, "AI Engineer");
    assert.equal(switched.profile.targetRoleId, "role-ai");
    assert.notEqual(
      switched.roadmapNodes[0]?.id,
      initial.roadmapNodes[0]?.id
    );
    assert.equal(switched.notifications[0]?.title, "Target role switched to AI Engineer");
    assert.ok(switched.notifications.length <= Math.min(8, initialNotifs + 1));
  });

  it("updates profile fields and preserves roadmap unless target role changes", () => {
    const initial = createInitialDemoState();
    const sameRole = applyProfileUpdate(initial, { location: "Bengaluru, India" });
    assert.equal(sameRole.profile.location, "Bengaluru, India");
    assert.equal(sameRole.roadmapNodes, initial.roadmapNodes);

    const newRole = applyProfileUpdate(initial, {
      targetRoleTitle: "Data Analyst",
    });
    assert.equal(newRole.profile.targetRoleTitle, "Data Analyst");
    assert.equal(newRole.profile.targetRoleId, "role-data-analyst");
    assert.notEqual(newRole.roadmapNodes[0]?.id, initial.roadmapNodes[0]?.id);
  });

  it("upserts, updates case-insensitively, ignores blank skills, and removes skills", () => {
    const initial = createInitialDemoState();
    assert.equal(resolveUserSkill("   ", "Beginner"), null);

    // Blank skill is a strict no-op
    const unchanged = applyUserSkillUpsert(initial, "   ", "Intermediate");
    assert.equal(unchanged, initial);

    // Existing skill updated in-place without duplication
    const javaUpdated = applyUserSkillUpsert(initial, "java", "Advanced");
    assert.equal(javaUpdated.skills.length, initial.skills.length);
    const javaItem = javaUpdated.skills.find((s) => s.name === "Java");
    assert.equal(javaItem?.level, "Advanced");

    // Brand new custom skill added cleanly
    const customAdded = applyUserSkillUpsert(javaUpdated, "Rust", "Beginner");
    assert.equal(customAdded.skills.length, initial.skills.length + 1);
    const rustItem = customAdded.skills.find((s) => s.name === "Rust");
    assert.ok(rustItem);
    assert.equal(rustItem.skillId, "skill-rust");

    // Remove skill deletes it cleanly
    const removed = applyUserSkillRemove(customAdded, "skill-rust");
    assert.equal(removed.skills.length, initial.skills.length);
    assert.equal(
      removed.skills.some((s) => s.skillId === "skill-rust"),
      false
    );
  });

  it("updates roadmap nodes, learning progress, bookmarks, and clamps negative study minutes", () => {
    const initial = createInitialDemoState();
    const firstNode = initial.roadmapNodes[0];

    const completed = applyRoadmapNodeStatus(initial, firstNode.id, "completed");
    assert.equal(completed.roadmapNodes[0]?.status, "completed");

    // New resource created + negative minutes clamped to 0
    const learnNew = applyLearningStatusUpdate(completed, "res-custom-1", "in_progress", -25);
    const customItem = learnNew.learningProgress.find((l) => l.resourceId === "res-custom-1");
    assert.ok(customItem);
    assert.equal(customItem.minutesLogged, 0);

    // Existing resource accumulates positive minutes
    const learnAcc = applyLearningStatusUpdate(learnNew, "res-custom-1", "completed", 45);
    const updatedItem = learnAcc.learningProgress.find((l) => l.resourceId === "res-custom-1");
    assert.equal(updatedItem?.status, "completed");
    assert.equal(updatedItem?.minutesLogged, 45);

    // Toggle bookmark twice returns to false
    const bookmarked = applyLearningBookmarkToggle(learnAcc, "res-custom-1");
    assert.equal(
      bookmarked.learningProgress.find((l) => l.resourceId === "res-custom-1")?.bookmarked,
      true
    );
    const unbookmarked = applyLearningBookmarkToggle(bookmarked, "res-custom-1");
    assert.equal(
      unbookmarked.learningProgress.find((l) => l.resourceId === "res-custom-1")?.bookmarked,
      false
    );
  });

  it("upserts projects, manages applications, resumes, interview attempts, messages, and notifications", () => {
    const initial = createInitialDemoState();
    const newProject: StudentProject = {
      id: "proj-test",
      name: "Distributed Cache Proxy",
      description: "Consistent hashing proxy in Go and Redis.",
      technologies: ["Go", "Redis", "Docker"],
      githubUrl: "https://github.com/example/cache-proxy",
      liveUrl: "",
      role: "Solo Author",
      features: ["Consistent hashing", "LRU eviction"],
      challenges: "Handling hot keys during node rebalance",
      outcomes: "p99 read latency under 4ms in local load test",
      status: "In Progress",
      updatedAt: "2026-12-03T10:00:00.000Z",
    };

    const withProject = applyProjectUpsert(initial, newProject);
    assert.equal(withProject.projects[0]?.id, "proj-test");
    const updatedProject = applyProjectUpsert(withProject, {
      ...newProject,
      status: "Completed",
    });
    assert.equal(updatedProject.projects.length, withProject.projects.length);
    assert.equal(updatedProject.projects[0]?.status, "Completed");

    const withApp = applyApplicationAdd(updatedProject, {
      company: "Stripe",
      role: "Backend Intern",
      appliedDate: "2026-12-03",
      deadline: "2026-12-30",
      resumeVersion: "SWE-v2.1",
      atsScore: 86,
      notes: "Payments API depth",
      status: "Applied",
      nextAction: "Complete API design drill",
    });
    assert.equal(withApp.applications.length, initial.applications.length + 1);
    const addedAppId = withApp.applications[0].id;
    const promoted = applyApplicationStatusUpdate(withApp, addedAppId, "Offer");
    assert.equal(promoted.applications[0]?.status, "Offer");

    const withResume = applyResumeVersionAdd(promoted, {
      name: "Backend-v3",
      targetRole: "Backend Engineer",
      headline: "Backend Engineer",
      summary: "Summary text",
      linkedinSummary: "LinkedIn text",
      bullets: ["Built consistent hashing proxy"],
      identityScore: 85,
    });
    assert.equal(withResume.resumeVersions[0]?.name, "Backend-v3");

    const withAttempt = applyInterviewAttemptAdd(withResume, {
      questionId: "q-1",
      questionText: "Explain CAP theorem tradeoffs.",
      company: "Stripe",
      roleTitle: "Backend Engineer",
      kind: "System Design",
      difficulty: "Intermediate",
      userAnswer: "Partition tolerance forces availability vs consistency choices.",
      evaluation: {
        score: 84,
        correctness: 85,
        clarity: 84,
        structure: 82,
        technicalDepth: 84,
        communication: 85,
        strengths: ["Clear tradeoff framing"],
        weaknesses: ["Add concrete quorum math"],
        betterAnswer: "Give Dynamo vs Spanner examples.",
        followUpTip: "Discuss PACELC extension.",
        source: "deterministic",
      },
    });
    assert.equal(withAttempt.interviewAttempts.length, initial.interviewAttempts.length + 1);

    // Empty message append is a no-op
    assert.equal(applyAgentMessagesAppend(withAttempt, []), withAttempt);

    const withMsg = applyAgentMessagesAppend(withAttempt, [
      {
        id: "m-1",
        role: "user",
        content: "What should I do today?",
        createdAt: "2026-12-03T10:00:00.000Z",
      },
    ]);
    assert.equal(withMsg.agentMessages.at(-1)?.id, "m-1");

    const withNotif = applyNotificationPush(withMsg, {
      title: "Mock check",
      description: "Test notification",
      priority: "low",
      category: "roadmap",
      actionLabel: "Open",
      actionRoute: "/roadmap",
    });
    const newNotifId = withNotif.notifications[0].id;
    assert.equal(withNotif.notifications[0]?.read, false);
    const readNotif = applyNotificationRead(withNotif, newNotifId);
    assert.equal(readNotif.notifications[0]?.read, true);

    const bookmarkedOpp = applyOpportunityBookmarkToggle(readNotif, "opp-new-1");
    assert.equal(bookmarkedOpp.bookmarkedOpportunityIds.includes("opp-new-1"), true);
    const unbookmarkedOpp = applyOpportunityBookmarkToggle(bookmarkedOpp, "opp-new-1");
    assert.equal(unbookmarkedOpp.bookmarkedOpportunityIds.includes("opp-new-1"), false);
  });

  it("applies onboarding profile payloads cleanly onto state", () => {
    const initial = createInitialDemoState();
    const onboarded = applyOnboardingProfile(initial, {
      name: "Aarav Rao",
      targetRoleTitle: "Cloud / DevOps Engineer",
      skills: [
        { name: "Docker", level: "Intermediate" },
        { name: "Linux", level: "Intermediate" },
      ],
      targetCompaniesList: ["AWS", "Atlassian"],
    });
    assert.equal(onboarded.profile.name, "Aarav Rao");
    assert.equal(onboarded.profile.targetRoleTitle, "Cloud / DevOps Engineer");
    assert.equal(onboarded.skills.length, 2);
    assert.deepEqual(onboarded.profile.targetCompanies, ["AWS", "Atlassian"]);
  });

  it("computes real role-matched onboarding previews across roles and empty skills", () => {
    const aiPreview = computeOnboardingPreview(
      [
        { name: "Python", level: "Intermediate" },
        { name: "SQL", level: "Intermediate" },
      ],
      "AI Engineer"
    );
    assert.ok(aiPreview.readiness >= 36 && aiPreview.readiness <= 88);
    assert.equal(aiPreview.topMatches.length, 3);
    assert.ok(aiPreview.topMatches.some((m) => m.role === "AI Engineer"));
    assert.ok(aiPreview.topGaps.length > 0);
    assert.ok(aiPreview.initialRoadmap.length > 0);
    assert.ok(aiPreview.firstActions.length > 0);

    const emptyPreview = computeOnboardingPreview([], "Cybersecurity Analyst");
    assert.equal(emptyPreview.readiness, 36);
    assert.ok(emptyPreview.topMatches.some((m) => m.role === "Cybersecurity Analyst"));
  });
});
