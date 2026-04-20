import axios from "axios";

/**
 * Generates a 7-day diet plan using the backend.
 * Assumes Vite dev server proxy is configured for `/diet-plan`.
 */
export async function generateDietPlan(data) {
  const res = await axios.post("/diet-plan", data);
  return {
    ...res.data,
    diet: normalizeDietResponse(res.data?.diet),
  };
}

/**
 * Downloads a personalised diet plan PDF from the backend.
 * Triggers an automatic browser download of "diet-plan.pdf".
 *
 * @param {{ age: number, weight: number, height: number, goal: string }} data
 */
export async function downloadDietPdf(data) {
  const res = await axios.post("/diet-plan-pdf", data, {
    responseType: "blob",
    timeout: 60000, // PDF generation can take ~30 s
  });

  const url  = window.URL.createObjectURL(new Blob([res.data], { type: "application/pdf" }));
  const link = document.createElement("a");
  link.href        = url;
  link.download    = "diet-plan.pdf";
  link.style.display = "none";
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.URL.revokeObjectURL(url);
}

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

function tryParseJson(value) {
  if (typeof value !== "string") return null;
  const stripped = value.replace(/```json|```/gi, "").trim();
  if (!stripped) return null;

  try {
    return JSON.parse(stripped);
  } catch {
    const start = stripped.indexOf("{");
    const end = stripped.lastIndexOf("}");
    if (start >= 0 && end > start) {
      const slice = stripped.slice(start, end + 1);
      try {
        return JSON.parse(slice);
      } catch {
        return null;
      }
    }
    return null;
  }
}

function dayCount(obj) {
  if (!obj || typeof obj !== "object" || Array.isArray(obj)) return 0;
  return DAYS.filter((d) => obj[d] || obj[d.toLowerCase()]).length;
}

function findWeekObject(node, depth = 0) {
  if (!node || depth > 8) return null;

  const parsed = tryParseJson(node);
  if (parsed) return findWeekObject(parsed, depth + 1);

  if (typeof node !== "object") return null;

  if (!Array.isArray(node) && dayCount(node) >= 5) {
    return node;
  }

  if (Array.isArray(node)) {
    for (const item of node) {
      const fromItem = findWeekObject(item, depth + 1);
      if (fromItem) return fromItem;
    }
    return null;
  }

  for (const value of Object.values(node)) {
    const fromChild = findWeekObject(value, depth + 1);
    if (fromChild) return fromChild;
  }
  return null;
}

function canonicalizeWeekObject(weekObj) {
  const out = {};
  for (const day of DAYS) {
    out[day] = weekObj?.[day] || weekObj?.[day.toLowerCase()] || {};
  }
  return out;
}

function normalizeDietResponse(rawDiet) {
  const weekObj = findWeekObject(rawDiet);
  return weekObj ? canonicalizeWeekObject(weekObj) : {};
}

