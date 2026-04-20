const Bmi = require("./Bmi.cjs");

// ============================================================
//  CONTROLLER LAYER — bmiController.js
//  Contains all business logic for the BMI Diagnostic Suite.
//  These functions are pure handlers — they have NO knowledge
//  of the URL structure (that belongs to the Routes layer).
// ============================================================

/**
 * POST /api/bmi
 * Saves a completed biometric scan to MongoDB permanently.
 * Called automatically by the frontend each time "Run Biometric Analysis"
 * completes its calculation cycle.
 */
const saveBmi = async (req, res) => {
  try {
    const { username, height, weight, bmi, status } = req.body;
    const newEntry = new Bmi({
      username: username || "user",
      height:   Number(height),
      weight:   Number(weight),
      bmi:      Number(bmi),
      status,
    });
    await newEntry.save();
    res.status(201).json({ message: "Biometric data logged to Neural Archive ✅" });
  } catch (err) {
    console.error("BMI saveBmi error:", err);
    res.status(500).json({ error: "Failed to log biometric data", details: err.message });
  }
};

/**
 * GET /api/bmi/:username
 * Retrieves ALL BMI entries for a given username, sorted oldest→newest.
 * Used by BmiTrend.jsx to populate the trend graph with full history.
 */
const getBmiHistory = async (req, res) => {
  try {
    const history = await Bmi.find({ username: req.params.username })
      .sort({ date: 1 }); // Ascending: oldest first — correct for a left-to-right trend line
    res.json(history);
  } catch (err) {
    console.error("BMI getBmiHistory error:", err);
    res.status(500).json({ error: "Could not retrieve biometric archive", details: err.message });
  }
};

module.exports = { saveBmi, getBmiHistory };
