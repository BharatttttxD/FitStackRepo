/**
 * ============================================================================
 * VIEW: Navbar Component (Navbar.jsx)
 * ============================================================================
 * 
 * PURPOSE:
 * The Navbar is the top navigation bar of the e-store.
 * It displays the store logo and navigation links for all 4 sections:
 * Home, Supplements, Equipments, and Accessories.
 * 
 * MVC ROLE:
 * This is a VIEW component — it only handles what the user SEES and clicks.
 * When a user clicks a nav link, it calls `setActiveSection` (passed as a prop)
 * to tell the parent App component which section to display.
 * 
 * PROPS RECEIVED:
 * - activeSection: String indicating which section is currently active
 * - setActiveSection: Function to change the active section
 * 
 * FEATURES:
 * - Responsive: Shows hamburger menu on mobile, full nav on desktop
 * - Active link highlighting: The current section gets a green background
 * - Sticky: Stays at the top when scrolling
 * ============================================================================
 */

import React, { useState } from 'react';

function Navbar({ activeSection, setActiveSection }) {

  /**
   * isMobileMenuOpen — Tracks whether the mobile hamburger menu is open or closed.
   * This state is local to Navbar because only Navbar cares about it.
   */
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  /**
   * navItems — Array of objects defining each navigation link.
   * Each object has:
   *   - key: The section identifier (matches what App.jsx uses for routing)
   *   - label: The text displayed on the nav link
   * 
   * By defining this as an array, we can loop through it with .map()
   * instead of writing repetitive JSX for each link.
   */
  const navItems = [
    { key: "home", label: "Home" },
    { key: "supplements", label: "Supplements" },
    { key: "equipments", label: "Equipments" },
    { key: "accessories", label: "Accessories" },
  ];

  /**
   * handleNavClick — Called when the user clicks any nav link.
   * 
   * @param {string} section - The section key (e.g., "supplements")
   * 
   * It does two things:
   * 1. Tells the parent (App) to switch to the selected section
   * 2. Closes the mobile menu (if it was open)
   */
  const handleNavClick = (section) => {
    setActiveSection(section);           // Tell App which section to show
    setIsMobileMenuOpen(false);          // Close mobile menu after selection
  };

  return (
    /* The outer nav element uses the sticky navbar class from index.css */
    <nav className="estore-navbar">
      <div className="estore-navbar-inner">

        {/* ============ LEFT SIDE: Store Logo ============ */}
        {/* Clicking the logo takes the user back to Home */}
        <a
          className="estore-logo"
          onClick={() => handleNavClick("home")}
        >
          Fit<span>Stack</span> Store
        </a>

        {/* ============ CENTER: Desktop Navigation Links ============ */}
        {/* This ul is hidden on mobile (CSS handles the hiding) */}
        <ul className="estore-nav-links">
          {/* 
            .map() loops through our navItems array and creates a <li> for each.
            The 'key' prop is required by React for lists to track items efficiently.
          */}
          {navItems.map((item) => (
            <li key={item.key}>
              <a
                /* 
                  Dynamic class: adds "active" class if this item's key 
                  matches the currently active section.
                  Template literal: `string ${expression}` — lets us embed JS in strings.
                */
                className={`estore-nav-link ${activeSection === item.key ? "active" : ""}`}
                onClick={() => handleNavClick(item.key)}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* ============ RIGHT SIDE: Hamburger Button (Mobile Only) ============ */}
        {/* This button is only visible on screens <= 768px (controlled by CSS) */}
        <button
          className="estore-hamburger"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          /* aria-label improves accessibility for screen readers */
          aria-label="Toggle navigation menu"
        >
          {/* Ternary operator: show ✕ when menu is open, ☰ when closed */}
          {isMobileMenuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* ============ MOBILE DROPDOWN MENU ============ */}
      {/* 
        This menu appears below the navbar on mobile devices.
        The "open" class controls visibility via CSS.
        It renders the same nav items as the desktop version.
      */}
      <ul className={`estore-mobile-menu ${isMobileMenuOpen ? "open" : ""}`}>
        {navItems.map((item) => (
          <li key={item.key}>
            <a
              className={`estore-nav-link ${activeSection === item.key ? "active" : ""}`}
              onClick={() => handleNavClick(item.key)}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navbar;
