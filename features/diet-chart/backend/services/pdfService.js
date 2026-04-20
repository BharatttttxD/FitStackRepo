import puppeteer from "puppeteer";

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

/**
 * Build safe HTML cell content from a meal value.
 * Handles strings, arrays, and objects returned by the AI.
 */
function mealHtml(val) {
  if (!val) return "<em style='color:#888'>—</em>";
  if (typeof val === "string") return val;
  if (Array.isArray(val)) return val.join(", ");
  if (typeof val === "object") {
    if (Array.isArray(val.items)) return val.items.join(", ");
    if (val.description) return val.description;
    if (val.meal) return val.meal;
    return Object.values(val).filter(Boolean).join(", ");
  }
  return String(val);
}

/**
 * Extract calorie string from a day object.
 */
function calStr(dayObj) {
  const cands = [
    dayObj.calories, dayObj.totalCalories, dayObj.total_calories,
    dayObj.caloriesPerDay, dayObj.calorie, dayObj.kcal,
  ];
  for (const c of cands) {
    if (c == null) continue;
    const cleaned = String(c).replace(/[^0-9~\-–,]/g, "").trim();
    if (cleaned) return `${cleaned} kcal`;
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

/**
 * Build the full HTML document for the PDF.
 */
function buildHtml(diet, meta) {
  const { age = "—", weight = "—", height = "—", goal = "General" } = meta || {};
  const generatedAt = new Date().toLocaleDateString("en-IN", {
    day: "numeric", month: "long", year: "numeric",
  });

  const rows = DAYS.map((day) => {
    const d = diet?.[day] ?? diet?.[day.toLowerCase()] ?? {};
    const breakfast = d.breakfast ?? d.Breakfast ?? d.morning ?? "";
    const lunch     = d.lunch     ?? d.Lunch     ?? d.afternoon ?? "";
    const dinner    = d.dinner    ?? d.Dinner    ?? d.evening   ?? "";
    const snacks    = d.snacks    ?? d.Snacks    ?? d.snack     ?? d.eveningSnack ?? "";

    return `
      <tr>
        <td class="day-col"><strong>${day}</strong></td>
        <td>${mealHtml(breakfast)}</td>
        <td>${mealHtml(lunch)}</td>
        <td>${mealHtml(dinner)}</td>
        <td>${mealHtml(snacks)}</td>
        <td class="cal-col"><span class="cal-badge">${calStr(d)}</span></td>
        <td class="cal-col"><span class="cal-badge" style="color: #60a5fa; background: rgba(96,165,250,.12); border-color: rgba(96,165,250,.25);">${costStr(d)}</span></td>
      </tr>`;
  }).join("");

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    font-family: 'Segoe UI', Arial, sans-serif;
    background: #0d1117;
    color: #e6edf3;
    padding: 36px 40px;
    font-size: 13px;
    line-height: 1.6;
  }

  /* ── Header ── */
  .header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 28px;
    padding-bottom: 20px;
    border-bottom: 1px solid #30363d;
  }
  .brand {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .brand-icon {
    width: 42px; height: 42px;
    background: linear-gradient(135deg, #10b981, #059669);
    border-radius: 12px;
    display: flex; align-items: center; justify-content: center;
    font-size: 20px;
  }
  .brand-name  { font-size: 20px; font-weight: 800; color: #e6edf3; letter-spacing: -0.03em; }
  .brand-sub   { font-size: 11px; color: #8b949e; margin-top: 1px; }
  .header-right { text-align: right; }
  .header-right .date { font-size: 11px; color: #8b949e; }
  .header-right .goal-badge {
    display: inline-block;
    margin-top: 6px;
    padding: 4px 14px;
    background: rgba(16,185,129,.15);
    border: 1px solid rgba(16,185,129,.35);
    border-radius: 999px;
    font-size: 11px;
    font-weight: 700;
    color: #34d399;
    letter-spacing: 0.05em;
  }

  /* ── Stats strip ── */
  .stats {
    display: flex;
    gap: 12px;
    margin-bottom: 24px;
  }
  .stat {
    flex: 1;
    background: #161b22;
    border: 1px solid #30363d;
    border-radius: 10px;
    padding: 12px 16px;
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .stat-icon {
    width: 34px; height: 34px;
    border-radius: 8px;
    display: flex; align-items: center; justify-content: center;
    font-size: 16px;
    flex-shrink: 0;
  }
  .s-green  { background: rgba(16,185,129,.12); border: 1px solid rgba(16,185,129,.25); }
  .s-blue   { background: rgba(96,165,250,.12); border: 1px solid rgba(96,165,250,.25); }
  .s-purple { background: rgba(167,139,250,.12); border: 1px solid rgba(167,139,250,.25); }
  .s-warn   { background: rgba(245,158,11,.12); border: 1px solid rgba(245,158,11,.25); }
  .stat-val { font-size: 15px; font-weight: 800; color: #e6edf3; }
  .stat-lbl { font-size: 10px; color: #8b949e; font-weight: 500; }

  /* ── User info ── */
  .user-info {
    background: #161b22;
    border: 1px solid #30363d;
    border-radius: 10px;
    padding: 14px 20px;
    margin-bottom: 24px;
    display: flex;
    gap: 32px;
    font-size: 13px;
  }
  .user-info span { color: #8b949e; }
  .user-info strong { color: #e6edf3; }

  /* ── Title ── */
  .section-title {
    font-size: 18px;
    font-weight: 800;
    color: #e6edf3;
    margin-bottom: 14px;
    letter-spacing: -0.02em;
  }
  .section-title small {
    font-size: 12px;
    font-weight: 500;
    color: #8b949e;
    margin-left: 8px;
    letter-spacing: 0;
  }

  /* ── Table ── */
  table {
    width: 100%;
    border-collapse: collapse;
    border-radius: 12px;
    overflow: hidden;
    border: 1px solid #30363d;
  }
  thead tr {
    background: #161b22;
  }
  thead th {
    padding: 12px 14px;
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: #8b949e;
    text-align: left;
    border-bottom: 1px solid #30363d;
  }
  thead th:first-child { color: #34d399; }

  tbody tr {
    border-bottom: 1px solid #21262d;
    transition: background 0.15s;
  }
  tbody tr:last-child { border-bottom: none; }
  tbody tr:nth-child(even) { background: rgba(255,255,255,0.018); }

  td {
    padding: 13px 14px;
    vertical-align: top;
    color: #c9d1d9;
    font-size: 12.5px;
    line-height: 1.6;
  }
  .day-col { min-width: 90px; }
  .day-col strong { font-size: 13px; font-weight: 700; color: #e6edf3; }
  .cal-col { white-space: nowrap; }
  .cal-badge {
    display: inline-block;
    padding: 4px 10px;
    background: rgba(16,185,129,.12);
    border: 1px solid rgba(16,185,129,.25);
    border-radius: 999px;
    font-size: 11px;
    font-weight: 700;
    color: #34d399;
  }

  /* ── Footer ── */
  .footer {
    margin-top: 28px;
    padding-top: 16px;
    border-top: 1px solid #30363d;
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 11px;
    color: #8b949e;
  }
  .footer-brand { font-weight: 700; color: #34d399; }
</style>
</head>
<body>

  <!-- Header -->
  <div class="header">
    <div class="brand">
      <div class="brand-icon">🥗</div>
      <div>
        <div class="brand-name">FitStack AI</div>
        <div class="brand-sub">Personalized Nutrition Plan</div>
      </div>
    </div>
    <div class="header-right">
      <div class="date">Generated on ${generatedAt}</div>
      <div class="goal-badge">🎯 ${goal}</div>
    </div>
  </div>

  <!-- Stats -->
  <div class="stats">
    <div class="stat">
      <div class="stat-icon s-green">📅</div>
      <div><div class="stat-val">7 Days</div><div class="stat-lbl">Duration</div></div>
    </div>
    <div class="stat">
      <div class="stat-icon s-blue">🎂</div>
      <div><div class="stat-val">${age} yrs</div><div class="stat-lbl">Age</div></div>
    </div>
    <div class="stat">
      <div class="stat-icon s-purple">⚖️</div>
      <div><div class="stat-val">${weight} kg</div><div class="stat-lbl">Weight</div></div>
    </div>
    <div class="stat">
      <div class="stat-icon s-warn">📏</div>
      <div><div class="stat-val">${height} cm</div><div class="stat-lbl">Height</div></div>
    </div>
    <div class="stat">
      <div class="stat-icon s-green" style="color: #eab308; background: rgba(234,179,8,0.12); border-color: rgba(234,179,8,0.25);">💰</div>
      <div><div class="stat-val">₹${meta?.budget || "—"}</div><div class="stat-lbl">Budget/day</div></div>
    </div>
  </div>

  <!-- Title -->
  <div class="section-title">
    Your 7-Day Indian Diet Chart
    <small>4 meals/day · Personalised for ${goal}</small>
  </div>

  <!-- Diet Table -->
  <table>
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
    <tbody>${rows}</tbody>
  </table>

  <!-- Footer -->
  <div class="footer">
    <div>🔒 This plan is AI-generated for informational purposes only. Consult a nutritionist for medical advice.</div>
    <div class="footer-brand">FitStack AI</div>
  </div>

</body>
</html>`;
}

/**
 * Generate a PDF buffer from a structured diet object + optional user meta.
 * Uses puppeteer to render a rich dark-themed HTML page.
 *
 * @param {object} diet - Weekly diet object keyed by day name.
 * @param {object} [meta] - User details { age, weight, height, goal }
 * @returns {Promise<Buffer>} PDF as a Node.js Buffer
 */
export async function generateDietPDF(diet, meta = {}) {
  const html = buildHtml(diet, meta);

  const browser = await puppeteer.launch({
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });

  try {
    const page = await browser.newPage();
    await page.setContent(html, { waitUntil: "domcontentloaded" });

    const pdfBuffer = await page.pdf({
      format: "A4",
      printBackground: true,
      margin: { top: "0", right: "0", bottom: "0", left: "0" },
    });

    return pdfBuffer;
  } finally {
    await browser.close();
  }
}
