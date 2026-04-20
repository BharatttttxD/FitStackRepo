/**
 * ============================================================================
 * VIEW: Footer Component (Footer.jsx)
 * ============================================================================
 * 
 * PURPOSE:
 * A simple footer that sits at the bottom of every page.
 * Displays the store name and a copyright notice.
 * 
 * WHY SEPARATE COMPONENT?
 * Even though it's small, keeping it as a separate component:
 * 1. Keeps App.jsx clean and organized
 * 2. Makes it easy to add more footer content later (e.g., social links)
 * 3. Follows the component-based architecture principle
 * ============================================================================
 */

import React from 'react';

function Footer() {
  return (
    <footer className="estore-footer">
      {/* 
        Simple copyright text.
        The <span> with "highlight" class colors "FitStack" in green
        to match the navbar logo styling.
      */}
      <p>
        © 2026 <span className="highlight">FitStack</span> Store — All rights reserved. 
        Built with 💪 for fitness enthusiasts.
      </p>
    </footer>
  );
}

export default Footer;
