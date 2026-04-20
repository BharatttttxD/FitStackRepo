/**
 * ============================================================================
 * VIEW: SectionPage Component (SectionPage.jsx)
 * ============================================================================
 * 
 * PURPOSE:
 * This is a GENERIC section page that works for ALL three product categories:
 * Supplements, Equipments, and Accessories.
 * 
 * Instead of creating three separate page components (SupplementsPage.jsx,
 * EquipmentsPage.jsx, AccessoriesPage.jsx), we created ONE reusable component.
 * We just pass different data (products) and title to it.
 * 
 * HOW IT CONNECTS THE MVC LAYERS:
 * 1. Receives product data from the MODEL (passed as props from App.jsx)
 * 2. Uses the CONTROLLER (useProductFilter hook) to process the data
 * 3. Renders the VIEW (FilterBar + ProductCard grid) with processed data
 * 
 * This component is the BRIDGE that connects all three MVC layers together.
 * 
 * PROPS:
 * - products: Raw product data array from the Model layer
 * - title: Section title (e.g., "Supplements", "Equipments", "Accessories")
 * ============================================================================
 */

import React from 'react';

/* Import the CONTROLLER (custom hook) that handles filtering/sorting logic */
import useProductFilter from '../controllers/useProductFilter';

/* Import VIEW sub-components */
import FilterBar from './FilterBar';
import ProductCard from './ProductCard';

function SectionPage({ products, title }) {

  /**
   * ============ CONNECTING THE CONTROLLER ============
   * 
   * Here we call our custom hook, passing it the raw product data.
   * The hook returns:
   *   - filteredProducts: The products after filtering and sorting
   *   - selectedBrand, setSelectedBrand: Brand filter state + setter
   *   - sortOrder, setSortOrder: Sort state + setter
   *   - searchQuery, setSearchQuery: Search state + setter
   *   - brands: Unique brand names for the filter pills
   *   - clearFilters: Function to reset everything
   * 
   * DESTRUCTURING: We're extracting all returned values into individual variables.
   * This is like opening a box and taking out each item separately.
   */
  const {
    filteredProducts,
    selectedBrand,
    setSelectedBrand,
    sortOrder,
    setSortOrder,
    searchQuery,
    setSearchQuery,
    brands,
    clearFilters,
  } = useProductFilter(products);

  return (
    /* estore-section provides max-width and padding.
       estore-fade-in adds a smooth entrance animation. */
    <div className="estore-section estore-fade-in">

      {/* ============ FILTER BAR ============ */}
      {/* 
        We pass ALL the controller's data and functions down to the FilterBar.
        This is called "prop drilling" — passing data through component layers.
        
        The FilterBar doesn't know about the controller directly.
        It just receives values and functions as props and renders the UI.
        When a user interacts (types, clicks), it calls the setter functions,
        which update the controller's state, which re-filters the products,
        which causes React to re-render with the new filtered list.
        
        This is the React data flow: State → UI → User Action → State Update → Re-render
      */}
      <FilterBar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedBrand={selectedBrand}
        setSelectedBrand={setSelectedBrand}
        sortOrder={sortOrder}
        setSortOrder={setSortOrder}
        brands={brands}
        clearFilters={clearFilters}
        totalResults={filteredProducts.length}
        sectionTitle={title}
      />

      {/* ============ PRODUCTS GRID ============ */}
      {/* 
        CSS Grid layout that automatically adjusts the number of columns
        based on screen width (using auto-fill and minmax in CSS).
        
        We check if there are any filtered products:
        - If YES → render the product cards grid
        - If NO → show a "No products found" message
        
        This is called CONDITIONAL RENDERING in React.
        {condition ? <ShowThis /> : <ShowThat />}
      */}
      <div className="estore-products-grid">
        {filteredProducts.length > 0 ? (
          /* Map through filtered products and render a card for each */
          filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          /* Empty state — shown when no products match the current filters */
          <div className="estore-no-results">
            <p>😔 No products found matching your filters.</p>
            <p>Try clearing your filters or searching for something else.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default SectionPage;
