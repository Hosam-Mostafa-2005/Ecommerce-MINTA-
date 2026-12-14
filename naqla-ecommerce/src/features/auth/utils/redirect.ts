export function getSafeRedirectPath(
  rawRedirect: string | null | undefined,
  fallback = "/"
): string {
  if (!rawRedirect) return fallback;
  const trimmed = rawRedirect.trim();

  if (!trimmed.startsWith("/") || trimmed.startsWith("//")) {
    return fallback;
  }

  if (trimmed.startsWith("/login") || trimmed.startsWith("/register")) {
    return fallback;
  }

  return trimmed;
}
