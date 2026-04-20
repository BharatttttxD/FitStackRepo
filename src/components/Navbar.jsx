import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Navbar.css";
import AuthModal from "../../features/Login/Frontend/src/components/Auth/AuthModal";
import "../../features/Login/Frontend/src/components/Auth/AuthModal.css";
import { logoutUser } from "../../features/Login/Frontend/src/api/auth";

const NAV_LINKS = ["HOME", "E-STORE", "LEADERBOARD", "BLOGS"];

export default function Navbar() {
  const [active, setActive] = useState("HOME");
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState("login");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    // Check initial logged-in state on mount
    const token = localStorage.getItem("fitstack_access_token");
    if (token) {
      setIsLoggedIn(true);
    }
  }, []);

  const handleLogout = async () => {
    const token = localStorage.getItem("fitstack_access_token");
    if (token) {
      try {
        await logoutUser(token);
      } catch (err) {
        console.error("Logout failed:", err);
      }
    }
    localStorage.removeItem("fitstack_access_token");
    setIsLoggedIn(false);
  };

  const handleLinkClick = (link) => {
    setActive(link);
    setOpen(false);
    if (link === "HOME") {
      navigate("/");
    } else if (link === "E-STORE") {
      navigate("/e-store");
    } else if (link === "LEADERBOARD") {
      navigate("/leaderboard");
    } else if (link === "BLOGS") {
      // Open in a new tab/window instead of routing in current window
      window.open("http://localhost:5175/dashboard/write-blog", "_blank");
    }
  };

  return (
    <nav className="navbar">
      {/* Logo */}
      <a href="#" className="navbar__logo" onClick={(e) => { e.preventDefault(); navigate("/"); }}>
        Fit<span>Stack</span>
      </a>

      {/* Desktop pill nav */}
      <ul className="navbar__links">
        {NAV_LINKS.map((link) => (
          <li key={link}>
            <button
              className={`navbar__link-btn ${active === link ? "active" : ""}`}
              onClick={() => handleLinkClick(link)}
            >
              {link}
            </button>
          </li>
        ))}
      </ul>

      {/* Desktop CTA */}
      <div className="navbar__cta">
        {isLoggedIn ? (
          <button className="navbar__signin" onClick={handleLogout}>
            Logout
          </button>
        ) : (
          <button
            className="navbar__signin"
            onClick={() => { setAuthMode("login"); setAuthOpen(true); }}
          >
            Sign in
          </button>
        )}
      </div>

      {/* Auth Modal — Login Feature Integration */}
      <AuthModal
        open={authOpen}
        initialMode={authMode}
        onClose={() => setAuthOpen(false)}
        onAuthSuccess={() => setIsLoggedIn(true)}
      />

      {/* Hamburger */}
      <button
        className={`navbar__hamburger ${open ? "open" : ""}`}
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
      >
        <span /><span /><span />
      </button>

      {/* Mobile menu */}
      {open && (
        <div className="navbar__mobile">
          {NAV_LINKS.map((link) => (
            <button
              key={link}
              className={`navbar__mobile-link ${active === link ? "active" : ""}`}
              onClick={() => handleLinkClick(link)}
            >
              {link}
            </button>
          ))}
          {isLoggedIn ? (
            <button className="navbar__mobile-btn" onClick={() => { handleLogout(); setOpen(false); }}>
              Logout
            </button>
          ) : (
            <button
              className="navbar__mobile-btn"
              onClick={() => { setAuthMode("login"); setAuthOpen(true); setOpen(false); }}
            >
              Sign in
            </button>
          )}
        </div>
      )}
    </nav>
  );
}
