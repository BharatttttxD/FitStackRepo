/**
 * ============================================================================
 * VIEW: FilterBar Component (FilterBar.jsx)
 * ============================================================================
 * 
 * PURPOSE:
 * The FilterBar is the control panel at the top of each section page.
 * It lets users:
 *   1. Search for products by name, brand, or category
 *   2. Filter products by brand (using clickable pill buttons)
 *   3. Sort products by price (Low to High / High to Low)
 *   4. Clear all filters to reset back to showing everything
 * 
 * PROPS RECEIVED (all from the Controller — useProductFilter hook):
 * - searchQuery, setSearchQuery     → For the search input
 * - selectedBrand, setSelectedBrand → For brand filter pills
 * - sortOrder, setSortOrder         → For the sort dropdown
 * - brands                          → Array of unique brand names (for rendering pills)
 * - clearFilters                    → Function to reset all filters
 * - totalResults                    → Count of filtered products (for display)
 * - sectionTitle                    → Name of the current section (e.g., "Supplements")
 * 
 * MVC ROLE:
 * This is a VIEW component. It renders the filter controls and calls
 * Controller functions (setters) when the user interacts with them.
 * The actual filtering logic lives in the Controller (useProductFilter hook).
 * ============================================================================
 */

import React from 'react';

function FilterBar({
  searchQuery,
  setSearchQuery,
  selectedBrand,
  setSelectedBrand,
  sortOrder,
  setSortOrder,
  brands,
  clearFilters,
  totalResults,
  sectionTitle,
}) {

  return (
    <div className="estore-filter-bar">

      {/* ============ HEADER ROW: Section Title + Result Count ============ */}
      <div className="estore-filter-header">
        <h2>{sectionTitle}</h2>
        {/* Shows how many products match the current filters */}
        <span className="estore-result-count">
          Showing {totalResults} product{totalResults !== 1 ? "s" : ""}
        </span>
      </div>

      {/* ============ CONTROLS ROW: Search + Sort + Clear ============ */}
      <div className="estore-filter-controls">

        {/* ---- Search Input ---- */}
        {/* 
          Controlled input: its value is always synced with the searchQuery state.
          onChange fires every time the user types a character.
          e.target.value gives us what the user typed.
        */}
        <input
          type="text"
          className="estore-search-input"
          placeholder="Search products..."
          /* 'value' binds this input to the searchQuery state variable.
             This makes it a "controlled component" — React controls its value. */
          value={searchQuery}
          /* onChange fires on every keystroke. We update the searchQuery state
             in the Controller, which triggers React to re-filter the products. */
          onChange={(e) => setSearchQuery(e.target.value)}
        />

        {/* ---- Sort Dropdown ---- */}
        {/* 
          <select> creates a dropdown menu.
          Each <option> is a choice in the dropdown.
          The 'value' prop on <select> controls which option is selected.
        */}
        <select
          className="estore-sort-select"
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
        >
          <option value="default">Sort by Price</option>
          <option value="lowToHigh">Price: Low → High</option>
          <option value="highToLow">Price: High → Low</option>
        </select>

        {/* ---- Clear Filters Button ---- */}
        {/* Resets all filters back to defaults (shows all products, no sorting, no search) */}
        <button
          className="estore-clear-btn"
          onClick={clearFilters}
        >
          ✕ Clear Filters
        </button>
      </div>

      {/* ============ BRAND FILTER PILLS ============ */}
      {/* Row of clickable pill-shaped buttons — one for each brand + "All" button.
          Clicking a pill filters products to show only that brand. */}
      <div className="estore-brand-filters">

        {/* "All" pill — always shown first. Clicking it removes the brand filter. */}
        <button
          className={`estore-brand-pill ${selectedBrand === "All" ? "active" : ""}`}
          onClick={() => setSelectedBrand("All")}
        >
          All Brands
        </button>

        {/* 
          Dynamic brand pills — one for each unique brand in the data.
          The 'brands' array comes from the Controller (useProductFilter),
          which extracts unique brand names from the Model data.
          
          .map() creates a button for each brand name.
          The 'active' class is added when this brand is currently selected.
        */}
        {brands.map((brand) => (
          <button
            key={brand}
            className={`estore-brand-pill ${selectedBrand === brand ? "active" : ""}`}
            onClick={() => setSelectedBrand(brand)}
          >
            {brand}
          </button>
        ))}
      </div>
    </div>
  );
}

export default FilterBar;
