/**
 * ============================================================================
 * VIEW: Banner Component (Banner.jsx) — Home / Landing Section
 * ============================================================================
 * 
 * PURPOSE:
 * This component renders the HOME section of the e-store.
 * It's the first thing users see when they visit the store.
 * 
 * WHAT IT DISPLAYS:
 * 1. Hero Section — Big welcome title with a tagline
 * 2. Category Cards — 3 clickable cards (Supplements, Equipments, Accessories)
 *    that let users jump directly to a section
 * 3. Featured Products — A preview grid showing a few products from each category
 * 
 * PROPS:
 * - setActiveSection: Function to navigate to a specific section when 
 *   a category card's "Browse" button is clicked
 * 
 * MVC ROLE:
 * This is a VIEW component. It imports data from the Model layer to show
 * featured products, but it does NOT modify or filter that data — it just 
 * picks the first few items to display as a preview.
 * ============================================================================
 */

import React from 'react';

/* Importing data from the MODEL layer to show featured products */
import supplementsData from '../models/supplementsData';
import equipmentsData from '../models/equipmentsData';
import accessoriesData from '../models/accessoriesData';

/* Importing the ProductCard VIEW component to display featured items */
import ProductCard from './ProductCard';

function Banner({ setActiveSection }) {

  /**
   * featuredProducts — We take the first 2 products from each category
   * to display as a "featured" preview on the Home section.
   * 
   * .slice(0, 2) takes elements at index 0 and 1 (first two items).
   * The spread operator (...) merges all three sliced arrays into one.
   */
  const featuredProducts = [
    ...supplementsData.slice(0, 2),
    ...equipmentsData.slice(0, 2),
    ...accessoriesData.slice(0, 2),
  ];

  return (
    /* estore-banner wraps the entire Home section content */
    <div className="estore-banner estore-fade-in">

      {/* ============ SECTION 1: HERO AREA ============ */}
      {/* Large centered text welcoming users to the store */}
      <div className="estore-hero">
        <h1>
          Your One-Stop <span className="highlight">Fitness</span> Store
        </h1>
        <p>
          Browse top-quality supplements, gym equipment, and fitness accessories 
          from India's most trusted brands. Find the right gear to power your 
          fitness journey.
        </p>
      </div>

      {/* ============ SECTION 2: CATEGORY CARDS ============ */}
      {/* Three cards that act as quick navigation to each section.
          Each card has an emoji icon, title, description, and a "Browse" button. */}
      <div className="estore-categories">

        {/* Supplements Card */}
        <div
          className="estore-category-card"
          onClick={() => setActiveSection("supplements")}
        >
          <div className="cat-emoji">💊</div>
          <h3>Supplements</h3>
          <p>Whey protein, BCAA, creatine, pre-workouts & more from top brands</p>
          <button className="estore-cat-btn">Browse Supplements</button>
        </div>

        {/* Equipments Card */}
        <div
          className="estore-category-card"
          onClick={() => setActiveSection("equipments")}
        >
          <div className="cat-emoji">🏋️</div>
          <h3>Equipments</h3>
          <p>Dumbbells, treadmills, benches, resistance bands & gym essentials</p>
          <button className="estore-cat-btn">Browse Equipments</button>
        </div>

        {/* Accessories Card */}
        <div
          className="estore-category-card"
          onClick={() => setActiveSection("accessories")}
        >
          <div className="cat-emoji">🎒</div>
          <h3>Accessories</h3>
          <p>Gym gloves, shakers, belts, bags, wraps & training accessories</p>
          <button className="estore-cat-btn">Browse Accessories</button>
        </div>
      </div>

      {/* ============ SECTION 3: FEATURED PRODUCTS ============ */}
      {/* A preview grid showing a few highlighted products from all categories.
          This gives users a taste of what's available before they dive into a section. */}
      <div className="estore-featured">
        <h2>
          <span className="highlight">Featured</span> Products
        </h2>
        <div className="estore-featured-grid">
          {/*
            .map() loops through our featuredProducts array.
            For each product, we render a <ProductCard /> component.
            The 'key' prop must be unique — we use the product's ID.
            The spread operator {...product} passes ALL product properties as individual props.
          */}
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Banner;
