const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const workoutRoutes = require("./routes/workoutRoutes");

// ── Inline BMI Model ──────────────────────────────────────────
const bmiSchema = new mongoose.Schema({
  username: { type: String, required: true, default: "user" },
  height:   { type: Number, required: true },
  weight:   { type: Number, required: true },
  bmi:      { type: Number, required: true },
  status:   { type: String, required: true },
  date:     { type: Date,   default: Date.now },
});
const Bmi = mongoose.model("Bmi", bmiSchema);

// ── Inline BMI Router ─────────────────────────────────────────
const bmiRouter = express.Router();

bmiRouter.post("/", async (req, res) => {
  try {
    const { username, height, weight, bmi, status } = req.body;
    const entry = new Bmi({
      username: username || "user",
      height: Number(height),
      weight: Number(weight),
      bmi:    Number(bmi),
      status,
    });
    await entry.save();
    res.status(201).json({ message: "Biometric data logged ✅" });
  } catch (err) {
    console.error("BMI save error:", err.message);
    res.status(500).json({ error: "Failed to log biometric data", details: err.message });
  }
});

bmiRouter.get("/:username", async (req, res) => {
  try {
    const history = await Bmi.find({ username: req.params.username }).sort({ date: 1 });
    res.json(history);
  } catch (err) {
    console.error("BMI fetch error:", err.message);
    res.status(500).json({ error: "Could not retrieve biometric archive", details: err.message });
  }
});

// ── App Setup ─────────────────────────────────────────────────
const app = express();
const PORT = process.env.PORT || 5000;
const mongoUri = process.env.MONGO_URI;

app.use(cors());
app.use(express.json());

app.get("/health", (_, res) => {
  res.json({ ok: true, dbConnected: mongoose.connection.readyState === 1 });
});

app.use("/api/workouts", workoutRoutes);
app.use("/api/bmi", bmiRouter);

// ── Leaderboard routes (mounted from features/leaderboard/backend) ──
const leaderboardRoutes = require("./routes/leaderboard/leaderboardRoutes");
app.use("/api/leaderboard", leaderboardRoutes);

const startServer = async () => {
  if (mongoUri) {
    try {
      await mongoose.connect(mongoUri);
      console.log("MongoDB connected");
    } catch (error) {
      console.error("MongoDB connection failed, starting without DB:", error.message);
    }
  } else {
    console.warn("MONGO_URI missing; starting backend without database connection.");
  }

  app.listen(PORT, () => {
    console.log(`Workout + BMI backend running at http://localhost:${PORT}`);
  });
};

startServer();
