import { useNavigate } from "react-router-dom";
import "../styles/Solution.css";
import useInView from "../hooks/useInView";

/* ── SVG Icons ─── */
const icons = {
  BMI: (

    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="#10b981"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      width="20"
      height="20"
    >
      {/* Scale base */}
      <rect x="3" y="10" width="18" height="10" rx="2" />

      {/* Meter arc */}
      <path d="M6 10a6 6 0 0 1 12 0" />

      {/* Needle */}
      <line x1="12" y1="10" x2="15" y2="7" />

      {/* Center dot */}
      <circle cx="12" cy="10" r="1" />
    </svg>


  ),
  diet: (
    <svg viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" width="20" height="20">
      <line x1="8" y1="6" x2="21" y2="6" /><line x1="8" y1="12" x2="21" y2="12" />
      <line x1="8" y1="18" x2="21" y2="18" /><line x1="3" y1="6" x2="3.01" y2="6" />
      <line x1="3" y1="12" x2="3.01" y2="12" /><line x1="3" y1="18" x2="3.01" y2="18" />
    </svg>
  ),
  calorie: (
    <svg viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" width="20" height="20">
      <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
    </svg>
  ),

  workout: (
    <svg viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" width="20" height="20">
      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
    </svg>
  ),
  progress: (
    <svg viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" width="20" height="20">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  ),
  sleep: (
    <svg viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" width="20" height="20">
      <circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" />
    </svg>
  ),
};

const FEATURES = [
  { icon: icons.BMI, title: "BMI Calculator", desc: "Calculate your body mass index based on height and weight." },
  { icon: icons.diet, title: "Personalized AI Diet Plan", desc: "Tailored meal plans based on your preferences and goals." },
  { icon: icons.calorie, title: "Calorie Tracking", desc: "Monitor daily intake and burn with smart insights." },

  { icon: icons.workout, title: "Workout Plans", desc: "Structured programs crafted for every fitness level." },
  { icon: icons.progress, title: "Progress Tracking", desc: "Visual dashboards to measure and celebrate your growth." },
  { icon: icons.sleep, title: "Recovery & Sleep", desc: "Optimize rest cycles for peak daily performance." },
];

export default function Solution() {
  const [secRef, secVis] = useInView();
  const navigate = useNavigate();

  const handleClick = (title) => {
    switch (title) {
      case "BMI Calculator":
        navigate("/bmi");
        break;
      case "Personalized AI Diet Plan":
        navigate("/diet-chart");
        break;
      case "Calorie Tracking":
        navigate("/calorie-tracking");
        break;
      case "Workout Plans":
        navigate("/workout");
        break;
      case "Progress Tracking":
        navigate("/progress");
        break;
      case "Recovery & Sleep":
        navigate("/recovery-sleep");
        break;
      default:
        alert(`${title} feature coming soon`);
    }
  };

  return (
    <section className="solution" id="solution" ref={secRef}>
      <div className="solution__inner">

        {/* Header */}
        <div className={`section-header inview ${secVis ? "visible" : ""}`}>
          <span className="section-tag">The Solution</span>
          <h2 className="section-title">The FitStack Solution</h2>
          <p className="section-subtitle">
            A comprehensive ecosystem designed to cover every aspect of your fitness journey.
          </p>
        </div>

        {/* Feature grid */}
        <div className="solution__grid">
          {FEATURES.map((f, i) => (
            <div
              key={f.title}
              className={`solution__card inview ${secVis ? "visible" : ""}`}
              style={{ transitionDelay: `${i * 80 + 150}ms` }}
              onClick={() => handleClick(f.title)}
            >
              <div className="solution__icon">{f.icon}</div>
              <h3 className="solution__card-title">{f.title}</h3>
              <p className="solution__card-desc">{f.desc}</p>
            </div>
          ))}
        </div>

        {/* CTA Banner */}
        <div className={`solution__cta inview ${secVis ? "visible" : ""}`} style={{ transitionDelay: "680ms" }}>
          <div>
            <h3 className="solution__cta-title">One platform. Every goal. Zero friction.</h3>
            <p className="solution__cta-desc">Start your FitStack journey and never juggle apps again.</p>
          </div>
          <button className="solution__cta-btn">Get Started Free →</button>
        </div>
      </div>
    </section>
  );
}