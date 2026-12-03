import { generateStructuredJSON } from "@/lib/ai/gemini-client";
import { careerAgentResponseSchema } from "@/lib/validation/ai-responses";
import type { AgentActionCard } from "@/types/career";

export interface AgentContextSnapshot {
  studentName: string;
  degree: string;
  year: string;
  targetRoleTitle: string;
  targetCompanies: string[];
  readinessScore: number;
  skills: Array<{ name: string; level: string }>;
  topGaps: Array<{ skillName: string; currentLevel: string; requiredLevel: string }>;
  activeRoadmapNodes: Array<{ id: string; title: string; status: string; estimatedHours: number }>;
  projects: Array<{ id: string; name: string; status: string; topImprovement?: string }>;
  applications: Array<{ company: string; role: string; status: string; deadline: string }>;
  topOpportunities: Array<{ id: string; title: string; organization: string; matchPercentage: number }>;
  recentInterviewAvg: number;
}

export interface CareerAgentResponsePayload {
  reply: string;
  contextUsed: string[];
  actionCards: AgentActionCard[];
  source: "gemini" | "deterministic";
}

function buildDeterministicAgentReply(
  prompt: string,
  ctx: AgentContextSnapshot
): Omit<CareerAgentResponsePayload, "source"> {
  const q = prompt.toLowerCase();
  const topGap = ctx.topGaps[0];
  const secondGap = ctx.topGaps[1];
  const topNode =
    ctx.activeRoadmapNodes.find((n) => n.status !== "completed") ??
    ctx.activeRoadmapNodes[0];
  const topProject =
    ctx.projects.find((p) => p.name.toLowerCase().includes("cloudcost")) ??
    ctx.projects[0];
  const interviewApp = ctx.applications.find(
    (a) => a.status === "Interview" || a.status === "Assessment"
  );
  const topOpp = ctx.topOpportunities[0];

  const contextUsed = [
    `Target: ${ctx.targetRoleTitle} (${ctx.readinessScore}% readiness)`,
    `Gaps: ${ctx.topGaps.slice(0, 3).map((g) => g.skillName).join(", ") || "None"}`,
    `Projects: ${ctx.projects.map((p) => p.name).join(", ")}`,
    `Pipeline: ${ctx.applications.length} applications`,
  ];

  // Time-boxed today / weekly plan
  if (q.includes("today") || q.includes("three hours") || q.includes("3 hours") || q.includes("this week") || q.includes("job-ready")) {
    const isWeekly = q.includes("week");
    return {
      reply: isWeekly
        ? `Here is your prioritized weekly execution plan for ${ctx.targetRoleTitle} (currently ${ctx.readinessScore}% readiness). It balances closing your highest-weight skill gap (${topGap?.skillName ?? "DSA"}), upgrading ${topProject?.name ?? "your top project"}, polishing resume bullets, and converting active pipeline opportunities.`
        : `With your current state (${ctx.readinessScore}% readiness for ${ctx.targetRoleTitle}), here is a focused 3-hour execution block:\n1. ${topGap ? `Complete ${topGap.skillName} practice` : "Complete top DSA milestone"} — 75 minutes\n2. Upgrade ${topProject?.name ?? "Student Task Manager"} (${topProject?.topImprovement ?? "API validation & README"}) — 60 minutes\n3. Improve resume project bullets in Professional Identity — 30 minutes\n4. ${topOpp ? `Apply / prepare for ${topOpp.organization} (${topOpp.matchPercentage}% match)` : "Review matching internships"} — 15 minutes`,
      contextUsed,
      actionCards: [
        {
          id: `card-dsa-${Date.now()}`,
          category: "NEXT BEST ACTION",
          title: topNode ? `Advance: ${topNode.title}` : `Close ${topGap?.skillName ?? "DSA"} Gap`,
          reason: `High priority for your ${ctx.targetRoleTitle} roadmap (${topGap ? `${topGap.currentLevel} -> ${topGap.requiredLevel}` : "Active milestone"}).`,
          estimatedTime: "75 minutes",
          impact: "High",
          actions: [
            {
              label: "Start Task",
              type: "START_TASK",
              targetId: topNode?.id,
              route: "/learn",
            },
            {
              label: "Mark Complete",
              type: "MARK_COMPLETE",
              targetId: topNode?.id,
              route: "/roadmap",
            },
          ],
        },
        {
          id: `card-proj-${Date.now()}`,
          category: "PROJECT ACTION",
          title: `Strengthen ${topProject?.name ?? "CloudCost Guardian"}`,
          reason: topProject?.topImprovement ?? "Strong technical depth — adding architecture docs & tests boosts resume impact.",
          estimatedTime: "60 minutes",
          impact: "High",
          actions: [
            {
              label: "Improve Project",
              type: "IMPROVE_PROJECT",
              targetId: topProject?.id,
              route: "/build",
            },
          ],
        },
        {
          id: `card-opp-${Date.now()}`,
          category: "OPPORTUNITY ACTION",
          title: topOpp
            ? `Apply / Prepare: ${topOpp.title}`
            : "Review Matched Opportunities",
          reason: topOpp
            ? `${topOpp.matchPercentage}% skill match at ${topOpp.organization}.`
            : "Convert your current skills into tracked applications.",
          estimatedTime: "15 minutes",
          impact: "Medium",
          actions: [
            {
              label: "Prepare & Apply",
              type: "CREATE_APPLICATION",
              targetId: topOpp?.id,
              route: "/opportunities",
              payload: topOpp
                ? {
                    company: topOpp.organization,
                    role: topOpp.title,
                    opportunityId: topOpp.id,
                  }
                : undefined,
            },
          ],
        },
      ],
    };
  }

  if (q.includes("gap") || q.includes("missing")) {
    return {
      reply: `For ${ctx.targetRoleTitle}, your top missing or under-target skills are: ${ctx.topGaps.map((g) => `${g.skillName} (${g.currentLevel} -> ${g.requiredLevel})`).join(", ") || "All core skills met!"}. Closing ${topGap?.skillName ?? "your top gap"} and ${secondGap?.skillName ?? "System Design"} creates the biggest jump in readiness and interview pass rates.`,
      contextUsed,
      actionCards: [
        {
          id: `card-gap-${Date.now()}`,
          category: "LEARNING ACTION",
          title: `Bridge ${topGap?.skillName ?? "DSA"} (${topGap?.currentLevel ?? "None"} → ${topGap?.requiredLevel ?? "Intermediate"})`,
          reason: `Highest-weight skill gap for ${ctx.targetRoleTitle}.`,
          estimatedTime: "75 minutes",
          impact: "High",
          actions: [
            { label: "Open Resource", type: "OPEN_RESOURCE", route: "/learn" },
            { label: "Add to Roadmap", type: "ADD_TO_ROADMAP", targetId: topNode?.id, route: "/roadmap" },
          ],
        },
      ],
    };
  }

  if (q.includes("project")) {
    return {
      reply: `Among your ${ctx.projects.length} builds, ${topProject?.name ?? "CloudCost Guardian"} offers the highest leverage right now. ${topProject?.topImprovement ?? "Adding documented benchmarks, automated tests, and a clean architecture README directly increases Interview Value and Resume Value."}`,
      contextUsed,
      actionCards: [
        {
          id: `card-proj-focus-${Date.now()}`,
          category: "PROJECT ACTION",
          title: `Upgrade ${topProject?.name ?? "CloudCost Guardian"}`,
          reason: topProject?.topImprovement ?? "High technical depth; upgrade documentation & automated test proof.",
          estimatedTime: "60 minutes",
          impact: "High",
          actions: [
            { label: "Improve Project", type: "IMPROVE_PROJECT", targetId: topProject?.id, route: "/build" },
          ],
        },
      ],
    };
  }

  if (q.includes("interview") || q.includes("prepare")) {
    return {
      reply: interviewApp
        ? `You have an active ${interviewApp.status} stage with ${interviewApp.company} (${interviewApp.role}, deadline ${interviewApp.deadline}). Focus on ${topGap?.skillName ?? "DSA"} fundamentals and rehearse your ${topProject?.name ?? "CloudCost Guardian"} architecture walkthrough.`
        : `Your current interview practice average is ${ctx.recentInterviewAvg}%. Run 2 targeted mock questions for ${ctx.targetRoleTitle} focusing on ${topGap?.skillName ?? "System Design"} and project tradeoffs.`,
      contextUsed,
      actionCards: [
        {
          id: `card-int-${Date.now()}`,
          category: "INTERVIEW ACTION",
          title: `Mock Drill: ${interviewApp?.company ?? ctx.targetRoleTitle}`,
          reason: "Rehearse structured answers evaluated on correctness, clarity, and technical depth.",
          estimatedTime: "30 minutes",
          impact: "High",
          actions: [
            { label: "Prepare Now", type: "PREPARE_INTERVIEW", route: "/interview" },
          ],
        },
      ],
    };
  }

  if (q.includes("resume") || q.includes("identity")) {
    return {
      reply: `Your Professional Identity should spotlight quantified outcomes from ${ctx.projects.map((p) => p.name).join(", ")} aligned with ${ctx.targetRoleTitle}. Updating your headline, summary, and project bullets in Identity Studio will immediately raise your ATS alignment.`,
      contextUsed,
      actionCards: [
        {
          id: `card-id-${Date.now()}`,
          category: "IDENTITY ACTION",
          title: "Optimize Resume Bullets & Headline",
          reason: "Align project outcomes with your active target role keywords.",
          estimatedTime: "30 minutes",
          impact: "Medium",
          actions: [
            { label: "Improve Identity", type: "IMPROVE_IDENTITY", route: "/identity" },
          ],
        },
      ],
    };
  }

  if (q.includes("opportunit")) {
    return {
      reply: `Based on your current skills (${ctx.skills.slice(0, 5).map((s) => s.name).join(", ")}), your strongest demo matches are ${ctx.topOpportunities.slice(0, 3).map((o) => `${o.organization} ${o.title} (${o.matchPercentage}%)`).join("; ")}.`,
      contextUsed,
      actionCards: ctx.topOpportunities.slice(0, 2).map((o) => ({
        id: `card-opp-${o.id}`,
        category: "OPPORTUNITY ACTION",
        title: `${o.title} — ${o.organization}`,
        reason: `${o.matchPercentage}% skill alignment with your current CareerOS profile.`,
        estimatedTime: "20 minutes",
        impact: o.matchPercentage >= 80 ? "High" : "Medium",
        actions: [
          {
            label: "Save & Prepare",
            type: "CREATE_APPLICATION",
            targetId: o.id,
            route: "/opportunities",
            payload: { company: o.organization, role: o.title, opportunityId: o.id },
          },
        ],
      })),
    };
  }

  // General closeness / roadmap query
  return {
    reply: `You are currently at ${ctx.readinessScore}% CareerOS Readiness (AI-assisted progress indicator) for ${ctx.targetRoleTitle}. Your foundation in ${ctx.skills.slice(0, 4).map((s) => s.name).join(", ")} and 3 builds puts you in a solid position; closing ${topGap?.skillName ?? "DSA"} and completing your active roadmap milestones will make the biggest difference next.`,
    contextUsed,
    actionCards: [
      {
        id: `card-next-${Date.now()}`,
        category: "NEXT BEST ACTION",
        title: topNode ? topNode.title : `Master ${topGap?.skillName ?? "DSA"}`,
        reason: `Highest-leverage milestone on your ${ctx.targetRoleTitle} roadmap.`,
        estimatedTime: "60 minutes",
        impact: "High",
        actions: [
          { label: "Start Task", type: "START_TASK", targetId: topNode?.id, route: "/roadmap" },
          { label: "Mark Complete", type: "MARK_COMPLETE", targetId: topNode?.id, route: "/roadmap" },
        ],
      },
      {
        id: `card-proj-gen-${Date.now()}`,
        category: "PROJECT ACTION",
        title: `Upgrade ${topProject?.name ?? "CloudCost Guardian"}`,
        reason: topProject?.topImprovement ?? "Add documentation & tests to maximize resume proof.",
        estimatedTime: "45 minutes",
        impact: "Medium",
        actions: [
          { label: "Open Build Lab", type: "IMPROVE_PROJECT", targetId: topProject?.id, route: "/build" },
        ],
      },
    ],
  };
}

