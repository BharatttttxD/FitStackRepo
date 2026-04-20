import { useState } from "react"; // Pulls in the tool to help React remember information (State)
import BmiTrend from "./BmiTrend";
import "./BMI.css"; // Connects the external CSS file for styling

function BMI() {
  // Define storage for user input and results using State
  const [height, setHeight] = useState(""); // Stores height input (initially empty)
  const [weight, setWeight] = useState(""); // Stores weight input (initially empty)
  const [bmi, setBmi] = useState(null); // Stores the final calculated number
  const [status, setStatus] = useState(""); // Stores the health category (e.g., "Normal")
  const [isScanning, setIsScanning] = useState(false); // Controls if the "loading" animation is active
  const [errorMsg, setErrorMsg] = useState(""); // Stores any error message
  const [showTrend, setShowTrend] = useState(false);

  const calculateBMI = () => {
    setErrorMsg(""); // Clear previous errors
    if (!height || !weight) {
      setErrorMsg("Please enter both height and weight.");
      return;
    }
    
    // Convert to numbers
    const hNum = parseFloat(height);
    const wNum = parseFloat(weight);

    if (isNaN(hNum) || isNaN(wNum) || hNum <= 0 || wNum <= 0) {
      setErrorMsg("Please enter valid positive numbers.");
      return;
    }

    setIsScanning(true); // Trigger the scanning animation
    setBmi(null); // Clear any old result while scanning

    // 1.8s delay to show off the cool biometric scan
    setTimeout(async () => {
      const h = hNum / 100; // Convert centimeters to meters
      const value = (wNum / (h * h)).toFixed(1); // The BMI formula: kg / m^2 (rounded to 1 decimal)
      setBmi(value); // Save the calculated number to state

      // Determine the health category based on the calculated value
      let calcStatus = "Normal";
      if (value < 18.5) calcStatus = "Underweight";
      else if (value < 24.9) calcStatus = "Normal";
      else if (value < 29.9) calcStatus = "Overweight";
      else calcStatus = "Obese";
      
      setStatus(calcStatus);

      // Save biometric data to backend
      try {
        await fetch("http://localhost:5000/api/bmi", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            username: "user",
            height: hNum,
            weight: wNum,
            bmi: value,
            status: calcStatus
          })
        });
      } catch (err) {
        console.error("Failed to save biometric scan to archive", err);
      }

      setIsScanning(false); // Turn off the scanning animation
    }, 1800); // 1800 milliseconds = 1.8 seconds
  };

  const reset = () => {
    // Clear all stored data to start a fresh calculation
    setHeight("");
    setWeight("");
    setBmi(null);
    setStatus("");
    setIsScanning(false);
    setErrorMsg("");
  };

  return (
    <div className="page-container bmi-theme">
      {/* Background Blobs - Decorative UI elements */}
      <div className="blob blob-1"></div>
      <div className="blob blob-2"></div>

      <div className="glass-card">
        <header className="form-header">
          <div className="badge">BIOMETRIC SCANNER v1.0</div>
          <h1>BMI <span>CALC</span></h1>
          <p>Precision Health Metrics Analysis</p>
        </header>

        <div className="workout-form">
          <div className="form-row">
            <div className="group">
              <label>Height (cm)</label>
              <input
                type="number"
                placeholder="180"
                value={height}
                onChange={(e) => setHeight(e.target.value)} // Update 'height' state as user types
              />
            </div>
            <div className="group">
              <label>Weight (kg)</label>
              <input
                type="number"
                placeholder="75"
                value={weight}
                onChange={(e) => setWeight(e.target.value)} // Update 'weight' state as user types
              />
            </div>
          </div>
          
          {errorMsg && (
            <div className="error-message" style={{ color: "#ef4444", fontSize: "0.8rem", textAlign: "center", marginTop: "-10px", marginBottom: "10px" }}>
              {errorMsg}
            </div>
          )}

          {/* Button is disabled while scanning to prevent multiple clicks */}
          <button className="generate-btn" onClick={calculateBMI} disabled={isScanning}>
            {isScanning ? "INITIATING SCAN..." : "RUN BIOMETRIC ANALYSIS"}
          </button>

          {/* --- HOLOGRAPHIC SCANNER --- */}
          {/* Only shows this block if isScanning is true */}
          {isScanning && (
            <div className="biometric-scan-area">
              <div className="human-silhouette">
                <svg viewBox="0 0 100 200" className="human-svg">
                  <path 
                    d="M50,10 C55,10 60,15 60,20 C60,25 55,30 50,30 C45,30 40,25 40,20 C40,15 45,10 50,10 M40,32 L60,32 L65,70 L60,110 L60,190 M40,190 L40,110 L35,70 L40,32" 
                    fill="none" 
                    stroke="#22c55e" 
                    strokeWidth="2"
                    className="path-pulse" // CSS animation for the heartbeat effect
                  />
                  <circle cx="50" cy="20" r="8" fill="none" stroke="#22c55e" strokeWidth="1" />
                </svg>
                <div className="laser-beam"></div> {/* The animated horizontal line */}
              </div>
              <p className="pulse-text">ANALYZING BIOMETRIC DENSITY...</p>
            </div>
          )}

          {/* --- RESULT REVEAL --- */}
          {/* Shows result only if bmi exists and we aren't scanning */}
          {bmi && !isScanning && (
            <div className="result-box">
              <div className="focus-header">
                <span className="mono-label">CALCULATED INDEX:</span>
                <h2 className="bmi-value">{bmi}</h2> {/* Displays the number */}
              </div>
              
              <div className="status-pill-container">
                 {/* Class changes based on status (e.g., .underweight) to change colors */}
                 <div className={`status-tag ${status.toLowerCase()}`}>
                   {status.toUpperCase()} 
                 </div>
              </div>

              <div style={{ display: "flex", gap: "10px", marginTop: "15px" }}>
                <button className="reset-trigger" onClick={reset} style={{ flex: 1 }}>
                  ← RESET SCANNER
                </button>
                <button className="reset-trigger" onClick={() => setShowTrend(true)} style={{ flex: 1, background: "rgba(0, 255, 136, 0.1)", borderColor: "#00ff88", color: "#00ff88" }}>
                  VIEW TREND →
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
      
      {showTrend && <BmiTrend onClose={() => setShowTrend(false)} username="user" />}
    </div>
  );
}

export default BMI; 