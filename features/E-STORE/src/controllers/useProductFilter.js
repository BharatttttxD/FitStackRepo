/**
 * ============================================================================
 * CONTROLLER: useProductFilter.js (Custom React Hook)
 * ============================================================================
 * 
 * PURPOSE:
 * This is the "Controller" layer in our MVC architecture.
 * In MVC, the Controller sits between the Model (data) and the View (UI).
 * It handles the BUSINESS LOGIC — specifically:
 *   1. Filtering products by brand
 *   2. Sorting products by price (low → high or high → low)
 *   3. Searching products by name
 * 
 * WHY A CUSTOM HOOK?In React, a "cust
 * om hook" is a reusable function that starts with "use".
 * It lets us extract stateful logic from components, so we can reuse the
 * same filtering/sorting logic across Supplements, Equipments, & Accessories
 * sections — without duplicating code.
 * 
 * HOW IT WORKS:
 * - Input: Takes a product data array (from the Model layer)
 * - Processing: Applies filters and sorting based on user selections
 * - Output: Returns the filtered/sorted array + setter functions for the View
 * 
 * This separation means:
 * - Model files don't know about filtering (they just store data)
 * - View components don't know about filtering logic (they just display)
 * - Controller handles all the logic in between
 * ============================================================================
 */

import { useState, useMemo } from "react";

/**
 * useProductFilter — Custom hook for product filtering and sorting
 * 
 * @param {Array} products - The raw product data array from the Model layer
 * @returns {Object} An object containing:
 *   - filteredProducts: The processed (filtered + sorted) product array
 *   - selectedBrand: Currently selected brand filter (string)
 *   - setSelectedBrand: Function to update the brand filter
 *   - sortOrder: Current sort order ("default", "lowToHigh", "highToLow")
 *   - setSortOrder: Function to update the sort order
 *   - searchQuery: Current search text
 *   - setSearchQuery: Function to update the search text
 *   - brands: Array of unique brand names extracted from the products
 *   - clearFilters: Function to reset all filters to default
 */
const useProductFilter = (products) => {

  // ===================== STATE DECLARATIONS =====================

  /**
   * selectedBrand — Tracks which brand the user has selected to filter by.
   * "All" means no brand filter is applied (show all brands).
   */
  const [selectedBrand, setSelectedBrand] = useState("All");

  /**
   * sortOrder — Tracks how products should be sorted.
   * "default" = original order from the data file
   * "lowToHigh" = cheapest first
   * "highToLow" = most expensive first
   */
  const [sortOrder, setSortOrder] = useState("default");

  /**
   * searchQuery — Tracks the text the user has typed in the search bar.
   * We'll filter products whose name contains this text (case-insensitive).
   */
  const [searchQuery, setSearchQuery] = useState("");

  // ===================== DERIVED DATA =====================

  /**
   * brands — Extract all unique brand names from the products array.
   * 
   * How it works:
   * 1. products.map(p => p.brand) → creates array of all brand names (with duplicates)
   * 2. new Set(...) → removes duplicates (Sets only store unique values)
   * 3. [...set] → converts Set back to a regular array
   * 
   * useMemo ensures this only recalculates when 'products' changes,
   * not on every re-render (performance optimization).
   */
  const brands = useMemo(() => {
    return [...new Set(products.map((p) => p.brand))];
  }, [products]);

  // ===================== FILTERING & SORTING LOGIC =====================

  /**
   * filteredProducts — The final processed product list.
   * 
   * This is the MAIN OUTPUT of the controller. It applies three steps:
   * 1. FILTER by brand (if a specific brand is selected)
   * 2. FILTER by search query (if user has typed something)
   * 3. SORT by price (if a sort order is selected)
   * 
   * useMemo: This recalculates ONLY when one of the dependencies changes
   * (products, selectedBrand, sortOrder, searchQuery).
   * Without useMemo, this would run on every render — wasteful for large lists.
   */
  const filteredProducts = useMemo(() => {

    // Start with a copy of all products
    let result = [...products];

    /**
     * STEP 1: Filter by brand
     * If selectedBrand is NOT "All", keep only products from that brand.
     * The filter() method creates a new array with only matching items.
     */
    if (selectedBrand !== "All") {
      result = result.filter((product) => product.brand === selectedBrand);
    }

    /**
     * STEP 2: Filter by search query
     * Convert both product name and query to lowercase for case-insensitive matching.
     * .trim() removes extra spaces from the search input.
     * .includes() checks if the product name contains the search text.
     */
    if (searchQuery.trim() !== "") {
      const query = searchQuery.toLowerCase().trim();
      result = result.filter((product) =>
        product.name.toLowerCase().includes(query) ||
        product.brand.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query)
      );
    }

    /**
     * STEP 3: Sort by price
     * .sort() modifies the array in place, comparing two products at a time.
     * - (a.price - b.price) → ascending (low to high)
     * - (b.price - a.price) → descending (high to low)
     * 
     * How .sort() comparator works:
     *   If result is negative → 'a' comes first
     *   If result is positive → 'b' comes first
     *   If result is 0 → order unchanged
     */
    if (sortOrder === "lowToHigh") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortOrder === "highToLow") {
      result.sort((a, b) => b.price - a.price);
    }
    // "default" → no sorting, keep original order from data file

    return result;
  }, [products, selectedBrand, sortOrder, searchQuery]);

  // ===================== UTILITY FUNCTIONS =====================

  /**
   * clearFilters — Resets all filter/sort states back to their defaults.
   * Called when the user clicks the "Clear Filters" button in the FilterBar.
   */
  const clearFilters = () => {
    setSelectedBrand("All");
    setSortOrder("default");
    setSearchQuery("");
  };

  // ===================== RETURN VALUES =====================

  /**
   * We return an object with everything the View layer needs:
   * - The processed data (filteredProducts)
   * - Current filter states (for displaying active filters in the UI)
   * - Setter functions (for the View to update filters when user interacts)
   * - The brands list (for rendering brand filter buttons)
   * - The clear function (for the reset button)
   */
  return {
    filteredProducts,
    selectedBrand,
    setSelectedBrand,
    sortOrder,
    setSortOrder,
    searchQuery,
    setSearchQuery,
    brands,
    clearFilters,
  };
};

export default useProductFilter;
