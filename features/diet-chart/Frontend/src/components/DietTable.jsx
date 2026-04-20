import { useState } from "react";
import "../styles/DietTable.css";
import { downloadDietPdf } from "../api/dietPlan";

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

/* ── Helpers ─────────────────────────────────── */

/** Canonicalize diet data into exactly 7 rows (Sunday -> Saturday). */
function normaliseDiet(raw) {
  const dayMap = extractDayMap(raw);
  return DAYS.map((d) => ({ day: d, ...(dayMap[d] || {}) }));
}

function canonicalDayFromString(v) {
  if (!v) return null;
  const norm = String(v).toLowerCase();
  return DAYS.find((d) => d.toLowerCase() === norm) || null;
}

function tryParseJsonString(value) {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (!trimmed) return null;
  try {
    return JSON.parse(trimmed);
  } catch {
    return null;
  }
}

function unwrapDietPayload(raw, depth = 0) {
  if (!raw || depth > 5) return raw;

  // If backend/model returned a JSON string, parse and continue.
  const parsed = tryParseJsonString(raw);
  if (parsed) return unwrapDietPayload(parsed, depth + 1);

  if (typeof raw === "object" && !Array.isArray(raw)) {
    // Common wrapper keys from AI/backend responses.
    const wrappers = [
      "diet",
      "diet_plan",
      "plan",
      "weekly_plan",
      "weeklyPlan",
      "week",
      "data",
      "result",
    ];
    for (const key of wrappers) {
      if (raw[key] !== undefined && raw[key] !== null) {
        return unwrapDietPayload(raw[key], depth + 1);
      }
    }
  }

  return raw;
}

/** Extract a map of { [DayName]: rowObject } from multiple possible shapes. */
function extractDayMap(raw) {
  raw = unwrapDietPayload(raw);
  const map = {};
  if (!raw) return map;

  // Shape: { Sunday: {...}, Monday: {...}, ... }
  if (typeof raw === "object" && !Array.isArray(raw)) {
    const hasDayKeys = DAYS.some((d) => raw[d] || raw[d.toLowerCase()]);
    if (hasDayKeys) {
      for (const d of DAYS) {
        map[d] = raw[d] || raw[d.toLowerCase()] || {};
      }
      return map;
    }

    // Shape wrappers: { days: [...] } / { weeklyPlan: [...] } / { week: [...] }
    const arr =
      Array.isArray(raw.days) ? raw.days :
      Array.isArray(raw.weeklyPlan) ? raw.weeklyPlan :
      Array.isArray(raw.week) ? raw.week :
      null;

    if (arr) {
      for (const item of arr) {
        if (!item) continue;
        // item is { day: 'Sunday', ...mealFields }
        const direct = item.day ?? item.dayName ?? item.name;
        const canonical = canonicalDayFromString(direct);
        if (canonical) map[canonical] = item;
        // item is { Sunday: {...} }
        for (const d of DAYS) {
          if (item[d]) map[d] = item[d];
        }
      }
      return map;
    }

    // Shape: { monday: {...}, tuesday: {...}, ... }
    const hasLowerDayKeys = DAYS.some((d) => raw[d.toLowerCase()]);
    if (hasLowerDayKeys) {
      for (const d of DAYS) {
        map[d] = raw[d.toLowerCase()] || raw[d] || {};
      }
      return map;
    }
  }

  // Shape: flat array of day rows
  if (Array.isArray(raw)) {
    for (const item of raw) {
      if (!item) continue;
      const direct = item.day ?? item.dayName ?? item.name;
      const canonical = canonicalDayFromString(direct);
      if (canonical) map[canonical] = item;
      for (const d of DAYS) {
        if (item[d]) map[d] = item[d];
      }
    }
  }

  return map;
}

/** Extract a readable string from a meal field regardless of type. */
function mealStr(val) {
  if (!val) return "—";
  if (typeof val === "string") return val;
  if (Array.isArray(val))     return val.join(", ");
  if (typeof val === "object") {
    // { items: [...], description: "...", ... }
    if (Array.isArray(val.items))   return val.items.join(", ");
    if (val.description)            return val.description;
    if (val.meal)                   return val.meal;
    return Object.values(val).filter(Boolean).join(", ");
  }
  return String(val);
}

