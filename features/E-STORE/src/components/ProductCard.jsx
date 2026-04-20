/**
 * ============================================================================
 * VIEW: ProductCard Component (ProductCard.jsx)
 * ============================================================================
 * 
 * PURPOSE:
 * This is a REUSABLE card component that displays a single product.
 * It's used in both the Home page (featured section) and all category 
 * section pages (Supplements, Equipments, Accessories).
 * 
 * IMAGE STRATEGY:
 * External product image URLs often get blocked by CDN hotlinking protection.
 * To ensure images ALWAYS display reliably, we use a two-tier approach:
 *   1. PRIMARY: Try loading the actual product image from the brand's CDN
 *   2. FALLBACK: Use placehold.co to generate a clean branded placeholder
 *      with the product name and brand + category displayed on it.
 * This guarantees a professional look even during a lab demo.
 * 
 * PROPS:
 * - product: An object containing all product details
 *   { id, name, brand, price, category, image, description, officialUrl }
 * 
 * MVC ROLE:
 * Pure VIEW component. It receives data (from Model via Controller) and 
 * displays it. The only "action" it performs is opening the brand's website.
 * ============================================================================
 */

import React, { useState } from 'react';

/**
 * BRAND_COLORS — A mapping of brand names to their signature HEX colors.
 * 
 * These colors are used to generate visually distinct placeholder images
 * for each brand when the real product image fails to load.
 * Each brand gets its own recognizable color scheme.
 */
const BRAND_COLORS = {
  "MuscleBlaze": { bg: "1a1a2e", text: "e94560" },
  "Optimum Nutrition": { bg: "0c0c0c", text: "d4a520" },
  "MuscleTech": { bg: "1c1c3c", text: "00b4d8" },
  "Myprotein": { bg: "00315a", text: "ffffff" },
  "GNC": { bg: "c41230", text: "ffffff" },
  "Avvatar": { bg: "2d5016", text: "8bc34a" },
  "Nutrabay": { bg: "0d1117", text: "f97316" },
  "Amul": { bg: "dc2626", text: "fef08a" },
  "Ripped Up Nutrition": { bg: "1e1e2e", text: "a855f7" },
  "Dymatize": { bg: "0f172a", text: "38bdf8" },
  "Lifelong": { bg: "1e293b", text: "f59e0b" },
  "PowerMax": { bg: "0f172a", text: "ef4444" },
  "Decathlon": { bg: "003f87", text: "ffffff" },
  "Boldfit": { bg: "111827", text: "10b981" },
  "Amazon Basics": { bg: "131921", text: "ff9900" },
  "Cultsport": { bg: "18181b", text: "a855f7" },
  "Strauss": { bg: "1e3a5f", text: "60a5fa" },
  "Nivia": { bg: "1a1a2e", text: "f87171" },
  "Fitkit": { bg: "0f172a", text: "34d399" },
  "H2O": { bg: "0369a1", text: "ffffff" },
  "Burnlab": { bg: "1c1917", text: "fb923c" },
};

function ProductCard({ product }) {

  /**
   * Destructuring — Extracts individual properties from the product object.
   */
  const { name, brand, price, category, image, description, officialUrl } = product;

  /**
   * imageError — Tracks whether the product image failed to load.
   * If the image URL is broken or the server blocks the request,
   * we switch to the branded placeholder image.
   */
  const [imageError, setImageError] = useState(false);

  /**
   * formatPrice — Formats a number as Indian Rupee price string.
   * 
   * .toLocaleString('en-IN') formats the number with Indian comma system:
   *   1000 → "1,000"
   *   25,000 → "25,000"
   * 
   * @param {number} amount - The price to format
   * @returns {string} Formatted price string
   */
  const formatPrice = (amount) => {
    return amount.toLocaleString('en-IN');
  };

  /**
   * getPlaceholderImage — Generates a branded placeholder image URL.
   * 
   * Uses the free placehold.co service to create a professional-looking
   * image with the brand name and product category text.
   * 
   * The image uses the brand's signature colors from BRAND_COLORS.
   * If the brand isn't in our color map, we use a default dark/green scheme.
   * 
   * URL format: https://placehold.co/{width}x{height}/{bg_color}/{text_color}?text={encoded_text}
   * 
   * @returns {string} URL to a placeholder image
   */
  const getPlaceholderImage = () => {
    const colors = BRAND_COLORS[brand] || { bg: "111827", text: "10b981" };
    /* 
      encodeURIComponent() converts special chars (spaces, &, etc.) to URL-safe format.
      For example: "Whey Protein" becomes "Whey%20Protein"
      \\n creates a line break in the placeholder text.
    */
    const text = encodeURIComponent(`${brand}\n${category}`);
    return `https://placehold.co/400x300/${colors.bg}/${colors.text}?text=${text}&font=roboto`;
  };

  return (
    /* Each card is a div with hover effects defined in index.css */
    <div className="estore-product-card">

      {/* ============ PRODUCT IMAGE AREA ============ */}
      {/* 
        Two-tier image loading:
        1. First tries the actual product image from the brand's CDN
        2. If that fails (onError), switches to a branded placeholder from placehold.co
        
        The placeholder uses brand-specific colors and shows the brand name + category,
        ensuring every card always has a professional, distinct visual.
      */}
      <div className="estore-product-image">
        <img
          src={imageError ? getPlaceholderImage() : image}
          alt={`${name} by ${brand}`}
          /* onError fires when the browser can't load the image.
             We set imageError=true which triggers a re-render,
             this time using getPlaceholderImage() as the src. */
          onError={() => {
            if (!imageError) setImageError(true);
          }}
          loading="lazy"  /* Lazy loading: image loads only when scrolled into view */
        />
      </div>

      {/* ============ BRAND BADGE ============ */}
      <span className="estore-brand-badge">{brand}</span>

      {/* ============ PRODUCT NAME ============ */}
      <h3 className="estore-product-name">{name}</h3>

      {/* ============ CATEGORY LABEL ============ */}
      <p className="estore-product-category">{category}</p>

      {/* ============ PRODUCT DESCRIPTION ============ */}
      <p className="estore-product-desc">{description}</p>

      {/* ============ FOOTER: PRICE + VISIT BUTTON ============ */}
      <div className="estore-product-footer">
        <span className="estore-product-price">
          <span className="currency">₹</span>{formatPrice(price)}
        </span>

        {/* 
          "Visit Store" link — opens the EXACT product page in a new tab.
          
          target="_blank" → Opens in a new browser tab
          rel="noopener noreferrer" → Security best practice
        */}
        <a
          href={officialUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="estore-visit-btn"
        >
          Visit Store →
        </a>
      </div>
    </div>
  );
}

export default ProductCard;
