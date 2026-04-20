const express = require("express");
const router = express.Router();
const Food = require("../models/Food");

// Add food entry
router.post("/add", async (req, res) => {
  try {
    const newFood = new Food(req.body);
    const savedFood = await newFood.save();
    res.status(201).json(savedFood);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;