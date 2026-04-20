import { useEffect, useState, useRef } from "react";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, ReferenceLine, Dot,
} from "recharts";

// ============================================================
//  BmiTrend.jsx — Full-Screen Futuristic HUD Overlay
//  Fetches ALL saved BMI data for the current user from MongoDB
//  and renders a cyberpunk Neon-Grid trend analysis panel.
//
//  Props:
//    onClose   : () => void  — closes the overlay + resets inputs
//    username  : string      — user identifier (default: "user")
// ============================================================

// --- CUSTOM TOOLTIP ---
const NeonTooltip = ({ active, payload }) => {
  if (!active || !payload || !payload.length) return null;
  const d = payload[0].payload;
  const dateStr = new Date(d.date).toLocaleDateString("en-GB", {
    day: "2-digit", month: "short", year: "numeric",
  });
  return (
    <div style={{
      background: "rgba(0, 255, 136, 0.08)",
      border: "1px solid rgba(0, 255, 136, 0.5)",
      borderRadius: "12px",
      padding: "12px 18px",
      fontFamily: "'JetBrains Mono', monospace",
      backdropFilter: "blur(20px)",
      boxShadow: "0 0 20px rgba(0, 255, 136, 0.3), 0 0 40px rgba(0, 255, 136, 0.1)",
    }}>
      <div style={{ color: "rgba(0,255,136,0.7)", fontSize: "0.6rem", letterSpacing: "2px", marginBottom: "4px" }}>
        SCAN DATE
      </div>
      <div style={{ color: "#fff", fontSize: "0.75rem", marginBottom: "8px" }}>{dateStr}</div>
      <div style={{ color: "rgba(0,255,136,0.7)", fontSize: "0.6rem", letterSpacing: "2px", marginBottom: "4px" }}>
        BMI INDEX
      </div>
      <div style={{ color: "#00ff88", fontSize: "1.6rem", fontWeight: 900, textShadow: "0 0 15px #00ff88" }}>
        {d.bmi}
      </div>
      <div style={{
        marginTop: "6px",
        fontSize: "0.55rem",
        letterSpacing: "1.5px",
        fontWeight: 700,
        color: getStatusColor(d.status),
      }}>
        {d.status?.toUpperCase()}
      </div>
    </div>
  );
};

// --- CUSTOM GLOWING DOT ---
const NeonDot = (props) => {
  const { cx, cy, payload } = props;
  if (cx === undefined || cy === undefined) return null;
  return (
    <g>
      <circle cx={cx} cy={cy} r={10} fill="rgba(0,255,136,0.05)" stroke="rgba(0,255,136,0.2)" strokeWidth={1} />
      <circle cx={cx} cy={cy} r={5} fill="#020617" stroke="#00ff88" strokeWidth={2}
        style={{ filter: "drop-shadow(0 0 6px #00ff88)" }} />
      <circle cx={cx} cy={cy} r={2} fill="#00ff88" />
    </g>
  );
};

// --- HELPERS ---
function getStatusColor(status) {
  switch (status?.toLowerCase()) {
    case "underweight": return "#38bdf8";
    case "normal":      return "#00ff88";
    case "overweight":  return "#facc15";
    case "obese":       return "#ef4444";
    default:            return "#00ff88";
  }
}

function getAnalysisText(data) {
  if (!data || data.length < 2) {
    return {
      label: "STATUS",
      text: "Insufficient data points. Run at least 2 scans to activate trend intelligence.",
      color: "#38bdf8",
      icon: "◈",
    };
  }
  const latest   = data[data.length - 1].bmi;
  const previous = data[data.length - 2].bmi;
  const delta    = (latest - previous).toFixed(1);

  if (latest < previous) {
    return {
      label: "ANALYSIS",
      text: `Caloric deficit confirmed. BMI Δ ${delta}. Progressing towards Healthy Zone. Morph Protocol: ACTIVE.`,
      color: "#00ff88",
      icon: "↓",
    };
  } else if (latest > previous) {
    return {
      label: "ALERT",
      text: `Caloric surplus detected. BMI Δ +${delta}. Check Morph Daily activity logs. Recalibration recommended.`,
      color: "#ef4444",
      icon: "↑",
    };
  } else {
    return {
      label: "STATUS",
      text: `Maintenance Phase active. Biometric stability achieved. Delta: 0.0. System nominal.`,
      color: "#facc15",
      icon: "=",
    };
  }
}

