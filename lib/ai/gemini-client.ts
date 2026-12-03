import { GoogleGenAI } from "@google/genai";
import type { z } from "zod";

const DEFAULT_MODEL = process.env.GEMINI_MODEL || "gemini-4-hydrogen";

export function isGeminiConfigured(): boolean {
  const key = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
  return Boolean(key && key.trim().length > 10);
}

export function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
  if (!apiKey || apiKey.trim().length <= 10) {
    return null;
  }
  return new GoogleGenAI({ apiKey });
}

/**
 * Strips optional markdown code fences that LLMs occasionally emit around JSON.
 */
export function parseModelJson<T>(raw: string, validator?: z.ZodType<T>): T | null {
  const cleaned = raw
    .trim()
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();

  if (!cleaned) return null;

  const candidates = [cleaned];
  const firstBrace = cleaned.indexOf("{");
  const lastBrace = cleaned.lastIndexOf("}");
  if (firstBrace >= 0 && lastBrace > firstBrace) {
    candidates.push(cleaned.slice(firstBrace, lastBrace + 1));
  }

  for (const candidate of candidates) {
    try {
      const parsed: unknown = JSON.parse(candidate);
      if (validator) {
        const checked = validator.safeParse(parsed);
        if (checked.success) return checked.data;
        continue;
      }
      return parsed as T;
    } catch {
      // Try next JSON extraction candidate
    }
  }

  return null;
}

export async function generateStructuredJSON<T>({
  systemInstruction,
  prompt,
  schema,
  zodValidator,
  fallback,
}: {
  systemInstruction: string;
  prompt: string;
  schema: Record<string, unknown>;
  zodValidator?: z.ZodType<T>;
  fallback: () => T;
}): Promise<{ data: T; source: "gemini" | "deterministic" }> {
  const client = getGeminiClient();
  if (!client) {
    return { data: fallback(), source: "deterministic" };
  }

  try {
    const interaction = await client.interactions.create({
      model: DEFAULT_MODEL,
      system_instruction: systemInstruction,
      input: prompt,
      store: false,
      response_format: {
        type: "text",
        mime_type: "application/json",
        schema,
      },
    });

    const raw = interaction.output_text;
    if (!raw) {
      return { data: fallback(), source: "deterministic" };
    }

    const parsed = parseModelJson<T>(raw, zodValidator);
    if (!parsed) {
      return { data: fallback(), source: "deterministic" };
    }
    return { data: parsed, source: "gemini" };
  } catch {
    return { data: fallback(), source: "deterministic" };
  }
}

export async function generateTextWithGemini({
  systemInstruction,
  prompt,
  fallback,
}: {
  systemInstruction: string;
  prompt: string;
  fallback: () => string;
}): Promise<{ text: string; source: "gemini" | "deterministic" }> {
  const client = getGeminiClient();
  if (!client) {
    return { text: fallback(), source: "deterministic" };
  }

  try {
    const interaction = await client.interactions.create({
      model: DEFAULT_MODEL,
      system_instruction: systemInstruction,
      input: prompt,
      store: false,
    });
    const text = interaction.output_text?.trim();
    if (!text) {
      return { text: fallback(), source: "deterministic" };
    }
    return { text, source: "gemini" };
  } catch {
    return { text: fallback(), source: "deterministic" };
  }
}
