/**
 * ============================================================================
 * MODEL: Accessories Data (accessoriesData.js)
 * ============================================================================
 * 
 * PURPOSE:
 * This file is the "Model" layer for the Accessories section.
 * It holds all fitness accessories as a hardcoded JavaScript array.
 * 
 * UPDATED: Now includes real product images and direct product page URLs.
 * 
 * EACH PRODUCT OBJECT HAS:
 * - id          → Unique identifier (prefixed "acc-" for accessories)
 * - name        → Accessory name
 * - brand       → Manufacturer/Company
 * - price       → Price in INR
 * - category    → Type of accessory
 * - image       → URL to real product image
 * - description → Short product description
 * - officialUrl → Direct link to the product/collection page
 * 
 * BRANDS INCLUDED:
 * Boldfit, Strauss, Nivia, Fitkit, H2O, Burnlab
 * ============================================================================
 */

const accessoriesData = [

  // ===================== BOLDFIT PRODUCTS =====================
  {
    id: "acc-1",
    name: "Gym Gloves with Wrist Support",
    brand: "Boldfit",
    price: 399,
    category: "Gloves",
    image: "/images/accessories/bf-gl.webp",
    description: "Padded palm gloves with adjustable wrist wrap. Breathable mesh fabric for sweat-free workouts.",
    officialUrl: "https://www.boldfit.in/collections/gym-gloves"
  },
  {
    id: "acc-2",
    name: "Premium Shaker Bottle (700ml)",
    brand: "Boldfit",
    price: 299,
    category: "Shaker",
    image: "/images/accessories/bf-sb.webp",
    description: "BPA-free shaker with stainless steel blender ball. Leak-proof lid with measurement markings.",
    officialUrl: "https://www.boldfit.in/collections/shakers"
  },
  {
    id: "acc-3",
    name: "Wrist Wraps (Pair)",
    brand: "Boldfit",
    price: 249,
    category: "Wraps",
    image: "/images/accessories/bf-wb.webp",
    description: "18-inch heavy-duty wrist wraps with thumb loop. Provides firm support for heavy lifting sessions.",
    officialUrl: "https://www.boldfit.in/collections/wrist-wraps"
  },
  {
    id: "acc-4",
    name: "Gym Duffle Bag",
    brand: "Boldfit",
    price: 599,
    category: "Bags",
    image: "/images/accessories/bf-gbb.webp",
    description: "Spacious gym bag with shoe compartment and wet pocket. Water-resistant polyester fabric.",
    officialUrl: "https://www.boldfit.in/collections/gym-bags"
  },

  // ===================== STRAUSS PRODUCTS =====================
  {
    id: "acc-5",
    name: "Skipping Rope (Adjustable)",
    brand: "Strauss",
    price: 199,
    category: "Skipping Rope",
    image: "/images/accessories/str-sr.webp",
    description: "Ball-bearing skipping rope with foam handles. Adjustable length up to 10 feet for all heights.",
    officialUrl: "https://www.amazon.in/dp/B071NL7MQT"
  },
  {
    id: "acc-6",
    name: "Knee Support (Pair)",
    brand: "Strauss",
    price: 349,
    category: "Supports",
    image: "/images/accessories/str-ks.webp",
    description: "Compression knee sleeves with anti-slip silicone strips. Provides stability during squats and running.",
    officialUrl: "https://www.amazon.in/dp/B0BN8GHZRG"
  },
  {
    id: "acc-7",
    name: "Hand Grip Strengthener (Set of 2)",
    brand: "Strauss",
    price: 249,
    category: "Grip",
    image: "/images/accessories/str-hgs.webp",
    description: "Adjustable resistance from 10–40kg. Ergonomic handles for forearm and hand strength building.",
    officialUrl: "https://www.amazon.in/dp/B09BV37THJ"
  },
  {
    id: "acc-8",
    name: "Sweatband Set (Head + Wrist)",
    brand: "Strauss",
    price: 199,
    category: "Sweatband",
    image: "/images/accessories/str-ws.webp",
    description: "Cotton terry cloth headband with 2 matching wristbands. Absorbs sweat to keep eyes and hands dry.",
    officialUrl: "https://www.amazon.in/dp/B07V1GLXNX"
  },

  // ===================== NIVIA PRODUCTS =====================
  {
    id: "acc-9",
    name: "Gym Gloves (Leather)",
    brand: "Nivia",
    price: 499,
    category: "Gloves",
    image: "/images/accessories/nv-gg.jpg",
    description: "Genuine leather palm with suede finish. Velcro wrist strap for snug fit during weightlifting.",
    officialUrl: "https://www.nivia.in/fitness/gloves"
  },
  {
    id: "acc-10",
    name: "Weight Lifting Belt",
    brand: "Nivia",
    price: 799,
    category: "Belt",
    image: "/images/accessories/nv-wlb.webp",
    description: "6-inch wide padded belt with steel buckle. Provides lower back support for heavy deadlifts and squats.",
    officialUrl: "https://www.nivia.in/fitness/belts"
  },
  {
    id: "acc-11",
    name: "Sports Water Bottle (1L)",
    brand: "Nivia",
    price: 299,
    category: "Bottles",
    image: "/images/accessories/nv-wb.jpg",
    description: "BPA-free squeeze water bottle with dust-proof cap. Easy-grip design with volume markings.",
    officialUrl: "https://www.nivia.in/fitness/accessories"
  },

  // ===================== FITKIT PRODUCTS =====================
  {
    id: "acc-12",
    name: "Ankle Weights (1kg pair)",
    brand: "Fitkit",
    price: 449,
    category: "Weights",
    image: "/images/accessories/fk-aw.jpg",
    description: "Adjustable ankle weights with Velcro straps. Adds resistance to walking, running, and leg exercises.",
    officialUrl: "https://www.amazon.in/stores/Fitkit"
  },
  {
    id: "acc-13",
    name: "Exercise Ball (65cm)",
    brand: "Fitkit",
    price: 599,
    category: "Exercise Ball",
    image: "/images/accessories/fk-wb.jpg",
    description: "Anti-burst stability ball with foot pump included. Great for core workouts, stretching, and balance training.",
    officialUrl: "https://www.amazon.in/stores/Fitkit"
  },

  // ===================== H2O (GYM SHAKER) PRODUCTS =====================
  {
    id: "acc-14",
    name: "Stainless Steel Shaker (750ml)",
    brand: "H2O",
    price: 449,
    category: "Shaker",
    image: "/images/accessories/shaker.webp",
    description: "Double-wall insulated shaker. Keeps drinks cold for hours. Leak-proof lid with whisk ball included.",
    officialUrl: "https://www.amazon.in/dp/B092SJLJSZ"
  },

  // ===================== BURNLAB PRODUCTS =====================
  {
    id: "acc-15",
    name: "Lifting Straps (Cotton)",
    brand: "Burnlab",
    price: 349,
    category: "Straps",
    image: "/images/accessories/mb-ls.webp",
    description: "Heavy-duty cotton lifting straps with neoprene padding. Enhances grip for deadlifts and rows.",
    officialUrl: "https://www.burnlab.co/collections/straps"
  },
  {
    id: "acc-16",
    name: "Resistance Hip Band Set",
    brand: "Burnlab",
    price: 499,
    category: "Bands",
    image: "/images/accessories/bl-rbs.webp",
    description: "Fabric hip bands in 3 resistance levels. Non-slip design for glute activation and leg exercises.",
    officialUrl: "https://www.burnlab.co/collections/bands"
  }
];

/**
 * Default export for easy importing:
 * import accessoriesData from '../models/accessoriesData'
 */
export default accessoriesData;
