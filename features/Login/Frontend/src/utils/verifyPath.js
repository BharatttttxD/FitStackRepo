/** Returns JWT segment from `/verify/<token>` or null. */
export function getVerifyTokenFromPath() {
  if (typeof window === "undefined") return null;
  const m = window.location.pathname.match(/^\/verify\/(.+)$/);
  if (!m) return null;
  try {
    return decodeURIComponent(m[1]);
  } catch {
    return m[1];
  }
}
