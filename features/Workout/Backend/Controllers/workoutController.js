const Workout = require("../models/Workout");
const mongoose = require("mongoose");

const memoryArchive = [];

// ============================================================
//  CONTROLLER LAYER — workoutController.js
//  Contains all business logic for the Workout resource.
//  These functions are pure handlers — they have NO knowledge
//  of the URL structure (that belongs to the Routes layer).
// ============================================================

/**
 * POST /api/workouts
 * Saves a completed workout session to MongoDB.
 * Called automatically by the frontend when progress hits 100%.
 */
const saveWorkout = async (req, res) => {
  try {
    const { username, day, target } = req.body;
    if (!username || !day || !target) {
      return res.status(400).json({ error: "username, day and target are required" });
    }

    if (mongoose.connection.readyState !== 1) {
      memoryArchive.unshift({ username, day, target, completedAt: new Date() });
      return res.status(201).json({ message: "Workout logged in memory (MongoDB offline)" });
    }

    const newWorkout = new Workout({ username, day, target });
    await newWorkout.save();
    res.status(201).json({ message: "Neural Pattern Logged Successfully" });
  } catch (err) {
    res.status(500).json({ error: "Failed to log data" });
  }
};

/**
 * GET /api/workouts/:name
 * Retrieves the last 5 workout sessions for a given username.
 * Used by the frontend to populate the "Neural History Logs" panel.
 */
const getHistory = async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      const history = memoryArchive
        .filter((entry) => entry.username === req.params.name)
        .slice(0, 5);
      return res.json(history);
    }

    const history = await Workout.find({ username: req.params.name })
      .sort({ completedAt: -1 })
      .limit(5); // Shows last 5 sessions
    res.json(history);
  } catch (err) {
    res.status(500).json({ error: "Could not retrieve archive" });
  }
};

module.exports = { saveWorkout, getHistory };
