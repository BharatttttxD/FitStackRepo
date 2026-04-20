const Session = require('../models/Session');

// --- Stress Relief Logic (For saving breathing sessions) ---
const saveSession = async (req, res) => {
  try {
    const newSession = new Session(req.body); 
    await newSession.save();
    console.log(`💾 Cloud Saved: ${req.body.exerciseName} session`);
    res.status(201).json({ message: "Session saved to FitStack Cloud!" });
  } catch (err) {
    console.error("❌ Session Save Error:", err);
    res.status(500).json({ error: "Failed to save session" });
  }
};

module.exports = { saveSession };
