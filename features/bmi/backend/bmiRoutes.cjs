const express = require("express");
const router  = express.Router();

const { saveBmi, getBmiHistory } = require("./bmiController.cjs");

// ============================================================
//  ROUTES LAYER — bmiRoutes.js
//  Maps HTTP verbs + URL patterns to Controller functions.
//  This file has NO business logic — it is purely a traffic
//  director that hands requests off to the right controller.
//
//  Base path "/api/bmi" is mounted in server.js, so:
//    POST /api/bmi              → saveBmi
//    GET  /api/bmi/:username    → getBmiHistory
// ============================================================

router.post("/",           saveBmi);
router.get("/:username",   getBmiHistory);

module.exports = router;
