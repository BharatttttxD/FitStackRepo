import { useEffect, useState } from "react";
import { useDiary } from "../context/DiaryContext";
import "../styles/Navbar.css";

export default function Navbar() {
  const { entries } = useDiary();
  const [currentDate, setCurrentDate] = useState("");

  useEffect(() => {
    setCurrentDate(
      new Date().toLocaleDateString("en-IN", {
        weekday: "long", day: "numeric", month: "long", year: "numeric",
      })
    );
  }, []);

  const today      = new Date().toISOString().slice(0, 10);
  const todayMeals = entries.filter((e) => e.date?.slice(0, 10) === today).length;

  return (
    <header className="navbar">
      <div className="navbar__left">
        <div className="navbar__logo-icon" />
        <div>
          <p className="navbar__logo-text">Food<span>Diary</span></p>
          <p className="navbar__subtitle">Track every meal, every day</p>
        </div>
      </div>

      <div className="navbar__right">
        <span className="navbar__date">📅 {currentDate}</span>

        {todayMeals > 0 && (
          <span className="navbar__pill">
            <span className="navbar__pill-dot" />
            {todayMeals} meal{todayMeals !== 1 ? "s" : ""} today
          </span>
        )}
      </div>
    </header>
  );
}