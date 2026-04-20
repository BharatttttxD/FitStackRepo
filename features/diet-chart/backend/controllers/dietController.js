import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";
import { generateDietPDF } from "../services/pdfService.js";

dotenv.config();

if (!process.env.API_KEY) {
  console.error(" [dietController] API_KEY is missing in .env! Diet generation will use fallback.");
} else {
  console.log(" [dietController] API_KEY found.");
}

const ai = new GoogleGenerativeAI(process.env.API_KEY || "");

// Model chain — tried in order; skips to next on 429/503 without waiting
const MODEL_CHAIN = [
  "gemini-3.1-flash-lite-preview"
];

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

function withTimeout(promise, ms = 25000) {
  return Promise.race([
    promise,
    new Promise((_, reject) =>
      setTimeout(() => reject(new Error("AI request timed out.")), ms)
    ),
  ]);
}

function parseModelJson(text) {
  const clean = String(text || "").replace(/```json|```/gi, "").trim();
  if (!clean) return null;
  try {
    return JSON.parse(clean);
  } catch {
    const s = clean.indexOf("{");
    const e = clean.lastIndexOf("}");
    if (s >= 0 && e > s) {
      try { return JSON.parse(clean.slice(s, e + 1)); } catch { return null; }
    }
    return null;
  }
}

function fallbackDietPlan({ goal = "Maintenance", budget = 500 } = {}) {
  const isLowBudget = budget < 300;
  const byGoal = {
    "Fat Loss": { calories: "1800", breakfast: "Vegetable poha + tea", lunch: "Dal rice + salad", dinner: isLowBudget ? "Roti + soya chunks + salad" : "Roti + paneer curry + salad", snacks: "Fruit + roasted chana", cost: isLowBudget ? "₹150" : "₹250" },
    "Muscle Gain": { calories: "2300", breakfast: "Oats + milk + banana", lunch: "Rajma rice + curd + salad", dinner: isLowBudget ? "Chapati + egg bhurji + dal" : "Chapati + chicken/paneer + dal", snacks: "Peanuts + buttermilk", cost: isLowBudget ? "₹200" : "₹350" },
    Maintenance: { calories: "2000", breakfast: "Idli + sambar", lunch: "Roti + sabzi + dal + salad", dinner: isLowBudget ? "Jeera rice + egg curry" : "Jeera rice + fish/paneer curry", snacks: "Nuts + fruit", cost: isLowBudget ? "₹180" : "₹300" },
  };
  const base = byGoal[goal] || byGoal.Maintenance;
  return Object.fromEntries(
    DAYS.map((d) => [d, { breakfast: base.breakfast, lunch: base.lunch, dinner: base.dinner, snacks: base.snacks, calories: `${base.calories} kcal`, cost: base.cost }])
  );
}

function normalizeDietPayload(parsed, input) {
  if (!parsed || typeof parsed !== "object") return fallbackDietPlan(input);
  const hasDays = DAYS.some((d) => parsed[d] || parsed[d.toLowerCase()]);
  if (hasDays) {
    return Object.fromEntries(DAYS.map((d) => [d, parsed[d] || parsed[d.toLowerCase()] || {}]));
  }
  const nested = [parsed.diet, parsed.plan, parsed.diet_plan, parsed.weekly_plan, parsed.weekly_schedule, parsed.days].filter(Boolean);
  for (const c of nested) {
    const r = normalizeDietPayload(c, input);
    if (DAYS.filter((d) => r[d] && Object.keys(r[d]).length > 0).length >= 5) return r;
  }
  return fallbackDietPlan(input);
}

// ── Shared AI generator ───────────────────────────────────────────────────────

async function generateDiet(input) {
  if (!process.env.API_KEY) return { diet: fallbackDietPlan(input), source: "fallback" };

  const { age, weight, height, goal, budget } = input;
  const prompt = `
You are an Indian nutritionist.
Create a 7-day Indian diet plan in JSON format.
Details:
Age: ${age}
Weight: ${weight}
Height: ${height}
Goal: ${goal}
Daily Budget: ₹${budget || 500}
Return ONLY valid JSON with day names as keys (Sunday, Monday, ...).
Each day must have: breakfast, lunch, dinner, snacks, calories, and cost.
The "cost" key must represent the estimated daily cost in ₹.
IMPORTANT: The total daily cost MUST be under ₹${budget || 500}. Replace expensive items (like chicken, premium nuts, exotic fruits) with cheaper alternatives (like soya, eggs, peanuts, seasonal veggies) if the budget requires it.
Include both vegetarian and non-vegetarian options each day.
`.trim();

  for (const modelName of MODEL_CHAIN) {
    try {
      console.log(`[generateDiet] Trying model: ${modelName}`);
      const model = ai.getGenerativeModel({ model: modelName });
      const result = await withTimeout(model.generateContent(prompt), 30000);
      const text = result.response.text();
      const parsed = parseModelJson(text);
      const diet = normalizeDietPayload(parsed, input);
      console.log(`[generateDiet] ✅ Success with model: ${modelName}`);
      return { diet, source: "ai", model: modelName };
    } catch (err) {
      const msg = String(err?.message || "");
      const isSkippable = msg.includes("429") || msg.includes("503") || msg.includes("quota") || msg.includes("timed out");
      console.warn(`[generateDiet] ⚠️ Model ${modelName} failed (${isSkippable ? "skipping" : "fatal"}): ${msg.slice(0, 120)}`);
      if (!isSkippable) break; // Don't try next model for auth/404 errors
    }
  }

  console.error("[generateDiet] All models failed — using fallback diet.");
  return { diet: fallbackDietPlan(input), source: "fallback" };
}

// ── Controllers ───────────────────────────────────────────────────────────────

/**
 * POST /diet-plan
 * Returns JSON diet plan.
 */
export async function getDietPlan(req, res) {
  const input = req.body || {};
  try {
    const { diet, source } = await generateDiet(input);
    return res.json({ diet, source });
  } catch (err) {
    console.error("[getDietPlan] Unexpected error:", err);
    return res.json({ diet: fallbackDietPlan(input), source: "fallback" });
  }
}

/**
 * POST /diet-plan-pdf
 * Generates a diet plan and streams a PDF response.
 */
export async function getDietPlanPdf(req, res) {
  const input = req.body || {};
  try {
    const { diet } = await generateDiet(input);
    const pdfBuffer = await generateDietPDF(diet, input);

    res.set({
      "Content-Type": "application/pdf",
      "Content-Disposition": 'attachment; filename="diet-plan.pdf"',
      "Content-Length": pdfBuffer.length,
    });
    return res.send(pdfBuffer);
  } catch (err) {
    console.error("[getDietPlanPdf] Error:", err);

    try {
      const fallbackDiet = fallbackDietPlan(input);
      const pdfBuffer = await generateDietPDF(fallbackDiet, input);
      res.set({
        "Content-Type": "application/pdf",
        "Content-Disposition": 'attachment; filename="diet-plan.pdf"',
        "Content-Length": pdfBuffer.length,
      });
      return res.send(pdfBuffer);
    } catch (pdfErr) {
      console.error("[getDietPlanPdf] Fallback PDF failed:", pdfErr);
      return res.status(500).json({ error: "Failed to generate PDF." });
    }
  }
}
