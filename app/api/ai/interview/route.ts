import { NextResponse } from "next/server";
import { z } from "zod";
import { generateStructuredJSON } from "@/lib/ai/gemini-client";
import { parseJsonRequest } from "@/lib/api/route-utils";
import { interviewEvaluationResponseSchema } from "@/lib/validation/ai-responses";
import type { InterviewEvaluation } from "@/types/career";

const interviewEvalSchema = z.object({
  roleTitle: z.string().min(2).max(80),
  company: z.string().min(1).max(80),
  kind: z.enum(["Technical", "Behavioral", "System Design", "Project Deep-Dive"]),
  difficulty: z.enum(["Beginner", "Intermediate", "Advanced"]),
  question: z.string().min(5).max(600),
  keyConcepts: z.array(z.string().max(80)).max(15),
  userAnswer: z.string().trim().min(10).max(4000),
  studentProjects: z.array(z.string().max(100)).max(10),
});

export async function POST(req: Request) {
  try {
    const parsed = await parseJsonRequest(
      req,
      interviewEvalSchema,
      "Please provide a complete interview answer (at least 10 characters)."
    );
    if (!parsed.ok) {
      return parsed.response;
    }

    const input = parsed.data;
    const { data, source } = await generateStructuredJSON<Omit<InterviewEvaluation, "source">>({
      systemInstruction:
        "You are a constructive Senior Engineering Interviewer at a top technology company. Evaluate the candidate's answer fairly across correctness, clarity, structure, technical depth, and communication, and provide a concise stronger example answer.",
      prompt: `Role: ${input.roleTitle}
Company style: ${input.company}
Interview type: ${input.kind} (${input.difficulty})
Candidate projects: ${input.studentProjects.join(", ")}
Question: ${input.question}
Expected key concepts: ${input.keyConcepts.join(", ")}
Candidate Answer: ${input.userAnswer}

Return JSON with score (0-100), correctness (0-100), clarity (0-100), structure (0-100), technicalDepth (0-100), communication (0-100), strengths (array), weaknesses (array), betterAnswer (string), and followUpTip (string).`,
      schema: {
        type: "object",
        properties: {
          score: { type: "number" },
          correctness: { type: "number" },
          clarity: { type: "number" },
          structure: { type: "number" },
          technicalDepth: { type: "number" },
          communication: { type: "number" },
          strengths: { type: "array", items: { type: "string" } },
          weaknesses: { type: "array", items: { type: "string" } },
          betterAnswer: { type: "string" },
          followUpTip: { type: "string" },
        },
        required: [
          "score",
          "correctness",
          "clarity",
          "structure",
          "technicalDepth",
          "communication",
          "strengths",
          "weaknesses",
          "betterAnswer",
          "followUpTip",
        ],
      },
      zodValidator: interviewEvaluationResponseSchema,
      fallback: () => {
        const answerLower = input.userAnswer.toLowerCase();
        const words = input.userAnswer.trim().split(/\s+/).length;
        const matchedConcepts = input.keyConcepts.filter((k) =>
          k
            .toLowerCase()
            .split(/[\s/]+/)
            .some((token) => token.length > 2 && answerLower.includes(token))
        );
        const conceptRatio =
          input.keyConcepts.length > 0
            ? matchedConcepts.length / input.keyConcepts.length
            : 0.5;

        const correctness = Math.min(94, Math.round(54 + conceptRatio * 38));
        const technicalDepth = Math.min(
          92,
          Math.round(50 + conceptRatio * 34 + (words > 45 ? 8 : 0))
        );
        const structure = Math.min(92, Math.round(58 + (words >= 30 ? 22 : 8)));
        const clarity = Math.min(92, Math.round(62 + (words >= 20 ? 18 : 6)));
        const communication = Math.min(92, Math.round((clarity + structure) / 2));
        const score = Math.round(
          (correctness + clarity + structure + technicalDepth + communication) / 5
        );

        const missingConcepts = input.keyConcepts.filter(
          (k) => !matchedConcepts.includes(k)
        );

        return {
          score,
          correctness,
          clarity,
          structure,
          technicalDepth,
          communication,
          strengths: [
            matchedConcepts.length > 0
              ? `Covered core concept(s): ${matchedConcepts.join(", ")}.`
              : "Direct attempt addressing the prompt's main question.",
            words >= 30
              ? "Provided solid explanatory context rather than a one-line reply."
              : "Concise response — easy to expand with concrete architecture details.",
          ],
          weaknesses: [
            missingConcepts.length > 0
              ? `Missing explicit mention of: ${missingConcepts.slice(0, 3).join(", ")}.`
              : "Add concrete latency, complexity, or failure-mode metrics to elevate seniority.",
            "Include a specific edge case or tradeoff comparison.",
          ],
          betterAnswer: `Structure your response in 3 parts: (1) Direct core answer covering ${input.keyConcepts.slice(0, 3).join(", ")}; (2) Tradeoff & complexity analysis (time/space or scale bottleneck); (3) Concrete proof from ${input.studentProjects[0] ?? "your engineering project"}.`,
          followUpTip: `For ${input.company}, practice summarizing your core thesis in the first 15 seconds before diving into details.`,
        };
      },
    });

    const evaluation: InterviewEvaluation = { ...data, source };
    return NextResponse.json({ evaluation });
  } catch {
    return NextResponse.json(
      { error: "Unable to evaluate interview answer right now." },
      { status: 500 }
    );
  }
}
