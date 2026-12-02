import { matchAllOpportunities } from "@/lib/engine/opportunity-matcher";
import type { CareerNotification, CareerOSState } from "@/types/career";

/**
 * Computes deduplicated, high-signal notifications from live CareerOS state.
 * Avoids notification spam by capping to highest-impact alerts.
 */
export function deriveContextualNotifications(
  state: CareerOSState
): CareerNotification[] {
  const derived: CareerNotification[] = [];

  const interviewApp = state.applications.find(
    (a) => a.status === "Interview" || a.status === "Final Round"
  );
  if (interviewApp) {
    derived.push({
      id: `ctx-int-${interviewApp.id}`,
      title: `Interview prep needed: ${interviewApp.company}`,
      description: `Review ${interviewApp.role} questions and your top project walkthrough.`,
      priority: "high",
      category: "interview",
      actionLabel: "Prepare Now",
      actionRoute: "/interview",
      read: false,
      createdAt: "2026-12-02T09:00:00.000Z",
    });
  }

  const highMatches = matchAllOpportunities(state.profile, state.skills).filter(
    (m) => m.matchPercentage >= 78
  );
  if (highMatches.length > 0) {
    derived.push({
      id: `ctx-opp-${state.profile.targetRoleId}`,
      title: `You have ${highMatches.length} high-match opportunities`,
      description: `Top fit: ${highMatches[0].opportunity.organization} (${highMatches[0].matchPercentage}% match).`,
      priority: "medium",
      category: "opportunity",
      actionLabel: "View Matches",
      actionRoute: "/opportunities",
      read: false,
      createdAt: "2026-12-02T08:30:00.000Z",
    });
  }

  const activeNode = state.roadmapNodes.find((n) => n.status === "in_progress");
  if (activeNode) {
    derived.push({
      id: `ctx-roadmap-${activeNode.id}`,
      title: `Roadmap priority: ${activeNode.title}`,
      description: `${activeNode.gapSummary} (${activeNode.estimatedHours}h estimate).`,
      priority: "medium",
      category: "roadmap",
      actionLabel: "Open Roadmap",
      actionRoute: "/roadmap",
      read: false,
      createdAt: "2026-12-02T08:00:00.000Z",
    });
  }

  const upcomingDeadline = state.applications.find(
    (a) => a.status === "Saved" || a.status === "Assessment"
  );
  if (upcomingDeadline) {
    derived.push({
      id: `ctx-deadline-${upcomingDeadline.id}`,
      title: `Upcoming deadline: ${upcomingDeadline.company}`,
      description: `${upcomingDeadline.role} due ${upcomingDeadline.deadline}.`,
      priority: "medium",
      category: "deadline",
      actionLabel: "Open Tracker",
      actionRoute: "/applications",
      read: false,
      createdAt: "2026-12-02T07:30:00.000Z",
    });
  }

  // Merge user-triggered notifications while deduplicating by id
  const seen = new Set<string>();
  const combined: CareerNotification[] = [];
  for (const n of [...state.notifications, ...derived]) {
    if (!seen.has(n.id)) {
      seen.add(n.id);
      combined.push(n);
    }
  }
  return combined.slice(0, 6);
}
