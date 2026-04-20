const express = require("express");
const router = express.Router();
const calorieController = require("../controllers/calorieController");

// Food search
router.get("/food", calorieController.searchFood);
router.post("/food", calorieController.searchFood); // backwards compatibility

// Diary CRUD
router.get("/diary", calorieController.getDiary);
router.post("/diary", calorieController.addDiaryEntry);
router.put("/diary/:id", calorieController.updateDiaryEntry);
router.delete("/diary/:id", calorieController.deleteDiaryEntry);

module.exports = router;
