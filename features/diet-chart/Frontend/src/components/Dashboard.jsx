import { useState } from "react";
import DietForm  from "./DietForm";
import DietTable from "./DietTable";
import { generateDietPlan } from "../api/dietPlan";
import "../styles/Dashboard.css";

export default function Dashboard() {
  const [diet,    setDiet]    = useState(null);
  const [meta,    setMeta]    = useState(null);
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState(null);

  const handleGenerate = async (formData) => {
    setLoading(true);
    setError(null);
    setDiet(null);

    try {
      const res = await generateDietPlan(formData);
      const hasAnyDayData = Object.values(res.diet || {}).some(
        (day) => day && typeof day === "object" && Object.keys(day).length > 0
      );
      if (!hasAnyDayData) {
        throw new Error("Could not parse diet plan from API response.");
      }
      setDiet(res.diet);
      setMeta(formData);
    } catch (err) {
      const msg =
        err.response?.data?.error ||
        err.message ||
        "Something went wrong. Please try again.";
      setError(msg);
      window.alert(`Failed to generate diet plan: ${msg}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard">
      {/* ── Left panel: form ── */}
      <aside className="dashboard__left">
        <DietForm onGenerate={handleGenerate} loading={loading} />
      </aside>

      {/* ── Right panel: result ── */}
      <main className="dashboard__right">

        {/* Error */}
        {error && (
          <div className="dashboard__error">
            <span className="dashboard__error-icon">⚠️</span>
            <div>
              <p className="dashboard__error-title">Failed to generate diet plan</p>
              <p className="dashboard__error-msg">{error}</p>
            </div>
          </div>
        )}

        {/* Loading or result */}
        {(loading || diet) ? (
          <DietTable diet={diet} meta={meta} loading={loading} />
        ) : !error ? (
          <div className="dashboard__empty">
            <div className="dashboard__empty-icon">🥗</div>
            <h2 className="dashboard__empty-title">Your AI Diet Plan</h2>
            <p className="dashboard__empty-sub">
              Fill in your details on the left and click "Generate Diet Plan" to get a personalised 7-day Indian meal plan.
            </p>
            <div className="dashboard__empty-chips">
              {["🔥 Fat Loss", "💪 Muscle Gain", "⚖️ Maintenance", "🇮🇳 Indian Meals", "📅 7 Days"].map((c) => (
                <span key={c} className="dashboard__empty-chip">{c}</span>
              ))}
            </div>
          </div>
        ) : null}
      </main>
    </div>
  );
}