// --- TREND ARROWS (rendered between chart points) ---
function TrendArrows({ data }) {
  if (!data || data.length < 2) return null;
  return (
    <div style={{ display: "flex", justifyContent: "center", gap: "8px", marginTop: "8px", flexWrap: "wrap" }}>
      {data.slice(1).map((entry, i) => {
        const prev    = data[i].bmi;
        const curr    = entry.bmi;
        const isDown  = curr < prev;
        const isStable = curr === prev;
        const arrow   = isStable ? "→" : isDown ? "↓" : "↑";
        const color   = isStable ? "#facc15" : isDown ? "#00ff88" : "#ef4444";
        const shadow  = isStable ? "#facc15" : isDown ? "#00ff88" : "#ef4444";
        return (
          <div key={i} style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "0.65rem",
            color,
            textShadow: `0 0 8px ${shadow}`,
            background: `rgba(${isDown ? "0,255,136" : isStable ? "250,204,21" : "239,68,68"},0.08)`,
            border: `1px solid ${color}40`,
            borderRadius: "8px",
            padding: "4px 10px",
            letterSpacing: "1px",
          }}>
            {`S${i + 1}→S${i + 2} ${arrow} ${Math.abs(curr - prev).toFixed(1)}`}
          </div>
        );
      })}
    </div>
  );
}

