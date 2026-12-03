export class ApiRequestError extends Error {
  status: number;

  constructor(message: string, status = 500) {
    super(message);
    this.name = "ApiRequestError";
    this.status = status;
  }
}

export function isAbortError(error: unknown): boolean {
  return (
    error instanceof DOMException
      ? error.name === "AbortError"
      : error instanceof Error && error.name === "AbortError"
  );
}

/**
 * Shared JSON POST helper with timeout guard, abort forwarding,
 * and structured server error parsing for CareerOS client modules.
 */
export async function postApiJson<TResponse>(
  url: string,
  payload: unknown,
  options?: {
    signal?: AbortSignal;
    timeoutMs?: number;
  }
): Promise<TResponse> {
  const timeoutMs = options?.timeoutMs ?? 15000;
  const controller = new AbortController();
  let timedOut = false;

  const onExternalAbort = () => controller.abort();
  if (options?.signal) {
    if (options.signal.aborted) {
      controller.abort();
    } else {
      options.signal.addEventListener("abort", onExternalAbort, { once: true });
    }
  }

  const timer = setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, timeoutMs);

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    if (!res.ok) {
      let message = `Request failed (${res.status})`;
      try {
        const errBody = (await res.json()) as { error?: unknown };
        if (typeof errBody.error === "string" && errBody.error.trim()) {
          message = errBody.error;
        }
      } catch {
        // Ignore unparseable error response
      }
      throw new ApiRequestError(message, res.status);
    }

    try {
      return (await res.json()) as TResponse;
    } catch {
      throw new ApiRequestError("Received invalid JSON response from server.", 502);
    }
  } catch (error) {
    if (timedOut) {
      throw new ApiRequestError("Request timed out. Please try again.", 408);
    }
    throw error;
  } finally {
    clearTimeout(timer);
    options?.signal?.removeEventListener("abort", onExternalAbort);
  }
}
