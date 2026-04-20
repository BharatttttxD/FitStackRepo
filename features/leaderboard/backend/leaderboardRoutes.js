const express = require("express"); // Imports the Express framework to handle web requests
const router  = express.Router();   // Creates a router object to define specific paths

// Imports the functions (Logic) from the Controller file
const { addPoints, getLeaderboard } = require("../controllers/leaderboardController");

// --- ROUTE DEFINITIONS ---

// POST Route: Used when teammates (like Devashish) send data to add points
// Full Path: /api/leaderboard/add-points
router.post("/add-points", addPoints);

// GET Route: Used by your Frontend to fetch and display the ranking list
// Full Path: /api/leaderboard/
router.get("/",            getLeaderboard);

// Exports this router so it can be connected to the main server.js file
module.exports = router;