// ============================================================
//  MAIN COMPONENT
// ============================================================
export default function BmiTrend({ onClose, username = "user" }) {
  const [data, setData]       = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(null);
  const overlayRef            = useRef(null);

  // ---- Fetch history on mount ----
  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/bmi/${username}`);
        if (!res.ok) throw new Error("Neural archive unreachable");
        const json = await res.json();
        setData(json.map(entry => ({ ...entry, bmi: Number(entry.bmi) })));
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, [username]);

  // ---- Entry animation ----
  useEffect(() => {
    if (overlayRef.current) {
      overlayRef.current.style.opacity = "0";
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          if (overlayRef.current) overlayRef.current.style.opacity = "1";
        });
      });
    }
  }, []);

  const analysis = getAnalysisText(data);

  // ---- Compute Y axis domain with padding ----
  const bmiValues = data.map(d => d.bmi);
  const minBmi = bmiValues.length ? Math.floor(Math.min(...bmiValues)) - 2 : 10;
  const maxBmi = bmiValues.length ? Math.ceil(Math.max(...bmiValues))  + 2 : 40;

  const formatXTick = (dateStr) => {
    const d = new Date(dateStr);
    return `${d.getDate()}/${d.getMonth() + 1}`;
  };

  return (
    <div
      ref={overlayRef}
      className="hud-overlay"
      style={{ transition: "opacity 0.4s ease" }}
    >
      {/* ---- Neon Grid Background ---- */}
      <div className="hud-grid-bg" />
      <div className="hud-scanline" />

      {/* ---- Floating particles ---- */}
      <div className="hud-particles">
        {[...Array(12)].map((_, i) => (
          <div key={i} className={`hud-particle hud-particle-${i + 1}`} />
        ))}
      </div>

      {/* ---- Main Panel ---- */}
      <div className="hud-panel">
        {/* Panel Header */}
        <div className="hud-header">
          <div className="hud-badge">DIAGNOSTIC SUITE v2.0</div>
          <h2 className="hud-title">
            BIOMETRIC <span className="hud-title-accent">TREND</span> ANALYSIS
          </h2>
          <p className="hud-subtitle">Neural Archive · Historical BMI Intelligence</p>
          <div className="hud-status-row">
            <span className="hud-dot" />
            <span className="hud-status-text">SYSTEM ONLINE</span>
            <span className="hud-divider">|</span>
            <span className="hud-status-text">{data.length} SCANS LOADED</span>
          </div>
        </div>

        {/* Chart Area */}
        <div className="hud-chart-wrapper">
          {loading && (
            <div className="hud-loading">
              <div className="hud-spinner" />
              <p>ACCESSING NEURAL ARCHIVE...</p>
            </div>
          )}

          {error && !loading && (
            <div className="hud-error">
              <span className="hud-error-icon">⚠</span>
              <p>ARCHIVE UNREACHABLE: {error}</p>
              <p style={{ fontSize: "0.6rem", opacity: 0.6, marginTop: "4px" }}>
                Ensure server is running on port 5000.
              </p>
            </div>
          )}

          {!loading && !error && data.length === 0 && (
            <div className="hud-error">
              <span className="hud-error-icon">◈</span>
              <p>NO BIOMETRIC DATA FOUND</p>
              <p style={{ fontSize: "0.6rem", opacity: 0.6, marginTop: "4px" }}>
                Run your first scan to initialize the archive.
              </p>
            </div>
          )}

          {!loading && !error && data.length > 0 && (
            <>
              {/* SVG filter for neon glow */}
              <svg width="0" height="0" style={{ position: "absolute" }}>
                <defs>
                  <filter id="neon-glow">
                    <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                    <feMerge>
                      <feMergeNode in="coloredBlur" />
                      <feMergeNode in="coloredBlur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>
              </svg>

              <ResponsiveContainer width="100%" height={260}>
                <LineChart data={data} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
                  <defs>
                    <linearGradient id="neonLine" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%"   stopColor="#00ff88" stopOpacity={0.6} />
                      <stop offset="50%"  stopColor="#00ff88" stopOpacity={1} />
                      <stop offset="100%" stopColor="#00ffcc" stopOpacity={0.6} />
                    </linearGradient>
                  </defs>

                  <CartesianGrid
                    strokeDasharray="4 4"
                    stroke="rgba(0, 255, 136, 0.07)"
                    vertical={true}
                  />

                  <XAxis
                    dataKey="date"
                    tickFormatter={formatXTick}
                    stroke="rgba(0,255,136,0.3)"
                    tick={{ fill: "rgba(0,255,136,0.6)", fontSize: 10, fontFamily: "'JetBrains Mono', monospace" }}
                    axisLine={{ stroke: "rgba(0,255,136,0.2)" }}
                    tickLine={false}
                  />

                  <YAxis
                    domain={[minBmi, maxBmi]}
                    stroke="rgba(0,255,136,0.3)"
                    tick={{ fill: "rgba(0,255,136,0.6)", fontSize: 10, fontFamily: "'JetBrains Mono', monospace" }}
                    axisLine={{ stroke: "rgba(0,255,136,0.2)" }}
                    tickLine={false}
                  />

                  <Tooltip content={<NeonTooltip />} cursor={{ stroke: "rgba(0,255,136,0.2)", strokeWidth: 1, strokeDasharray: "4 4" }} />

                  {/* BMI Zone reference lines */}
                  <ReferenceLine y={18.5} stroke="rgba(56,189,248,0.35)" strokeDasharray="6 3"
                    label={{ value: "Underweight", fill: "rgba(56,189,248,0.5)", fontSize: 9, fontFamily: "'JetBrains Mono', monospace" }} />
                  <ReferenceLine y={24.9} stroke="rgba(0,255,136,0.35)" strokeDasharray="6 3"
                    label={{ value: "Normal", fill: "rgba(0,255,136,0.5)", fontSize: 9, fontFamily: "'JetBrains Mono', monospace" }} />
                  <ReferenceLine y={29.9} stroke="rgba(250,204,21,0.35)" strokeDasharray="6 3"
                    label={{ value: "Overweight", fill: "rgba(250,204,21,0.5)", fontSize: 9, fontFamily: "'JetBrains Mono', monospace" }} />

                  <Line
                    type="monotone"
                    dataKey="bmi"
                    stroke="url(#neonLine)"
                    strokeWidth={3}
                    dot={<NeonDot />}
                    activeDot={false}
                    style={{ filter: "drop-shadow(0 0 8px rgba(0,255,136,0.8)) drop-shadow(0 0 20px rgba(0,255,136,0.4))" }}
                    animationDuration={1200}
                    animationEasing="ease-out"
                  />
                </LineChart>
              </ResponsiveContainer>

              {/* Trend Arrows Row */}
              <TrendArrows data={data} />
            </>
          )}
        </div>

        {/* AI Analysis Box */}
        <div className="hud-analysis-box" style={{ borderColor: `${analysis.color}40` }}>
          <div className="hud-analysis-header" style={{ color: analysis.color }}>
            <span className="hud-analysis-icon">{analysis.icon}</span>
            <span className="hud-analysis-label">{analysis.label}:</span>
          </div>
          <p className="hud-analysis-text" style={{ color: analysis.color }}>
            {analysis.text}
          </p>
          <div className="hud-analysis-cursor" />
        </div>

        {/* Close Button */}
        <button className="hud-back-btn" onClick={onClose}>
          ← BACK TO SCANNER
        </button>
      </div>
    </div>
  );
}
