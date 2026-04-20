const calorieService = require("../services/calorieService");
const DiaryEntry = require("../models/DiaryEntry");

exports.searchFood = async (req, res) => {
  try {
    const { q } = req.query;
    const grams = req.query.grams ? Number(req.query.grams) : 100;

    // Support fallback to old body.query if needed
    const searchQuery = q || req.body?.query;
    if (!searchQuery) {
      return res.status(400).json({ error: "Query 'q' or 'query' is required" });
    }

    const results = await calorieService.searchFood(searchQuery, grams);

    // We send an empty array or the results. Let the frontend handle "not found".
    res.json(results);
  } catch (error) {
    res.status(500).json({
      error: "API failed",
      details: error.response?.data || error.message,
    });
  }
};

exports.getDiary = (req, res) => {
  const { date } = req.query;
  const entries = DiaryEntry.findAll(date);
  res.json(entries);
};

exports.addDiaryEntry = (req, res) => {
  try {
    const entry = DiaryEntry.create(req.body);
    res.status(201).json(entry);
  } catch (error) {
    res.status(400).json({ error: "Failed to create entry" });
  }
};

exports.updateDiaryEntry = (req, res) => {
  const { id } = req.params;
  const updatedEntry = DiaryEntry.update(id, req.body);
  if (!updatedEntry) {
    return res.status(404).json({ error: "Entry not found" });
  }
  res.json(updatedEntry);
};

exports.deleteDiaryEntry = (req, res) => {
  const { id } = req.params;
  const deleted = DiaryEntry.delete(id);
  if (!deleted) {
    return res.status(404).json({ error: "Entry not found" });
  }
  res.json({ message: "Entry deleted successfully" });
};
