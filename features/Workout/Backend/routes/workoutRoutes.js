const express = require("express");
const router  = express.Router();

const { saveWorkout, getHistory } = require("../Controllers/workoutController");

// ============================================================
//  ROUTES LAYER — workoutRoutes.js
//  Maps HTTP verbs + URL patterns to Controller functions.
//  This file has NO business logic — it is purely a traffic
//  director that hands requests off to the right controller.
//
//  Base path "/api/workouts" is mounted in server.js, so:
//    POST /api/workouts        → saveWorkout
//    GET  /api/workouts/:name  → getHistory
// ============================================================

router.post("/",      saveWorkout);
router.get("/:name",  getHistory);

module.exports = router;