/** Split a meal string into individual items for bullet display. */
function mealItems(val) {
  const s = mealStr(val);
  if (s === "—") return ["—"];
  // split by comma / semicolon / newline
  return s.split(/[,;\n]+/).map((x) => x.trim()).filter(Boolean);
}

/** Extract calorie value from various shapes. */
function calStr(dayObj) {
  const cands = [
    dayObj.calories, dayObj.totalCalories, dayObj.total_calories,
    dayObj.caloriesPerDay, dayObj.calorie, dayObj.kcal,
  ];
  for (const c of cands) {
    if (c === undefined || c === null) continue;
    const cleaned = String(c).replace(/[^0-9~\-–,]/g, "").trim();
    if (!cleaned) return "—";
    return cleaned + " kcal";
  }
  return "—";
}

/** Extract cost value from various shapes. */
function costStr(dayObj) {
  const cands = [
    dayObj.cost, dayObj.totalCost, dayObj.dailyCost, dayObj.price, dayObj.estimatedCost
  ];
  for (const c of cands) {
    if (c === undefined || c === null) continue;
    const cleaned = String(c).replace(/[^0-9]/g, "").trim();
    if (!cleaned) return "—";
    return "₹" + cleaned;
  }
  return "—";
}

/* ── Skeleton ────────────────────────────────── */
function Skeleton() {
  return (
    <div className="skeleton-section">
      <p style={{ margin: "0 0 14px", color: "var(--text-secondary)", fontWeight: 700, fontSize: 13 }}>
        Generating...
      </p>
      <div className="skeleton-header">
        <div className="skeleton-bar skeleton-title" />
        <div className="skeleton-bar skeleton-sub" />
      </div>
      <div className="skeleton-stats">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="skeleton-bar skeleton-stat" />
        ))}
      </div>
      <div className="skeleton-table-wrap">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="skeleton-row">
            {[...Array(6)].map((_, j) => (
              <div key={j} className="skeleton-bar skeleton-cell" />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Main component ──────────────────────────── */
export default function DietTable({ diet, meta, loading }) {
  const [pdfLoading, setPdfLoading] = useState(false);
  const [toast,      setToast]      = useState(null); // { type: 'success'|'error', msg }

  const showToast = (type, msg) => {
    setToast({ type, msg });
    setTimeout(() => setToast(null), 4000);
  };

  const handleDownloadPdf = async () => {
    if (!meta) return;
    setPdfLoading(true);
    try {
      await downloadDietPdf(meta);
      showToast("success", "PDF downloaded successfully!");
    } catch (err) {
      console.error(err);
      showToast("error", "Failed to generate PDF. Please try again.");
    } finally {
      setPdfLoading(false);
    }
  };

  if (loading) return <Skeleton />;
  if (!diet)   return null;

  const rows = normaliseDiet(diet);
  const todayDayName = DAYS[new Date().getDay()];

  /* Compute avg calories for stats strip */
  const calNums = rows
    .map((r) => parseInt(calStr(r).replace(/\D/g, ""), 10))
    .filter((n) => !isNaN(n));
  const avgCal  = calNums.length ? Math.round(calNums.reduce((a, b) => a + b, 0) / calNums.length) : null;

  return (
    <div className="diet-table-section">
      {/* Toast notification */}
      {toast && (
        <div className={`pdf-toast pdf-toast--${toast.type}`}>
          <span>{toast.type === "success" ? "✅" : "❌"}</span>
          {toast.msg}
        </div>
      )}

      {/* Header */}
      <div className="diet-result__header">
        <div className="diet-result__titles">
          <p className="diet-result__label">
            <span className="diet-result__label-dot" />
            AI Generated Plan
          </p>
          <h2 className="diet-result__title">Your 7-Day Diet Chart</h2>
          <p className="diet-result__sub">
            Personalised Indian meal plan for&nbsp;
            <strong style={{ color: "var(--text-primary)" }}>{meta?.goal ?? "your goal"}</strong>
            {meta ? ` · Age ${meta.age} · ${meta.weight}kg · ${meta.height}cm · Budget ₹${meta.budget}/day` : ""}
          </p>
        </div>

        {/* Download PDF Button */}
        <button
          id="download-pdf-btn"
          className="btn-download-pdf"
          onClick={handleDownloadPdf}
          disabled={pdfLoading}
          title="Download your personalised diet plan as PDF"
        >
          {pdfLoading ? (
            <>
              <span className="btn-pdf-spinner" />
              Generating PDF...
            </>
          ) : (
            <>
              <span className="btn-pdf-icon">⬇</span>
              Download PDF
            </>
          )}
        </button>
      </div>

      {/* Stats strip */}
      <div className="diet-stats">
        <div className="diet-stat">
          <div className="diet-stat__icon diet-stat__icon--green">📅</div>
          <div>
            <p className="diet-stat__val">{rows.length} Days</p>
            <p className="diet-stat__lbl">Duration</p>
          </div>
        </div>
        <div className="diet-stat">
          <div className="diet-stat__icon diet-stat__icon--blue">🔥</div>
          <div>
            <p className="diet-stat__val">{avgCal ? `~${avgCal}` : "—"}</p>
            <p className="diet-stat__lbl">Avg kcal/day</p>
          </div>
        </div>
        <div className="diet-stat">
          <div className="diet-stat__icon diet-stat__icon--green" style={{ background: "rgba(234,179,8,0.12)", color: "#eab308" }}>💰</div>
          <div>
            <p className="diet-stat__val">₹{meta?.budget || "—"}</p>
            <p className="diet-stat__lbl">Daily Budget</p>
          </div>
        </div>
        <div className="diet-stat">
          <div className="diet-stat__icon diet-stat__icon--purple">🍽️</div>
          <div>
            <p className="diet-stat__val">4 Meals</p>
            <p className="diet-stat__lbl">Per Day</p>
          </div>
        </div>
        <div className="diet-stat">
          <div className="diet-stat__icon diet-stat__icon--warn">🇮🇳</div>
          <div>
            <p className="diet-stat__val">Indian</p>
            <p className="diet-stat__lbl">Cuisine</p>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="diet-table-wrap">
        <div className="diet-table-scroll">
          <table className="diet-table">
            <thead>
              <tr>
                <th>Day</th>
                <th>Breakfast</th>
                <th>Lunch</th>
                <th>Dinner</th>
                <th>Snacks</th>
                <th>Calories</th>
                <th>Cost</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => {
                const name = row.day;
                const isToday = name === todayDayName;

                const breakfast = row.breakfast ?? row.Breakfast ?? row.morning ?? "";
                const lunch     = row.lunch     ?? row.Lunch     ?? row.afternoon ?? "";
                const dinner    = row.dinner    ?? row.Dinner    ?? row.evening ?? "";
                const snacks    = row.snacks    ?? row.Snacks    ?? row.snack ?? row.eveningSnack ?? "";

                return (
                  <tr key={name} className={isToday ? "row-today" : ""}>
                    {/* Day */}
                    <td>
                      <div className="day-cell">
                        <span className="day-cell__name">{name}</span>
                        {isToday && (
                          <span style={{
                            fontSize: 10, fontWeight: 700, color: "var(--accent-light)",
                            background: "var(--accent-dim)", padding: "2px 8px",
                            borderRadius: "999px", width: "fit-content", marginTop: 2,
                          }}>
                            TODAY
                          </span>
                        )}
                      </div>
                    </td>

                    {/* Meals */}
                    {[breakfast, lunch, dinner, snacks].map((meal, mi) => (
                      <td key={mi}>
                        <div className="meal-cell">
                          {mealItems(meal).map((item, ii) => (
                            <div key={ii} className="meal-item">{item}</div>
                          ))}
                        </div>
                      </td>
                    ))}

                    {/* Calories */}
                    <td>
                      <div className="cal-cell">
                        <span className="cal-badge">{calStr(row)}</span>
                      </div>
                    </td>
                    
                    {/* Cost */}
                    <td>
                      <div className="cal-cell">
                        <span className="cal-badge" style={{ color: "#60a5fa", background: "rgba(96,165,250,.12)", borderColor: "rgba(96,165,250,.25)" }}>
                          {costStr(row)}
                        </span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
