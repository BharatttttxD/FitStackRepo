const express = require('express');
const router = express.Router();
const { saveSession } = require('../controllers/wellnessController');

// --- Stress Relief Logic (For saving breathing sessions) ---
router.post('/log', saveSession);

module.exports = router;
