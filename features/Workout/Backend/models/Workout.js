const mongoose = require("mongoose");

// ============================================================
//  MODEL LAYER — Workout.js
//  Defines the shape of a workout document stored in MongoDB.
//  The Controller imports this model to read/write data.
// ============================================================

const workoutSchema = new mongoose.Schema({
  username:    { type: String, required: true },
  day:         { type: String, required: true },
  target:      { type: String, required: true },
  completedAt: { type: Date,   default: Date.now }, // Exact timestamp of completion
});

const Workout = mongoose.model("Workout", workoutSchema);

module.exports = Workout;
