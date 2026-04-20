import { useState } from "react";
import Navbar    from "./components/Navbar";
import Dashboard from "./components/Dashboard";
import "./styles/global.css";

export default function App() {
  return (
    <div className="app-root">
      <Navbar />
      <Dashboard />
    </div>
  );
}
