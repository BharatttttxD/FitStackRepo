/**
 * ============================================================================
 * MODEL: Supplements Data (supplementsData.js)
 * ============================================================================
 * 
 * PURPOSE:
 * This file is the "Model" layer for the Supplements section.
 * In MVC architecture, the Model is responsible for holding the DATA.
 * 
 * IMAGE STRATEGY:
 * All images are stored locally in /public/images/supplements/
 * This ensures they ALWAYS load — no CDN hotlinking blocks.
 * 
 * Sources:
 *   - MuscleBlaze: Real photos downloaded from hkrtcdn.com
 *   - Optimum Nutrition: Real photos from optimumnutrition.co.in
 *   - Myprotein ON: Real photos from myprotein.co.in / thcdn.com
 *   - Other brands: AI-generated product-style images
 * 
 * BRANDS: MuscleBlaze, Optimum Nutrition, MuscleTech, Myprotein, GNC,
 *         Avvatar, Nutrabay, Amul, Ripped Up Nutrition, Dymatize
 * ============================================================================
 */

const supplementsData = [

  // ===================== MUSCLEBLAZE PRODUCTS =====================
  {
    id: "sup-1",
    name: "Biozyme Performance Whey",
    brand: "MuscleBlaze",
    price: 2799,
    category: "Whey Protein",
    image: "/images/supplements/mb-biozyme-whey.jpg",
    description: "25g protein per serving with enhanced absorption formula. Clinically tested for 50% higher protein absorption.",
    officialUrl: "https://www.muscleblaze.com/sv/muscleblaze-biozyme-performance-whey/SP-88093?navKey=VRNT-164773"
  },
  {
    id: "sup-2",
    name: "BCAA Pro",
    brand: "MuscleBlaze",
    price: 899,
    category: "BCAA",
    image: "/images/supplements/mb-bcaa-pro.jpg",
    description: "7g BCAA per serving in 2:1:1 ratio with glutamine. Supports muscle recovery and reduces fatigue during workouts.",
    officialUrl: "https://www.muscleblaze.com/sv/muscleblaze-bcaa-pro/SP-49553"
  },
  {
    id: "sup-3",
    name: "Super Gainer XXL",
    brand: "MuscleBlaze",
    price: 1999,
    category: "Mass Gainer",
    image: "/images/supplements/mb-super-gainer.jpg",
    description: "500+ calories per serving with 25g protein. Ideal for lean muscle gain and weight management.",
    officialUrl: "https://www.muscleblaze.com/sv/muscleblaze-super-gainer-xxl/SP-57485"
  },
  {
    id: "sup-4",
    name: "Creatine Monohydrate",
    brand: "MuscleBlaze",
    price: 699,
    category: "Creatine",
    image: "/images/supplements/mb-creatine.jpg",
    description: "3g creatine monohydrate per serving. Boosts strength, power, and high-intensity workout performance.",
    officialUrl: "https://www.muscleblaze.com/sv/muscleblaze-creatine-monohydrate/SP-60353"
  },
  {
    id: "sup-5",
    name: "Raw Whey Protein",
    brand: "MuscleBlaze",
    price: 1899,
    category: "Whey Protein",
    image: "/images/supplements/mb-raw-whey.jpg",
    description: "24g protein per serving with no added flavors or sweeteners. 80% protein concentrate with all essential amino acids.",
    officialUrl: "https://www.muscleblaze.com/sv/muscleblaze-raw-whey-protein/SP-46209"
  },

  // ===================== OPTIMUM NUTRITION (ON) PRODUCTS =====================
  {
    id: "sup-6",
    name: "Gold Standard 100% Whey",
    brand: "Optimum Nutrition",
    price: 4899,
    category: "Whey Protein",
    image: "/images/supplements/on-gold-standard-whey.jpg",
    description: "24g protein, 5.5g BCAAs per serving. World's #1 selling whey protein powder. Available in Double Rich Chocolate.",
    officialUrl: "https://www.optimumnutrition.co.in/products/gold-standard-100-whey-protein-powder-double-rich-chocolate-1118950"
  },
  {
    id: "sup-7",
    name: "Serious Mass Gainer",
    brand: "Optimum Nutrition",
    price: 5499,
    category: "Mass Gainer",
    image: "/images/supplements/on-serious-mass.webp",
    description: "1,250 calories and 50g protein per serving. High-calorie weight gainer with 25 vitamins and minerals.",
    officialUrl: "https://www.optimumnutrition.co.in/products/serious-mass-high-protein-weight-gain-powder-chocolate-peanut-butter"
  },
  {
    id: "sup-8",
    name: "Gold Standard BCAA",
    brand: "Optimum Nutrition",
    price: 1799,
    category: "BCAA",
    image: "/images/supplements/on-bcaa.jpg",
    description: "5g BCAAs in 2:1:1 ratio with rhodiola and electrolytes. Supports endurance and muscle recovery.",
    officialUrl: "https://www.optimumnutrition.co.in/products/gold-standard-bcaa-train-sustain-powder-266-g-strawberry-kiwi"
  },

  // ===================== MUSCLETECH PRODUCTS =====================
  {
    id: "sup-9",
    name: "NitroTech Whey Protein",
    brand: "MuscleTech",
    price: 3999,
    category: "Whey Protein",
    image: "/images/supplements/mt-nitrotech.png",
    description: "30g protein per serving with creatine and amino acids. Scientifically engineered for superior muscle building.",
    officialUrl: "https://www.muscletech.in/muscle-building/muscletech-nitro-tech-whey-protein/"
  },
  {
    id: "sup-10",
    name: "Cell-Tech Creatine",
    brand: "MuscleTech",
    price: 2499,
    category: "Creatine",
    image: "/images/supplements/mt-celltech.png",
    description: "7g creatine per serving with HPLC-tested quality. Multi-stage carb blend for enhanced creatine transport.",
    officialUrl: "https://www.muscletech.in/muscle-building/muscletech-cell-tech-creatine/"
  },
  {
    id: "sup-11",
    name: "Mass Tech Extreme 2000",
    brand: "MuscleTech",
    price: 4299,
    category: "Mass Gainer",
    image: "/images/supplements/mt-masstech.png",
    description: "2000 calories and 80g protein per serving. 400g carbs for maximum mass-building potential.",
    officialUrl: "https://www.muscletech.in/muscle-building/muscletech-mass-tech-extreme-2000/"
  },

  // ===================== MYPROTEIN PRODUCTS =====================
  {
    id: "sup-12",
    name: "Impact Whey Protein",
    brand: "Myprotein",
    price: 1999,
    category: "Whey Protein",
    image: "/images/supplements/mp-impact-whey.jpg",
    description: "21g protein per serving from UK's #1 sports nutrition brand. Over 40 flavors. Low sugar and fat content.",
    officialUrl: "https://www.myprotein.co.in/sports-nutrition/impact-whey-protein/10530943.html"
  },
  {
    id: "sup-13",
    name: "Impact Whey Isolate",
    brand: "Myprotein",
    price: 2799,
    category: "Isolate",
    image: "/images/supplements/mp-impact-isolate.jpg",
    description: "23g protein per serving with less than 1g fat and sugar. 90% protein content for lean muscle support.",
    officialUrl: "https://www.myprotein.co.in/sports-nutrition/impact-whey-isolate/10530911.html"
  },
  {
    id: "sup-14",
    name: "Creatine Monohydrate Powder",
    brand: "Myprotein",
    price: 999,
    category: "Creatine",
    image: "/images/supplements/mp-creatine.png",
    description: "3g creatine monohydrate per serving. Improves physical performance in high-intensity training. Unflavored.",
    officialUrl: "https://www.myprotein.co.in/sports-nutrition/creatine-monohydrate-powder/10852500.html"
  },

  // ===================== GNC PRODUCTS =====================
  {
    id: "sup-15",
    name: "Pro Performance Whey Protein",
    brand: "GNC",
    price: 3499,
    category: "Whey Protein",
    image: "/images/supplements/gnc-pro-whey.png",
    description: "24g protein per serving with 5.5g BCAAs. Rapid dissolving formula for easy mixing. Chocolate Supreme flavor.",
    officialUrl: "https://www.gncindia.com/product/gnc-pro-performance-100-whey-protein-4-lbs-chocolate-supreme"
  },
  {
    id: "sup-16",
    name: "AMP Gold Series Whey Advanced",
    brand: "GNC",
    price: 4999,
    category: "Whey Protein",
    image: "/images/supplements/gnc-amp-whey.png",
    description: "24g premium whey protein isolate per serving. Microfiltered for maximum purity with digestive enzymes.",
    officialUrl: "https://www.gncindia.com/product/gnc-amp-gold-series-whey-advanced"
  },

  // ===================== AVVATAR PRODUCTS =====================
  {
    id: "sup-17",
    name: "Absolute 100% Whey Protein",
    brand: "Avvatar",
    price: 2499,
    category: "Whey Protein",
    image: "/images/supplements/avvatar-whey.png",
    description: "24g protein per serving sourced from fresh A2 cow milk. No amino spiking, 100% honest label.",
    officialUrl: "https://www.avvatarindia.com/products/whey-protein"
  },
  {
    id: "sup-18",
    name: "100% Performance Whey",
    brand: "Avvatar",
    price: 3199,
    category: "Isolate",
    image: "/images/supplements/avvatar-perf-whey.png",
    description: "28g protein per serving with less than 1g fat. Ultra-filtered whey isolate for fast absorption.",
    officialUrl: "https://www.avvatarindia.com/products/100-performance-whey"
  },
  {
    id: "sup-19",
    name: "Muscle Gainer",
    brand: "Avvatar",
    price: 1599,
    category: "Mass Gainer",
    image: "/images/supplements/avvatar-gainer.png",
    description: "Complex carbs with 20g protein per serving. Made from real cow milk. Clean calories for lean muscle gain.",
    officialUrl: "https://www.avvatarindia.com/collections/whey-protein"
  },

  // ===================== NUTRABAY PRODUCTS =====================
  {
    id: "sup-20",
    name: "Gold Whey Protein Concentrate",
    brand: "Nutrabay",
    price: 2199,
    category: "Whey Protein",
    image: "/images/supplements/nutrabay-gold-whey.png",
    description: "26g protein per serving with BCAA and glutamic acid. Lab-tested raw whey from USA/Europe.",
    officialUrl: "https://www.nutrabay.com/product/nutrabay-gold-whey-protein-concentrate/"
  },
  {
    id: "sup-21",
    name: "Gold Tri-Blend Whey Protein",
    brand: "Nutrabay",
    price: 2899,
    category: "Whey Protein",
    image: "/images/supplements/nutrabay-tri-blend.png",
    description: "Blend of concentrate, isolate & hydrolysed whey. 28g protein per serving with digestive enzymes.",
    officialUrl: "https://www.nutrabay.com/product/nutrabay-gold-tri-blend-whey-protein/"
  },
  {
    id: "sup-22",
    name: "Daily Multivitamin",
    brand: "Nutrabay",
    price: 499,
    category: "Vitamins",
    image: "/images/supplements/nutrabay-multivitamin.png",
    description: "Essential vitamins and minerals for daily health support. 30+ vital nutrients in one tablet.",
    officialUrl: "https://www.nutrabay.com/catalog/multivitamins/"
  },
  {
    id: "sup-23",
    name: "BCAA 2:1:1",
    brand: "Nutrabay",
    price: 799,
    category: "BCAA",
    image: "/images/supplements/nutrabay-bcaa.png",
    description: "BCAA in clinical 2:1:1 ratio with electrolytes. Reduces muscle soreness and speeds recovery.",
    officialUrl: "https://www.nutrabay.com/catalog/bcaa/"
  },

  // ===================== AMUL PRODUCTS =====================
  {
    id: "sup-24",
    name: "High Protein Whey (Chocolate)",
    brand: "Amul",
    price: 1899,
    category: "Whey Protein",
    image: "/images/supplements/amul-whey.png",
    description: "24g protein per serving from India's trusted dairy brand. Made from 100% vegetarian whey. Rich chocolate flavor.",
    officialUrl: "https://shop.amul.com/collections/protein"
  },
  {
    id: "sup-25",
    name: "Protein Lassi",
    brand: "Amul",
    price: 60,
    category: "Protein Drink",
    /* Quota ran out — branded placeholder will show automatically */
    image: "/images/supplements/amul-lassi.avif",
    description: "15g protein per bottle. Ready-to-drink refreshing lassi infused with high-quality whey protein.",
    officialUrl: "https://shop.amul.com/collections/protein"
  },

  // ===================== RIPPED UP NUTRITION PRODUCTS =====================
  {
    id: "sup-26",
    name: "Whey Protein Blend",
    brand: "Ripped Up Nutrition",
    price: 2099,
    category: "Whey Protein",
    /* Quota ran out — branded placeholder will show automatically */
    image: "/images/supplements/run-protein.webp",
    description: "25g protein per serving. Premium whey blend with concentrate and isolate for sustained release.",
    officialUrl: "https://rippedupnutrition.com/collections/whey-protein"
  },
  {
    id: "sup-27",
    name: "Pre-Workout Ignite",
    brand: "Ripped Up Nutrition",
    price: 1199,
    category: "Pre-Workout",
    /* Quota ran out — branded placeholder will show automatically */
    image: "/images/supplements/run-pre.webp",
    description: "High-stimulant pre-workout for intense training sessions. Beta-alanine, caffeine & L-citrulline combo.",
    officialUrl: "https://rippedupnutrition.com/collections/pre-workout"
  },

  // ===================== DYMATIZE PRODUCTS =====================
  {
    id: "sup-28",
    name: "ISO100 Hydrolyzed Whey Isolate",
    brand: "Dymatize",
    price: 5299,
    category: "Isolate",
    image: "/images/supplements/dymatize-iso100.png",
    description: "25g protein per serving, 5.5g BCAAs. 100% hydrolyzed whey isolate for ultra-fast absorption. Gluten free.",
    officialUrl: "https://www.dymatize.com/products/iso100"
  },
  {
    id: "sup-29",
    name: "Elite 100% Whey Protein",
    brand: "Dymatize",
    price: 3799,
    category: "Whey Protein",
    image: "/images/supplements/dymatize-elite.png",
    description: "25g protein per serving with 5.5g BCAAs and 2.7g Leucine. Fast-digesting formula for post-workout recovery.",
    officialUrl: "https://www.dymatize.com/products/elite-whey"
  },
  {
    id: "sup-30",
    name: "Super Mass Gainer",
    brand: "Dymatize",
    price: 4499,
    category: "Mass Gainer",
    image: "/images/supplements/dymatize-super-mass.png",
    description: "1,310 calories and 52g protein per serving. 10.7g BCAAs with creatine monohydrate for mass building.",
    officialUrl: "https://www.dymatize.com/products/super-mass-gainer"
  }
];

export default supplementsData;
