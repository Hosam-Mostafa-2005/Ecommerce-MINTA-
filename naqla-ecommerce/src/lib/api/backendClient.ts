import { ApiError } from "./client";
import { BACKEND_BASE_URL } from "./config";

export type FieldErrors = Record<string, string[] | undefined>;

export class BackendApiError extends ApiError {
  errors?: FieldErrors;

  constructor(message: string, status: number, errors?: FieldErrors) {
    super(message, status);
    this.name = "BackendApiError";
    this.errors = errors;
  }
}

interface BackendFetchOptions extends Omit<RequestInit, "body"> {
  json?: unknown;
  body?: BodyInit | null;
}

interface ErrorPayload {
  message?: string;
  errors?: FieldErrors;
}

export async function backendFetchJson<T>(
  path: string,
  options: BackendFetchOptions = {}
): Promise<T> {
  const { json, body, headers, ...init } = options;
  const url = new URL(path, BACKEND_BASE_URL).toString();
  const hasJsonBody = json !== undefined;

  let response: Response;
  try {
    response = await fetch(url, {
      ...init,
      credentials: "include",
      headers: {
        Accept: "application/json",
        ...(hasJsonBody ? { "Content-Type": "application/json" } : {}),
        ...headers,
      },
      body: hasJsonBody ? JSON.stringify(json) : body,
    });
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") {
      throw error;
    }
    throw new BackendApiError(
      "Unable to reach the server. Please check your connection.",
      0
    );
  }

  const rawText = await response.text();
  let parsed: unknown = null;

  if (rawText.trim().length > 0) {
    try {
      parsed = JSON.parse(rawText);
    } catch {
      parsed = null;
    }
  }

  if (!response.ok) {
    const errorPayload =
      typeof parsed === "object" && parsed !== null
        ? (parsed as ErrorPayload)
        : null;
    const message =
      typeof errorPayload?.message === "string" && errorPayload.message
        ? errorPayload.message
        : `Request failed with status ${response.status}`;

    throw new BackendApiError(message, response.status, errorPayload?.errors);
  }

  return parsed as T;
}
