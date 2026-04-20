require("dotenv").config({ path: "./config/.env" });

const express = require("express");
const cors = require("cors");
const calorieRoutes = require("./routes/calorie");
const connectDB = require("./config/db");
const diaryRoutes = require("./routes/diaryRoutes");

// Connect to MongoDB
connectDB();

const app = express();
app.use(express.json());
app.use(cors());

// Mount all calorie-related endpoints
app.use("/api/calorie", calorieRoutes);
app.use("/api/diary", diaryRoutes);

app.get("/", (req, res) => {
  res.send("Main Backend running. Calorie module mounted at /api/calorie");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(` SERVER RUNNING: http://localhost:${PORT}`);
});