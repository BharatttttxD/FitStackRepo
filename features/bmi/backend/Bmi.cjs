const mongoose = require("mongoose");

// ============================================================
//  MODEL LAYER — Bmi.js
//  Defines the shape of a BMI document stored in MongoDB.
//  The Controller imports this model to read/write data.
//  Mirrors the Workout.js model pattern for consistency.
// ============================================================

const bmiSchema = new mongoose.Schema({
  username: { type: String, required: true, default: "user" },
  height:   { type: Number, required: true },  // in cm
  weight:   { type: Number, required: true },  // in kg
  bmi:      { type: Number, required: true },  // calculated value (rounded to 1 decimal)
  status:   { type: String, required: true },  // "Underweight" | "Normal" | "Overweight" | "Obese"
  date:     { type: Date,   default: Date.now }, // Exact timestamp of the scan
});

const Bmi = mongoose.model("Bmi", bmiSchema);

module.exports = Bmi;
