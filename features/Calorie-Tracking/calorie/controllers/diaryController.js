const DiaryEntryModel = require("../models/DiaryEntryModel");

// POST /api/diary/add — Save a diary entry to MongoDB
exports.addDiaryEntry = async (req, res) => {
  try {
    const { foodName, quantity, unit, calories, protein, carbs, fat, mealType, date } =
      req.body;

    // Basic validation
    if (!foodName || quantity === undefined) {
      return res.status(400).json({
        success: false,
        error: "foodName and quantity are required",
      });
    }

    const entry = new DiaryEntryModel({
      foodName,
      quantity: Number(quantity),
      unit: unit || "g",
      calories: Number(calories) || 0,
      protein: Number(protein) || 0,
      carbs: Number(carbs) || 0,
      fat: Number(fat) || 0,
      mealType: mealType || "snack",
      date: date ? new Date(date) : Date.now(),
    });

    const saved = await entry.save();

    res.status(201).json({
      success: true,
      message: "Diary entry saved successfully",
      data: saved,
    });
  } catch (error) {
    console.error("addDiaryEntry error:", error.message);
    res.status(500).json({
      success: false,
      error: "Failed to save diary entry",
      details: error.message,
    });
  }
};

// GET /api/diary — Fetch all diary entries (optional ?date=YYYY-MM-DD filter)
exports.getDiaryEntries = async (req, res) => {
  try {
    const { date } = req.query;
    let filter = {};

    if (date) {
      const start = new Date(date);
      start.setHours(0, 0, 0, 0);
      const end = new Date(date);
      end.setHours(23, 59, 59, 999);
      filter.date = { $gte: start, $lte: end };
    }

    const entries = await DiaryEntryModel.find(filter).sort({ date: -1 });

    res.json({
      success: true,
      count: entries.length,
      data: entries,
    });
  } catch (error) {
    console.error("getDiaryEntries error:", error.message);
    res.status(500).json({
      success: false,
      error: "Failed to fetch diary entries",
      details: error.message,
    });
  }
};

// DELETE /api/diary/:id — Remove a diary entry by MongoDB _id
exports.deleteDiaryEntry = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await DiaryEntryModel.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({ success: false, error: "Entry not found" });
    }

    res.json({ success: true, message: "Entry deleted successfully" });
  } catch (error) {
    console.error("deleteDiaryEntry error:", error.message);
    res.status(500).json({
      success: false,
      error: "Failed to delete diary entry",
      details: error.message,
    });
  }
};

// PUT /api/diary/:id — Update an entry by MongoDB _id
exports.updateDiaryEntry = async (req, res) => {
  try {
    const { id } = req.params;
    const updated = await DiaryEntryModel.findByIdAndUpdate(id, req.body, { new: true });

    if (!updated) {
      return res.status(404).json({ success: false, error: "Entry not found" });
    }

    res.json({ success: true, message: "Entry updated successfully", data: updated });
  } catch (error) {
    console.error("updateDiaryEntry error:", error.message);
    res.status(500).json({
      success: false,
      error: "Failed to update diary entry",
      details: error.message,
    });
  }
};
