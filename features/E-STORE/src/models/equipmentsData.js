/**
 * ============================================================================
 * MODEL: Equipments Data (equipmentsData.js)
 * ============================================================================
 * 
 * PURPOSE:
 * This file is the "Model" layer for the Equipments section.
 * It holds all the gym equipment products as a hardcoded JavaScript array.
 * 
 * UPDATED: Now includes real product images and direct product page URLs.
 * 
 * EACH PRODUCT OBJECT HAS:
 * - id          → Unique identifier (prefixed "eq-" for equipment)
 * - name        → Equipment name
 * - brand       → Manufacturer/Company
 * - price       → Price in INR
 * - category    → Type of equipment
 * - image       → URL to real product image
 * - description → Short product description
 * - officialUrl → Direct link to the product/collection page
 * 
 * BRANDS INCLUDED:
 * Lifelong, PowerMax, Decathlon, Boldfit, Amazon Basics, Cultsport
 * ============================================================================
 */

const equipmentsData = [

  // ===================== LIFELONG PRODUCTS =====================
  {
    id: "eq-1",
    name: "Adjustable Dumbbell Set (20kg)",
    brand: "Lifelong",
    price: 1499,
    category: "Dumbbells",
    image: "/images/equipments/ll-ads.webp",
    description: "PVC-coated adjustable dumbbells with anti-slip grip. Includes rods, plates, and lock collars.",
    officialUrl: "https://www.amazon.in/dp/B07GZZJ7FY"
  },
  {
    id: "eq-2",
    name: "Multi-Function Pull Up Bar",
    brand: "Lifelong",
    price: 999,
    category: "Pull Up Bar",
    image: "/images/equipments/ll-mfpb.webp",
    description: "Doorway-mounted pull up bar with multiple grip positions. Supports up to 130kg body weight.",
    officialUrl: "https://www.amazon.in/dp/B08BNYZL8V"
  },
  {
    id: "eq-3",
    name: "Treadmill (4HP Motor)",
    brand: "Lifelong",
    price: 18999,
    category: "Treadmill",
    image: "/images/equipments/ll-tm.webp",
    description: "Motorized treadmill with 4HP peak motor, 14km/h max speed. Built-in heart rate sensor and 12 workout programs.",
    officialUrl: "https://www.amazon.in/dp/B0BBKY1LRJ"
  },

  // ===================== POWERMAX PRODUCTS =====================
  {
    id: "eq-4",
    name: "Motorized Treadmill TDM-100S",
    brand: "PowerMax",
    price: 24999,
    category: "Treadmill",
    image: "/images/equipments/pm-tm.jpg",
    description: "2.0HP continuous motor with 14km/h max speed. 5-inch LCD display, auto-incline, and Bluetooth speaker.",
    officialUrl: "https://www.amazon.in/dp/B07D3MYNG8"
  },
  {
    id: "eq-5",
    name: "Magnetic Exercise Bike",
    brand: "PowerMax",
    price: 12999,
    category: "Exercise Bike",
    image: "/images/equipments/pm-eb.webp",
    description: "8-level magnetic resistance with cushioned seat. Tracks speed, distance, calories, and heart rate.",
    officialUrl: "https://www.amazon.in/dp/B07D3MYN3H"
  },
  {
    id: "eq-6",
    name: "Flat Bench Press",
    brand: "PowerMax",
    price: 5999,
    category: "Bench",
    image: "/images/equipments/pm-fbp.jpg",
    description: "Heavy-duty flat weight bench supporting up to 250kg. Thick foam padding with anti-skid rubber feet.",
    officialUrl: "https://www.amazon.in/dp/B08BNYH4VQ"
  },

  // ===================== DECATHLON PRODUCTS =====================
  {
    id: "eq-7",
    name: "Hex Dumbbells (5kg pair)",
    brand: "Decathlon",
    price: 1299,
    category: "Dumbbells",
    image: "/images/equipments/dc-db.avif",
    description: "Hexagonal rubber-coated dumbbells to prevent rolling. Chrome-plated handle with knurled grip.",
    officialUrl: "https://www.decathlon.in/p/8641653/dumbbells/hex-dumbbell-5-kg"
  },
  {
    id: "eq-8",
    name: "Resistance Band Set (3-pack)",
    brand: "Decathlon",
    price: 599,
    category: "Resistance Bands",
    image: "/images/equipments/dc-rb.webp",
    description: "Light, medium, and heavy resistance bands for progressive training. Latex-free TPE material.",
    officialUrl: "https://www.decathlon.in/search?Ntt=resistance+band"
  },
  {
    id: "eq-9",
    name: "Yoga Mat (8mm)",
    brand: "Decathlon",
    price: 499,
    category: "Yoga Mat",
    image: "/images/equipments/dc-ym.jpg",
    description: "8mm thick EVA foam mat for cushioning and joint protection. Lightweight with carry strap included.",
    officialUrl: "https://www.decathlon.in/search?Ntt=yoga+mat"
  },

  // ===================== BOLDFIT PRODUCTS =====================
  {
    id: "eq-10",
    name: "Kettlebell (12kg)",
    brand: "Boldfit",
    price: 1799,
    category: "Kettlebells",
    image: "/images/equipments/bf-kb.webp",
    description: "Cast iron kettlebell with vinyl coating for floor protection. Wide handle for comfortable two-hand grip.",
    officialUrl: "https://www.boldfit.in/collections/kettlebells"
  },
  {
    id: "eq-11",
    name: "Push Up Board",
    brand: "Boldfit",
    price: 699,
    category: "Push Up",
    image: "/images/equipments/bf-pb.webp",
    description: "Color-coded push-up board for targeting different muscle groups. Portable and foldable design.",
    officialUrl: "https://www.boldfit.in/collections/push-up-boards"
  },
  {
    id: "eq-12",
    name: "Ab Roller Wheel",
    brand: "Boldfit",
    price: 449,
    category: "Ab Roller",
    image: "/images/equipments/bf-absroller.webp",
    description: "Dual-wheel ab roller with ergonomic handles and knee pad. Builds strong core and abs effectively.",
    officialUrl: "https://www.boldfit.in/collections/ab-rollers"
  },

  // ===================== AMAZON BASICS PRODUCTS =====================
  {
    id: "eq-13",
    name: "Neoprene Dumbbell (3kg pair)",
    brand: "Amazon Basics",
    price: 799,
    category: "Dumbbells",
    image: "/images/equipments/amz-db.jpg",
    description: "Neoprene-coated for secure grip. Hex shape prevents rolling on the floor. Ideal for home workouts.",
    officialUrl: "https://www.amazon.in/dp/B074DZ7Y4K"
  },
  {
    id: "eq-14",
    name: "Foam Roller (18-inch)",
    brand: "Amazon Basics",
    price: 899,
    category: "Foam Roller",
    image: "/images/equipments/amz-fr.jpg",
    description: "High-density foam roller for deep tissue massage. Helps relieve muscle tightness and improve flexibility.",
    officialUrl: "https://www.amazon.in/dp/B00XM2MRGI"
  },

  // ===================== CULTSPORT PRODUCTS =====================
  {
    id: "eq-15",
    name: "Adjustable Weight Bench",
    brand: "Cultsport",
    price: 7499,
    category: "Bench",
    image: "/images/equipments/cs-bench.webp",
    description: "6-position adjustable bench for flat, incline, and decline exercises. Heavy-duty steel frame.",
    officialUrl: "https://www.cultsport.com/collections/gym-benches"
  },
  {
    id: "eq-16",
    name: "Slam Ball (5kg)",
    brand: "Cultsport",
    price: 1299,
    category: "Slam Ball",
    image: "/images/equipments/sb-5.jpg",
    description: "Dead-bounce slam ball with textured surface for secure grip. Perfect for HIIT and functional training.",
    officialUrl: "https://www.cultsport.com/collections/gym-accessories"
  }
];

/**
 * Default export makes it easy to import in other files:
 * import equipmentsData from '../models/equipmentsData'
 */
export default equipmentsData;
