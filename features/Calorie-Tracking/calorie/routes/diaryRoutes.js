const express = require("express");
const router = express.Router();
const diaryController = require("../controllers/diaryController");

// POST /api/diary/add  — Save a diary entry to MongoDB
router.post("/add", diaryController.addDiaryEntry);

// GET  /api/diary      — Fetch all entries (supports ?date=YYYY-MM-DD)
router.get("/", diaryController.getDiaryEntries);

// DELETE /api/diary/:id — Remove an entry by _id
router.delete("/:id", diaryController.deleteDiaryEntry);

// PUT /api/diary/:id - Update an entry by _id   
router.put("/:id", diaryController.updateDiaryEntry);

module.exports = router;
