const DEFAULT_BASE_URL =
  import.meta.env.DEV ? "" : "http://localhost:5000";

const FALLBACK_BACKEND_ORIGIN = "http://localhost:5000";

export function getApiBaseUrl() {
  const base = import.meta.env.VITE_API_BASE_URL ?? DEFAULT_BASE_URL;
  return String(base).replace(/\/+$/, "");
}

export async function apiFetch(path, options = {}) {
  const url = `${getApiBaseUrl()}${path.startsWith("/") ? "" : "/"}${path}`;
  const { signal: userSignal, ...rest } = options;
  const ctrl = new AbortController();
  let timeoutId;
  if (!userSignal) {
    timeoutId = setTimeout(() => ctrl.abort(), 25000);
  }

  let res;
  try {
    res = await fetch(url, {
      ...rest,
      signal: userSignal ?? ctrl.signal,
      headers: {
        "Content-Type": "application/json",
        ...(rest.headers || {}),
      },
    });
  } catch (e) {
    if (e?.name === "AbortError") {
      throw new Error(
        "Request timed out or was cancelled. Check that the backend is running and VITE_API_BASE_URL is correct."
      );
    }
    // Browser typically throws: TypeError: Failed to fetch (often due to CORS or backend unreachable)
    if (e?.message === "Failed to fetch") {
      throw new Error(
        `Failed to reach backend.\n` +
          `Expected backend: ${FALLBACK_BACKEND_ORIGIN}${import.meta.env.DEV ? " (via Vite proxy)" : ""}.\n` +
          "Check: 1) backend is running, 2) VITE_API_BASE_URL is correct, 3) CORS allows your frontend origin."
      );
    }
    throw e;
  } finally {
    if (timeoutId) clearTimeout(timeoutId);
  }

  const contentType = res.headers.get("content-type") || "";
  const data = contentType.includes("application/json") ? await res.json().catch(() => null) : null;

  if (!res.ok) {
    const message = data?.message || `Request failed (${res.status})`;
    const err = new Error(message);
    err.status = res.status;
    err.data = data;
    throw err;
  }

  return data;
}

