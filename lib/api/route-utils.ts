import { NextResponse } from "next/server";
import type { z } from "zod";

export type ParsedRequestResult<T> =
  | { ok: true; data: T }
  | { ok: false; response: NextResponse };

/**
 * Safely reads a JSON request body and validates it against a Zod schema.
 * Distinguishes malformed JSON (400) and schema violations (400) cleanly
 * without leaking internal error details.
 */
export async function parseJsonRequest<T>(
  req: Request,
  schema: z.ZodType<T>,
  invalidMessage: string
): Promise<ParsedRequestResult<T>> {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return {
      ok: false,
      response: NextResponse.json(
        { error: "Invalid JSON request body." },
        { status: 400 }
      ),
    };
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]?.message;
    return {
      ok: false,
      response: NextResponse.json(
        { error: firstIssue || invalidMessage },
        { status: 400 }
      ),
    };
  }

  return { ok: true, data: parsed.data };
}
