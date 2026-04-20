/** True when URL path is `/reverify` (optional trailing slash). */
export function isReverifyRoute() {
  if (typeof window === "undefined") return false;
  return /^\/reverify\/?$/.test(window.location.pathname || "");
}

export function getEmailQueryParam() {
  if (typeof window === "undefined") return null;
  const raw = new URLSearchParams(window.location.search || "").get("email");
  if (!raw) return null;
  try {
    return decodeURIComponent(raw.trim());
  } catch {
    return raw.trim();
  }
}