export async function runCareerAgent(
  prompt: string,
  ctx: AgentContextSnapshot
): Promise<CareerAgentResponsePayload> {
  const fallbackData = buildDeterministicAgentReply(prompt, ctx);

  const { data, source } = await generateStructuredJSON<
    Omit<CareerAgentResponsePayload, "source">
  >({
    systemInstruction:
      "You are the CareerOS AI Career Agent. You have direct read access to the student's live CareerOS context. Always ground every recommendation in their real target role, skill gaps, projects, applications, and deadlines, and return structured actionable cards.",
    prompt: `User question: "${prompt}"

LIVE CAREEROS CONTEXT:
- Student: ${ctx.studentName} (${ctx.degree}, ${ctx.year})
- Target Role: ${ctx.targetRoleTitle}
- Target Companies: ${ctx.targetCompanies.join(", ")}
- Readiness Score (AI-assisted progress indicator): ${ctx.readinessScore}%
- Skills: ${ctx.skills.map((s) => `${s.name} (${s.level})`).join(", ")}
- Top Skill Gaps: ${ctx.topGaps.map((g) => `${g.skillName}: ${g.currentLevel} -> ${g.requiredLevel}`).join(", ")}
- Roadmap Nodes: ${ctx.activeRoadmapNodes.map((n) => `[${n.id}] ${n.title} (${n.status}, ${n.estimatedHours}h)`).join("; ")}
- Projects: ${ctx.projects.map((p) => `[${p.id}] ${p.name} (${p.status}) - upgrade: ${p.topImprovement ?? "tests/docs"}`).join("; ")}
- Applications: ${ctx.applications.map((a) => `${a.company} ${a.role} [${a.status}, due ${a.deadline}]`).join("; ")}
- Top Opportunities: ${ctx.topOpportunities.map((o) => `[${o.id}] ${o.title} at ${o.organization} (${o.matchPercentage}%)`).join("; ")}
- Recent Interview Avg: ${ctx.recentInterviewAvg}%

Return JSON with:
- reply: clear, structured advice referencing the student's actual data
- contextUsed: 3-4 short bullet strings of context inspected
- actionCards: 2-3 structured cards with id, category ('NEXT BEST ACTION'|'PROJECT ACTION'|'ROADMAP ACTION'|'LEARNING ACTION'|'OPPORTUNITY ACTION'|'INTERVIEW ACTION'|'IDENTITY ACTION'), title, reason, estimatedTime, impact ('High'|'Medium'|'Low'), and actions array ({label, type in ['START_TASK','ADD_TO_ROADMAP','MARK_COMPLETE','OPEN_RESOURCE','BUILD_PROJECT','IMPROVE_PROJECT','PREPARE_INTERVIEW','PREPARE_OPPORTUNITY','CREATE_APPLICATION','IMPROVE_IDENTITY'], targetId, route}).`,
    schema: {
      type: "object",
      properties: {
        reply: { type: "string" },
        contextUsed: { type: "array", items: { type: "string" } },
        actionCards: {
          type: "array",
          items: {
            type: "object",
            properties: {
              id: { type: "string" },
              category: { type: "string" },
              title: { type: "string" },
              reason: { type: "string" },
              estimatedTime: { type: "string" },
              impact: { type: "string", enum: ["High", "Medium", "Low"] },
              actions: {
                type: "array",
                items: {
                  type: "object",
                  properties: {
                    label: { type: "string" },
                    type: { type: "string" },
                    targetId: { type: "string" },
                    route: { type: "string" },
                  },
                  required: ["label", "type"],
                },
              },
            },
            required: ["id", "category", "title", "reason", "estimatedTime", "impact", "actions"],
          },
        },
      },
      required: ["reply", "contextUsed", "actionCards"],
    },
    zodValidator: careerAgentResponseSchema,
    fallback: () => fallbackData,
  });

  return {
    ...data,
    source,
  };
}
