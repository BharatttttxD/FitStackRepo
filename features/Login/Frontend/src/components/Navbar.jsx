import { useState } from "react";
import "../styles/Navbar.css";

export default function Navbar({ onOpenAuth }) {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      {/* Logo */}
      <a href="#" className="navbar__logo">
        Auth<span>App</span>
      </a>

      {/* Desktop pill nav */}
      <ul className="navbar__links">
      </ul>

      {/* Desktop CTA */}
      <div className="navbar__cta">
        <button className="navbar__signin" onClick={() => onOpenAuth?.("login")}>
          Sign in
        </button>
      </div>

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
          <button
            className="navbar__mobile-auth"
            onClick={() => { onOpenAuth?.("login"); setOpen(false); }}
          >
            Sign in / Sign up
          </button>
        </div>
      )}
    </nav>
  );
}
