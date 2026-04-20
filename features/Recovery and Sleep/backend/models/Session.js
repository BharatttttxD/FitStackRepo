/**
 * =========================================================================
 * DATABASE BLUEPRINT FOR BEGINNERS:
 * This 'Session.js' file is a "Schema" that acts like a strict blueprint.
 * It ensures that any time someone completes a stress relief exercise,
 * the saved data has the exact name, cycles completed, total seconds, and date.
 * =========================================================================
 */
const mongoose = require('mongoose');

const sessionSchema = new mongoose.Schema({
  exerciseName: { type: String, required: true },
  cyclesCompleted: { type: Number, required: true },
  totalSeconds: { type: Number, required: true },
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Session', sessionSchema);