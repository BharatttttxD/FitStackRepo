import { useState } from "react";
import "../styles/DietForm.css";

const GOALS = [
  { value: "Fat Loss",      icon: "🔥", desc: "Reduce body fat with calorie deficit" },
  { value: "Muscle Gain",   icon: "💪", desc: "Build muscle with protein-rich meals" },
  { value: "Maintenance",   icon: "⚖️", desc: "Maintain current weight and energy" },
];

const DEFAULT = { age: "", weight: "", height: "", budget: "", goal: "Fat Loss" }; 

export default function DietForm({ onGenerate, loading }) {
  const [form,   setForm]   = useState(DEFAULT);
  const [errors, setErrors] = useState({});

  const set = (field) => (e) => {
    setForm((p) => ({ ...p, [field]: e.target.value }));
    if (errors[field]) setErrors((p) => ({ ...p, [field]: null }));
  };

  const validate = () => {
    const e = {};
    if (!form.age   || +form.age   <= 0 || +form.age   > 120) e.age    = "Enter a valid age (1–120).";
    if (!form.weight|| +form.weight<= 0 || +form.weight > 300) e.weight = "Enter a valid weight (kg).";
    if (!form.height|| +form.height<= 0 || +form.height > 300) e.height = "Enter a valid height (cm).";
    if (!form.budget|| +form.budget<= 0) e.budget = "Enter a valid daily budget (₹).";
    return e;
  };

  const handleSubmit = () => {
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    onGenerate({ age: +form.age, weight: +form.weight, height: +form.height, budget: +form.budget, goal: form.goal });
  };

  return (
    <div className="diet-form-panel">
      {/* Header */}
      <div className="form-panel__header">
        <p className="form-panel__title">
          <span className="form-panel__title-icon">✨</span>
          Generate Your Diet Plan
        </p>
        <p className="form-panel__sub">
          Enter your details and get a personalized 7-day Indian diet plan powered by Gemini AI.
        </p>
      </div>

      {/* Form body */}
      <div className="diet-form">

        {/* Age + Weight row */}
        <div className="form-row">
          <div className="fg">
            <label className="form-label">
              <span className="form-label-icon">🎂</span> Age
            </label>
            <input
              className="form-input"
              type="number"
              placeholder="e.g. 25"
              min="1" max="120"
              value={form.age}
              onChange={set("age")}
            />
            {errors.age && <p style={{ fontSize: 11, color: "var(--danger)", marginTop: 3 }}>{errors.age}</p>}
          </div>

          <div className="fg">
            <label className="form-label">
              <span className="form-label-icon">⚖️</span> Weight (kg)
            </label>
            <input
              className="form-input"
              type="number"
              placeholder="e.g. 70"
              min="1"
              value={form.weight}
              onChange={set("weight")}
            />
            {errors.weight && <p style={{ fontSize: 11, color: "var(--danger)", marginTop: 3 }}>{errors.weight}</p>}
          </div>
        </div>

        {/* Height + Budget row */}
        <div className="form-row">
          <div className="fg">
            <label className="form-label">
              <span className="form-label-icon">📏</span> Height (cm)
            </label>
            <input
              className="form-input"
              type="number"
              placeholder="e.g. 175"
              min="1"
              value={form.height}
              onChange={set("height")}
            />
            {errors.height && <p style={{ fontSize: 11, color: "var(--danger)", marginTop: 3 }}>{errors.height}</p>}
          </div>

          <div className="fg">
            <label className="form-label">
              <span className="form-label-icon">💰</span> Budget (₹/day)
            </label>
            <input
              className="form-input"
              type="number"
              placeholder="e.g. 250"
              min="1"
              value={form.budget}
              onChange={set("budget")}
            />
            {errors.budget && <p style={{ fontSize: 11, color: "var(--danger)", marginTop: 3 }}>{errors.budget}</p>}
          </div>
        </div>

        {/* Goal selector */}
        <div className="fg">
          <label className="form-label">
            <span className="form-label-icon">🎯</span> Your Goal
          </label>
          <div className="goal-cards">
            {GOALS.map((g) => (
              <div
                key={g.value}
                className={`goal-card ${form.goal === g.value ? "selected" : ""}`}
                onClick={() => setForm((p) => ({ ...p, goal: g.value }))}
              >
                <div className="goal-card__icon">{g.icon}</div>
                <div>
                  <p className="goal-card__label">{g.value}</p>
                  <p className="goal-card__desc">{g.desc}</p>
                </div>
                <div className="goal-card__check">✓</div>
              </div>
            ))}
          </div>
        </div>

        {/* Submit */}
        <button
          className="btn-generate"
          onClick={handleSubmit}
          disabled={loading}
        >
          {loading ? (
            <>
              <span className="btn-spinner" />
              Generating...
            </>
          ) : (
            <>
              ✨ Generate Diet Plan
            </>
          )}
        </button>
      </div>

      {/* Disclaimer */}
      <div className="form-disclaimer">
        🔒 Your data is used only to generate your plan and is not stored anywhere.
      </div>
    </div>
  );
}
