import React, { useState, useEffect } from "react";
import "./Schedule.css";

function DailySchedule() {
  // --- 📦 THE STORAGE BOXES (State) ---
  // These variables remember what is happening on the screen right now.
  
  const [step, setStep] = useState("input"); // Remembers if we are on the Form, Loading, or Result page.
  const [activeDay, setActiveDay] = useState("Mon"); // Remembers which day button you clicked.
  const [selectedEx, setSelectedEx] = useState(null); // Remembers which exercise you want to see a GIF of.
  const [imageError, setImageError] = useState(false); // A backup plan if a GIF link breaks.
  const [archive, setArchive] = useState([]); // A folder that holds all your old workouts from the database.

  // --- 💾 THE MEMORY CHIP (Local Storage) ---
  // This looks inside your browser's "pocket" to see if you already checked off some exercises.
  const [completedEx, setCompletedEx] = useState(() => {
    const saved = localStorage.getItem("morph_progress");
    return saved ? JSON.parse(saved) : [];
  });

  // --- 👤 THE USER PROFILE ---
  // This holds everything we typed into the form (Name, Age, etc.)
  const [formData, setFormData] = useState({
    name: "", age: "", gender: "male", level: "beginner", goal: "moderate", type: "gym",
  });

  // --- 📚 THE WORKOUT LIBRARY (Protocol Data) ---
  // This is a big list of every single workout for every day of the week.
  const protocolData = {
    gym: {
      Mon: { target: "BACK & BICEPS", exercises: ["Lat Pulldowns", "Seated Rows", "Hammer Curls"] },
      Tue: { target: "CHEST & TRICEPS", exercises: ["Bench Press", "Incline Flys", "Dips"] },
      Wed: { target: "LEGS & CORE", exercises: ["Squats", "Leg Press", "Plank"] },
      Thu: { target: "SHOULDERS", exercises: ["Overhead Press", "Lateral Raises", "Facepulls"] },
      Fri: { target: "FULL BODY POWER", exercises: ["Deadlifts", "Clean & Press", "Burpees"] },
      Sat: { target: "ACTIVE RECOVERY", exercises: ["Light Jog", "Stretching"] },
      Sun: { target: "NEURAL RESET", exercises: ["Rest Day"] },
    },
    fitness: {
      Mon: { target: "HIIT CARDIO", exercises: ["Jumping Jacks", "Mountain Climbers", "Sprints"] },
      Tue: { target: "CORE & MOBILITY", exercises: ["Leg Raises", "Yoga Flow", "Cat-Cow"] },
      Wed: { target: "UPPER BODY TONE", exercises: ["Pushups", "Pike Pushups", "Plank Reach"] },
      Thu: { target: "LOWER BODY SCULPT", exercises: ["Lunges", "Glute Bridges", "Wall Sit"] },
      Fri: { target: "METABOLIC BLAST", exercises: ["Box Jumps", "Kettlebell Swings", "Burpees"] },
      Sat: { target: "OUTDOOR FLOW", exercises: ["Nature Walk", "Mobility Drills"] },
      Sun: { target: "RECOVERY", exercises: ["Rest & Hydrate"] },
    },
    sports: {
      Mon: { target: "AGILITY & SPEED", exercises: ["Ladder Drills", "Cone Sprints"] },
      Tue: { target: "EXPLOSIVE POWER", exercises: ["Box Jumps", "Medicine Ball Slams"] },
      Wed: { target: "CORE STABILITY", exercises: ["Russian Twists", "Dead Bugs"] },
      Thu: { target: "REACTION TIME", exercises: ["Ball Drills", "Shuttle Runs"] },
      Fri: { target: "ATHLETIC STRENGTH", exercises: ["Hang Cleans", "Split Squats"] },
      Sat: { target: "SKILL WORK", exercises: ["Sport Specific Drills"] },
      Sun: { target: "REST", exercises: ["Full Recovery"] },
    }
  };

  // --- 🎥 THE MOVIE THEATER (Exercise GIFs) ---
  // A dictionary where we tell the app which GIF link goes with which exercise name.
  const exerciseGifs = {
    "Lat Pulldowns": "https://fitnessprogramer.com/wp-content/uploads/2021/02/Lat-Pulldown.gif",
    "Seated Rows": "https://fitnessprogramer.com/wp-content/uploads/2021/02/Seated-Cable-Row.gif",
    "Hammer Curls": "https://fitnessprogramer.com/wp-content/uploads/2021/02/Hammer-Curl.gif",
    "Bench Press": "https://fitnessprogramer.com/wp-content/uploads/2021/02/Barbell-Bench-Press.gif",
    "Incline Flys": "https://fitnessprogramer.com/wp-content/uploads/2021/02/Incline-Dumbbell-Fly.gif",
    "Dips": "https://fitnessprogramer.com/wp-content/uploads/2021/02/Triceps-Dips.gif",
    "Squats": "https://fitnessprogramer.com/wp-content/uploads/2021/02/Barbell-Squat.gif",
    "Leg Press": "https://fitnessprogramer.com/wp-content/uploads/2021/02/Leg-Press.gif",
    "Plank": "https://fitnessprogramer.com/wp-content/uploads/2021/02/Plank.gif",
    "Overhead Press": "https://fitnessprogramer.com/wp-content/uploads/2021/02/Dumbbell-Shoulder-Press.gif",
    "Lateral Raises": "https://fitnessprogramer.com/wp-content/uploads/2021/02/Dumbbell-Lateral-Raise.gif",
    "Facepulls": "https://fitnessprogramer.com/wp-content/uploads/2021/02/Face-Pull.gif",
    "Deadlifts": "https://fitnessprogramer.com/wp-content/uploads/2021/02/Barbell-Deadlift.gif",
    "Clean & Press": "https://media.giphy.com/media/VIfv2k6MceUAAAAC/giphy.gif",
    "Burpees": "https://fitnessprogramer.com/wp-content/uploads/2021/02/Burpee.gif",
    "Light Jog": "https://media.giphy.com/media/xT1XGZGjXpXXz3Lhw4/giphy.gif",
    "Stretching": "https://media.giphy.com/media/xT0BKhs37sLMYA44z6/giphy.gif",
    "Rest Day": "https://media.giphy.com/media/j1yfEdAOS3sB2c36xb/giphy.gif",
    "Jumping Jacks": "https://fitnessprogramer.com/wp-content/uploads/2021/02/Jumping-Jacks.gif",
    "Mountain Climbers": "https://fitnessprogramer.com/wp-content/uploads/2021/02/Mountain-Climber.gif",
  };

  // --- 🧮 THE CALCULATOR (Derived State) ---
  // These lines do the math to show the progress bar.
  const currentDayData = protocolData[formData.type][activeDay];
  const completedTodayCount = currentDayData.exercises.filter(ex => completedEx.includes(ex)).length;
  const totalTodayCount = currentDayData.exercises.length;
  const progressPercent = (completedTodayCount / totalTodayCount) * 100;
  const isDayComplete = completedTodayCount === totalTodayCount && totalTodayCount > 0;

  // --- 🤖 THE AUTOMATIC WATCHER (useEffect) ---
  
  // Watcher #1: Every time you check a box, it saves it to the browser's memory.
  // If you hit 100%, it automatically tells the database "Mission Accomplished!"
  useEffect(() => {
    localStorage.setItem("morph_progress", JSON.stringify(completedEx));
    if (progressPercent === 100 && formData.name.trim() !== "") { 
      saveWorkoutToDB(); 
    }
  }, [completedEx, progressPercent]);

  // Watcher #2: Every time you go to the dashboard, it asks the database for your history logs.
  useEffect(() => {
    if (step === "result" && formData.name.trim() !== "") { 
      fetchHistory(); 
    }
  }, [step, formData.name]);

  // --- ☁️ THE CLOUD TALKERS (API Calls) ---

  // Sends your finished workout to the MongoDB cloud so you never lose it.
  const saveWorkoutToDB = async () => {
    if (!formData.name) return;
    try {
      const response = await fetch("http://localhost:5000/api/workouts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: formData.name,
          day: activeDay,
          target: currentDayData.target
        }),
      });
      if (response.ok) { fetchHistory(); } // Refresh the list if it worked!
    } catch (err) { console.error("MongoDB Save Error"); }
  };

  // Asks the database: "Hey, what did this person do in the past?"
  const fetchHistory = async () => {
    if (!formData.name) return;
    try {
      const res = await fetch(`http://localhost:5000/api/workouts/${formData.name}`);
      if (res.ok) {
        const data = await res.json();
        setArchive(data); // Put that history into our "archive" storage box.
      }
    } catch (err) { console.error("Fetch Archive Error"); }
  };

  // --- 🖱️ THE ACTIONS (Functions) ---

  // When you click the big button, wait 2.5 seconds (loading) then show the workout.
  const handleSubmit = (e) => {
    e.preventDefault();
    setStep("loading");
    setTimeout(() => setStep("result"), 2500);
  };

  // When you click a checkmark, it adds or removes that exercise from your list.
  const toggleComplete = (exName) => {
    if (completedEx.includes(exName)) {
      setCompletedEx(completedEx.filter(i => i !== exName));
    } else {
      setCompletedEx([...completedEx, exName]);
    }
  };

  // --- 🎨 THE DRAWING BOARD (HTML/JSX) ---

  // PAGE 1: The Form where you type your profile.
  if (step === "input") {
    return (
      <div className="page-container">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="glass-card">
          <header className="form-header">
            <div className="badge">NEURAL ENGINE v2.0</div>
            <h1>MORPH <span>DAILY</span></h1>
            <p>Adaptive Human Performance Protocol</p>
          </header>
          <form onSubmit={handleSubmit} className="workout-form">
            <div className="form-row">
              <div className="group">
                <label>Subject Name</label>
                <input type="text" placeholder="E.g. Hunter" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
              </div>
              <div className="group">
                <label>Age</label>
                <input type="number" placeholder="24" value={formData.age} onChange={(e) => setFormData({ ...formData, age: e.target.value })} required />
              </div>
            </div>
            <div className="group">
              <label>Biological Profile</label>
              <div className="pill-container">
                {["male", "female", "other"].map((g) => (
                  <label key={g} className={`pill ${formData.gender === g ? "active" : ""}`}>
                    <input type="radio" name="gender" value={g} checked={formData.gender === g} onChange={(e) => setFormData({ ...formData, gender: e.target.value })} />
                    {g.toUpperCase()}
                  </label>
                ))}
              </div>
            </div>
            <div className="form-row">
              <div className="group">
                <label>Tactical Level</label>
                <select value={formData.level} onChange={(e) => setFormData({ ...formData, level: e.target.value })}>
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                </select>
              </div>
              <div className="group">
                <label>Load Intensity</label>
                <select value={formData.goal} onChange={(e) => setFormData({ ...formData, goal: e.target.value })}>
                  <option value="light">Light</option>
                  <option value="moderate">Moderate</option>
                  <option value="intense">Intense</option>
                </select>
              </div>
            </div>
            <div className="group">
              <label>Environment Selection</label>
              <div className="category-grid">
                {[{ id: 'gym', icon: '🏋️', label: 'GYM' }, { id: 'fitness', icon: '🤸', label: 'BODY' }, { id: 'sports', icon: '🏃', label: 'ATHLETE' }].map((cat) => (
                  <label key={cat.id} className={`cat-card ${formData.type === cat.id ? "active" : ""}`}>
                    <input type="radio" name="type" value={cat.id} checked={formData.type === cat.id} onChange={(e) => setFormData({ ...formData, type: e.target.value })} />
                    <span className="cat-icon">{cat.icon}</span>
                    <span className="cat-text">{cat.label}</span>
                  </label>
                ))}
              </div>
            </div>
            <button type="submit" className="generate-btn">INITIATE MORPH PROTOCOL</button>
          </form>
        </div>
      </div>
    );
  }

  // PAGE 2: The Loading Screen with the moving "Scanner" bar.
  if (step === "loading") {
    return (
      <div className="page-container">
        <div className="glass-card loader-card">
          <div className="scanner-container">
            <div className="scanner-bar"></div>
          </div>
          <h2 className="mono-text glow-text">SYNCING BIOMETRICS...</h2>
          <p className="loading-sub">Constructing {formData.type.toUpperCase()} Protocol for {formData.name || "Subject"}</p>
        </div>
      </div>
    );
  }

  // PAGE 3: The Dashboard where you actually see the workout and your history.
  return (
    <div className="page-container result-page">
      <div className="dashboard-container">
        <header className="dash-header">
          <button className="back-btn" onClick={() => setStep("input")}>← RECONFIGURE</button>
          <div className="user-profile">
            <h3>{formData.name || "Subject"} <span>/ {formData.age} yrs</span></h3>
            <div className="status-badge">PROTOCOL ACTIVE</div>
          </div>
        </header>

        {/* The row of Day Buttons */}
        <div className="day-picker">
          {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => (
            <button key={day} className={`day-btn ${activeDay === day ? "active" : ""}`} onClick={() => setActiveDay(day)}>
              {day}
            </button>
          ))}
        </div>

        {/* The Progress Bar at the top */}
        <div className="progress-bar-container">
          <div className="progress-info">
            <span>NEURAL SYNC</span>
            <span>{Math.round(progressPercent)}%</span>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${progressPercent}%` }}></div>
          </div>
        </div>

        {/* The List of Exercises for the chosen day */}
        <div className="protocol-view">
          <div className="focus-header">
            <span className="mono-text emerald-text">TODAY'S TARGET:</span>
            <h2 className="main-target-text">{currentDayData.target}</h2>
          </div>

          <div className="exercise-list">
            {isDayComplete ? (
              <div className="completion-card">
                <div className="badge">PHASE COMPLETE</div>
                <h2>MISSION ACCOMPLISHED</h2>
                <p>All neural patterns for {currentDayData.target} have been logged to MongoDB.</p>
                <button className="generate-btn" style={{ marginTop: '20px' }} onClick={() => setCompletedEx([])}>RESET PROGRESS</button>
              </div>
            ) : (
              currentDayData.exercises.map((ex, index) => (
                <div key={index} className={`exercise-card ${completedEx.includes(ex) ? 'done' : ''}`}>
                  <div className="exercise-info">
                    <div className="card-top">
                      <h4 className="ex-title">{ex}</h4>
                      {completedEx.includes(ex) && <span className="done-tag">COMPLETED</span>}
                    </div>
                    <p className="ex-subtext">{formData.level.toUpperCase()} • 3 SETS</p>
                  </div>
                  <button className="view-btn" onClick={() => { setSelectedEx(ex); setImageError(false); }}>VIEW GIF</button>
                </div>
              ))
            )}
          </div>
        </div>

        {/* The "Archive" section where we show old workouts saved in the database */}
        {archive.length > 0 && (
          <div className="archive-area">
            <h3 className="mono-text emerald-text">NEURAL HISTORY LOGS</h3>
            {archive.map((log, i) => (
              <div key={i} className="archive-entry">
                <span>{new Date(log.completedAt).toLocaleDateString()}</span>
                <span className="target-name">{log.target}</span>
                <span className="day-pill">{log.day}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* THE POP-UP (Modal): Shows the GIF when you click "VIEW GIF" */}
      {selectedEx && (
        <div className="modal-overlay" onClick={() => setSelectedEx(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-modal" onClick={() => setSelectedEx(null)}>×</button>
            <div className="modal-body">
              <div className="gif-box">
                {exerciseGifs[selectedEx] && !imageError ? (
                  <img src={exerciseGifs[selectedEx]} alt={selectedEx} onError={() => setImageError(true)} style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "8px" }} />
                ) : (
                  <>
                    <div className="neural-overlay"></div>
                    <span className="mono-text">NEURAL VISUAL: {selectedEx.toUpperCase()}</span>
                  </>
                )}
              </div>
              <div className="modal-info">
                <h2 className="modal-title">{selectedEx}</h2>
                <div className="stats-row">
                  <div className="stat"><span>REPS</span><p>{formData.age > 40 ? '12-15' : '8-12'}</p></div>
                  <div className="stat"><span>SETS</span><p>3</p></div>
                  <div className="stat"><span>REST</span><p>60s</p></div>
                </div>
                <button
                  className={`action-btn ${completedEx.includes(selectedEx) ? 'btn-red' : ''}`}
                  onClick={() => { toggleComplete(selectedEx); setSelectedEx(null); }}
                >
                  {completedEx.includes(selectedEx) ? "UNDO COMPLETION" : "MARK AS DONE ✅"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default DailySchedule;