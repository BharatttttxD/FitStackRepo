import { Routes, Route, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import HomePage from "./pages/HomePage";
import VerifyEmail from "./pages/VerifyEmail";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Feature Imports
import BMI from "../features/bmi/frontend/BMI";
import EStoreApp from "../features/E-STORE/src/App";
import CalorieTrackingApp from "../features/Calorie-Tracking/src/App";
import DietChartApp from "../features/diet-chart/Frontend/src/App";
import RecoverySleepApp from "../features/Recovery and Sleep/frontend/src/App";
import WorkoutApp from "../features/Workout/Frontend/DailySchedule";
import Leaderboard from "../features/leaderboard/frontend/leaderboard";

// Redirect for Progress Tracking as it is currently in pure HTML/JS
const ProgressTrackingRedirect = () => {
  useEffect(() => {
    window.location.href = "/features/Progress Tracking/frontend/gallery.html";
  }, []);
  return (
    <div style={{ textAlign: "center", padding: "100px 20px", color: "white" }}>
      <h2>Progress Tracking</h2>
      <p>Redirecting you to the progress gallery...</p>
    </div>
  );
};

// Blog Feature runs as its own Vite app (port 5174) — open in same tab
const BlogRedirect = () => {
  useEffect(() => {
    window.location.href = "http://localhost:5175";
  }, []);
  return (
    <div style={{ textAlign: "center", padding: "100px 20px", color: "white" }}>
      <h2>Blogs</h2>
      <p>Redirecting you to the FitStack Blogs...</p>
    </div>
  );
};

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/verify/:token" element={<VerifyEmail />} />
        <Route path="/bmi" element={<BMI />} />
        <Route path="/e-store" element={<EStoreApp />} />
        <Route path="/calorie-tracking" element={<CalorieTrackingApp />} />
        <Route path="/diet-chart" element={<DietChartApp />} />
        <Route path="/recovery-sleep" element={<RecoverySleepApp />} />
        <Route path="/workout" element={<WorkoutApp />} />
        <Route path="/progress" element={<ProgressTrackingRedirect />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
        <Route path="/blogs" element={<BlogRedirect />} />
      </Routes>
      <Footer />
    </>
  );
}
