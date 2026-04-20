/*
 * App.jsx is the ROOT component of our React application.
 * Everything starts here. It acts as a "mini-router" that decides
 * which section to display based on user navigation.
 * 
 * MVC ROLE:
 * App.jsx is like a "main controller" — it manages WHICH VIEW is active
 * and passes the correct MODEL data to each section.
 * 
 * HOW IT WORKS:
 * 1. Maintains the 'activeSection' state (which section the user is viewing)
 * 2. Renders the Navbar (always visible) with the current section highlighted
 * 3. Conditionally renders the correct section content:
 *    - "home"         → Banner (landing page with category cards)
 *    - "supplements"  → SectionPage with supplements data
 *    - "equipments"   → SectionPage with equipments data
 *    - "accessories"  → SectionPage with accessories data
 * 4. Renders the Footer (always visible)
 * 
 * WHY NOT REACT ROUTER?
 * We could use react-router-dom for URL-based routing, but that would:
 * - Add another dependency to install and explain
 * - Overcomplicate things for a lab demo
 * Instead, we use simple useState to track the active section.
 * ============================================================================
 */

// Models aur components ko import krva dein
import { useState } from "react";
import Navbar from "./components/Navbar";
import "./index.css";
import Banner from "./components/Banner";
import SectionPage from "./components/SectionPage";
import Footer from "./components/Footer";

import supplementsData from "./models/supplementsData";
import equipmentsData from "./models/equipmentsData";
import accessoriesData from "./models/accessoriesData";

function App() {

  /**
   * activeSection — The main state that controls which section is displayed.
   * 
   * Possible values: "home", "supplements", "equipments", "accessories"
   * Default: "home" (user sees the landing page first)
   * 
   * When this state changes (via setActiveSection), React automatically
   * re-renders the component, showing the newly selected section.
   */
  const [activeSection, setActiveSection] = useState("home");

  /**
   * renderSection — Function that returns the correct JSX based on activeSection.
   * 
   * This is our "routing logic". Instead of URLs, we use the activeSection state
   * to decide what to render.
   * 
   * For supplement/equipment/accessory sections, we pass:
   *   - products: The data array from the MODEL (e.g., supplementsData)
   *   - title: The section name displayed in the filter bar header
   * 
   * The SectionPage component then uses the Controller (useProductFilter hook)
   * to process this data and render the filtered product grid.
   */
  const renderSection = () => {
    switch (activeSection) {
      case "supplements":
        return <SectionPage products={supplementsData} title="Supplements" />;
      case "equipments":
        return <SectionPage products={equipmentsData} title="Equipments" />;
      case "accessories":
        return <SectionPage products={accessoriesData} title="Accessories" />;
      case "home":
      default:
        /*
         * Banner receives setActiveSection so its category cards can
         * navigate users directly to a section when clicked.
         */
        return <Banner setActiveSection={setActiveSection} />;
    }
  };

  return (
    /*
     * estore-app class scopes the E-Store's global CSS variables and styling
     */
    <div className="estore-app">
      {/* 
        NAVBAR — Always visible at the top.
        Receives:
        - activeSection: So it knows which link to highlight
        - setActiveSection: So clicking a link can change the section
      */}
      <Navbar
        activeSection={activeSection}
        setActiveSection={setActiveSection}
      />

      {/* 
        MAIN CONTENT — Changes based on which section is active.
        renderSection() returns the appropriate component.
        The <main> tag is semantic HTML — tells the browser/screen readers
        that this is the primary content of the page.
      */}
      <main>
        {renderSection()}
      </main>

      {/* FOOTER — Always visible at the bottom. */}
      <Footer />
    </div>
  );
}

export default App;