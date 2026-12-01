/* ==========================================================================
   FUSION API — PRODUCT & CATEGORY DATA
   Single source of truth for the FUSION Health Cafe catalogue. The Express
   server in server.js reads this module and serves it over HTTP; the
   frontend (js/api.js) no longer holds any product data of its own — it
   only fetches from this API.
   ========================================================================== */

"use strict";

/* Root-relative (leading slash) on purpose: this URL string gets embedded in
   a CSS custom property (--product-img-1/2) that's read by a url() declared
   in css/components.css. Per the CSS spec, a relative URL inside a custom
   property resolves against the stylesheet that consumes it, not the page —
   so a path without the leading slash would 404 against /css/images/... */
const IMAGE_DIR = "/images/fusionassets/";

/* Product id -> fusionassets filename base (without the trailing 1/2 or
   .jpg). Two catalogue items ("grilled-chicken-salad" and
   "schezwan-chicken-wrap") have no matching photography yet, so they are
   left out of this map and the frontend falls back to the icon banner. */
const IMAGE_BASE = {
  "chicken-doner-salad": "ChickenDonerSalad",
  "classic-chicken-salad": "ClassicChickenSalad",
  "chicken-caesar-salad": "ChickenCaesarSalad",
  "chicken-quinoa-salad": "ChickenandQuinoaSalad",
  "classic-egg-salad": "ClassicEggSalad",
  "quinoa-rich-salad": "QuinoaRichSalad",
  "paneer-tikka-salad": "PaneerTikkaSalad",
  "dutch-corn-salad": "DutchCornSalad",
  "mixed-veg-salad": "MixedVegSalad",

  "flavoured-chicken-brown-fried-ricebowl": "FlavouredChickenBrownFriedRicebowl",
  "fierystar-chicken-brown-fried-ricebowl": "FierystarChickenBrownFried",
  "kadai-chicken-brown-ricebowl": "KadaiChickenBrownRicebowl",
  "chicken-masala-brown-ricebowl": "ChickenMasalaBrownRicebowl",
  "mintspice-chicken-brown-ricebowl": "MintspiceChickenBrownRicebowl",
  "golden-egg-brown-fried-rice": "GoldenEggBrownFriedRice",

  "paneer-delight-brown-fried-rice-bowl": "PaneerDelightBrownFriedRice",
  "golden-spinach-brown-fried-rice-bowl": "GoldenSpinachBrownFriedRiceBowl",
  "paneer-bhurji-brown-rice-bowl": "PaneerBhurjiBrownRiceBowl",
  "paneer-masala-curry-ricebowl": "PaneerMasalaCurryRicebowl",

  "grilled-chicken-sandwich": "GrilledChickenSandwich",
  "chicken-tikka-sandwich": "ChickenTikkaSandwich",
  "creamy-dreamy-egg-sandwich": "CreamyDreamyEggSandwich",
  "spicy-bread-omelette": "SpicyBreadOmelette",
  "paneer-tikka-sandwich": "PaneerTikkaSandwich",
  "masala-french-toast": "MasalaFrenchToast",
  "almond-feast-french-toast": "AlmondFeastFrenchToast",
  "peanut-butter-mashed-banana-toast": "PeanutButterMashedBananaToast",

  "protein-pancakes": "ProteinPancakes",
  "classic-pancakes": "ClassicPancakes",
  "blueberry-pancakes": "BlueberryPancakes",
  "chocolate-pancakes": "ChocolatePancakes",
  "spinach-pancakes": "SpinachPancakes",
  "beetroot-pancakes": "BeetrootPancakes",

  "fusion-maharaja-wrap": "FusionsMaharajaWrap",
  "mighty-chicken-wrap": "MightyChickenWrap",
  "paneer-delight-wrap": "PaneerDelightWrap",
  "paneer-tikka-wrap": "PaneerTikkaWrap",
  "aloo-tikki-wrap": "AlooTikkiWrap",
  "freaky-egg-masala-wrap": "FreakyEggMasalaWrap",
  "creamy-egg-wrap": "CreamyEggWrap",

  "pre-workout-smoothie": "PreWorkoutSmoothie",
  "post-workout-smoothie": "PostWorkoutSmoothie",
  "peanut-butter-banana-smoothie": "PeanutButterBananaSmoothie",
  "almond-feast-smoothie": "AlmondFeastSmoothie",
  "choco-almond-smoothie": "ChocoAlmondSmoothie",
  "pistachio-smoothie": "PistachioSmoothie",
  "dry-fruit-smoothie": "DryFruitSmoothie",
  "kiwi-green-smoothie": "KiwiGreenSmoothie",
  "apple-smoothie": "AppleSmoothie",
  "green-over-smoothie": "GreenOverSmoothie",
  "blueberry-smoothie": "BlueberrySmoothie",
  "snickers-smoothie": "SnickersSmoothie",
  "watermelon-juice": "WatermelonJuice",
  "abc-juice": "ABCJuice",

  "choco-truffle-cake": "ChocoTruffleCake",
  "chocolate-brownies": "ChocolateBrownies",
  "lamington-choco-cake": "lamingtonchococake",
  "nutty-fruitty-cake": "NuttyFruittyCake",
  "dates-and-walnut-cake": "DatesandWalnutCake",
  "dryfruit-cake": "DryfruitCake",
  "ragi-chocolate-cake": "RagiChocolateCake",
  "walnut-banana-cake": "WalnutBananaCake",
  "coffee-cake": "CoffeeCake"
};

/* ---------- CATEGORIES ---------- */
const CATEGORIES = [
  { slug: "healthy-salads", name: "Healthy Salads", icon: "salad", gradient: "primary", desc: "Crisp greens, superfoods & lean protein toppings." },
  { slug: "veg-rice-bowls", name: "Healthy Veg Ricebowls", icon: "bowl", gradient: "green", desc: "Wholesome brown rice bowls with paneer & spinach." },
  { slug: "non-veg-rice-bowls", name: "Healthy Non-Veg Ricebowls", icon: "bowl", gradient: "cocoa", desc: "Grilled chicken & egg over brown rice or millets." },
  { slug: "sandwiches", name: "Healthy Sandwiches", icon: "sandwich", gradient: "citrus", desc: "Grilled sandwiches & French toasts, clean ingredients." },
  { slug: "wraps", name: "Wraps", icon: "wrap", gradient: "grape", desc: "Whole-wheat roti & paratha wraps, guilt-free filling." },
  { slug: "pancakes", name: "Healthy Pancakes", icon: "pancake", gradient: "warm", desc: "Protein-packed pancakes, naturally sweetened." },
  { slug: "smoothies", name: "Healthy Smoothies & Shakes", icon: "smoothie", gradient: "ocean", desc: "Pre/post workout blends, fresh juices & shakes." },
  { slug: "healthy-cakes", name: "Healthy Cakes", icon: "cake", gradient: "berry", desc: "Whole wheat, sugar-free indulgence." },
  { slug: "weekly-plans", name: "Weekly Plans", icon: "calendar", gradient: "grape", desc: "2x or 3x a day, fully customizable schedule.", isPlan: true },
  { slug: "monthly-plans", name: "Monthly Plans", icon: "calendar-range", gradient: "mint", desc: "Our most popular long-term subscription.", isPlan: true }
];

function p(id, name, categorySlug, category, icon, gradient, price, calories, protein, carbs, fat, fiber, sugar, rating, ratingCount, deliveryTime, badges, special, description, ingredients, preparation, benefits, servingSize, allergens) {
  const base = IMAGE_BASE[id];
  return {
    id, name, categorySlug, category, icon, gradient,
    price, oldPrice: null, calories, protein, carbs, fat, fiber, sugar,
    rating, ratingCount, deliveryTime, badges, special: !!special,
    description, ingredients, preparation, benefits,
    servingSize, allergens,
    image1: base ? IMAGE_DIR + base + "1.jpg" : null,
    image2: base ? IMAGE_DIR + base + "2.jpg" : null
  };
}

/* ---------- PRODUCTS (real FUSION Health Cafe menu) ---------- */
const PRODUCTS = [];

/* ---- HEALTHY SALADS ---- */
PRODUCTS.push(p("grilled-chicken-salad", "Fusion's Grilled Chicken Salad", "healthy-salads", "Healthy Salads", "salad", "primary", 169, 310, 26, 16, 12, 5, 5, 4.9, 214, "15-20 min", ["healthy"], true,
    "Our signature salad — grilled chicken breast over mixed greens with house dressing.",
    "Grilled chicken breast, mixed greens, cherry tomato, cucumber, house special dressing.",
    "Chicken grilled fresh to order, tossed with greens just before packing.",
    "High protein, low carb — our most-loved everyday salad.",
    "320g bowl", "Contains mustard (dressing)."));

PRODUCTS.push(p("chicken-doner-salad", "Chicken Doner Salad", "healthy-salads", "Healthy Salads", "salad", "primary", 159, 300, 24, 15, 13, 4, 5, 4.7, 96, "15-20 min", ["healthy"], false,
    "Doner-style spiced chicken over crisp salad greens.",
    "Spiced doner chicken, lettuce, onion, tomato, garlic dip.",
    "Chicken marinated and grilled doner-style, sliced fresh to order.",
    "High protein with bold spice, low in refined carbs.",
    "300g bowl", "Contains dairy (garlic dip)."));

PRODUCTS.push(p("classic-chicken-salad", "Classic Chicken Salad", "healthy-salads", "Healthy Salads", "salad", "primary", 149, 280, 22, 14, 11, 4, 4, 4.6, 88, "15-20 min", ["healthy"], false,
    "A simple, clean classic — chicken breast with garden greens.",
    "Boiled chicken breast, mixed greens, cucumber, carrot, light dressing.",
    "Chicken poached and shredded, tossed fresh to order.",
    "Lean protein with minimal fat — a everyday clean-eating staple.",
    "300g bowl", "None significant."));

PRODUCTS.push(p("chicken-caesar-salad", "Chicken Caesar Salad", "healthy-salads", "Healthy Salads", "salad", "primary", 149, 320, 23, 13, 16, 3, 3, 4.7, 121, "15-20 min", ["healthy"], false,
    "A lighter take on the classic Caesar, grilled chicken & parmesan.",
    "Grilled chicken, romaine lettuce, parmesan shavings, light Caesar dressing.",
    "Chicken grilled to order, dressing whisked fresh, no fried croutons.",
    "Good protein source with a satisfying, familiar flavour.",
    "300g bowl", "Contains dairy."));

PRODUCTS.push(p("chicken-quinoa-salad", "Chicken and Quinoa Salad", "healthy-salads", "Healthy Salads", "salad", "primary", 169, 340, 25, 22, 12, 6, 4, 4.8, 133, "15-20 min", ["healthy"], false,
    "Grilled chicken with protein-rich quinoa and fresh vegetables.",
    "Grilled chicken, quinoa, cherry tomato, cucumber, lemon dressing.",
    "Quinoa steamed fresh daily, chicken grilled to order.",
    "Complete protein pairing of chicken and quinoa, high in fiber.",
    "330g bowl", "None significant."));

PRODUCTS.push(p("classic-egg-salad", "Classic Egg Salad", "healthy-salads", "Healthy Salads", "salad", "primary", 139, 260, 15, 14, 14, 4, 4, 4.4, 52, "15-20 min", ["healthy"], false,
    "Boiled eggs over fresh greens with a light dressing.",
    "Boiled eggs, mixed greens, tomato, cucumber, light dressing.",
    "Eggs boiled fresh daily, sliced and tossed to order.",
    "Affordable everyday protein with essential vitamins.",
    "280g bowl", "Contains egg."));

PRODUCTS.push(p("quinoa-rich-salad", "Quinoa Rich Salad", "healthy-salads", "Healthy Salads", "salad", "primary", 149, 270, 10, 24, 10, 6, 5, 4.6, 71, "15-20 min", ["healthy"], false,
    "A fully plant-based bowl built around protein-rich quinoa.",
    "Quinoa, chickpeas, cucumber, bell pepper, lemon vinaigrette.",
    "Quinoa and chickpeas cooked fresh, tossed with citrus dressing.",
    "Plant protein and fiber for sustained, light energy.",
    "300g bowl", "None significant."));

PRODUCTS.push(p("paneer-tikka-salad", "Paneer Tikka Salad", "healthy-salads", "Healthy Salads", "salad", "primary", 159, 300, 16, 16, 17, 4, 5, 4.7, 98, "15-20 min", ["healthy"], false,
    "Grilled tandoori paneer cubes over fresh crunchy greens.",
    "Tandoori paneer, mixed greens, onion, capsicum, mint dressing.",
    "Paneer marinated and grilled tikka-style, tossed fresh to order.",
    "Vegetarian protein with bold tandoori flavour.",
    "300g bowl", "Contains dairy."));

PRODUCTS.push(p("dutch-corn-salad", "Dutch Corn Salad", "healthy-salads", "Healthy Salads", "salad", "primary", 139, 230, 7, 26, 9, 5, 6, 4.4, 44, "15-20 min", ["healthy"], false,
    "Sweet corn and vegetables in a light, tangy dressing.",
    "Boiled corn, bell pepper, onion, tomato, tangy dressing.",
    "Corn boiled fresh, vegetables diced and tossed to order.",
    "Fiber-rich and naturally sweet, a light vegetarian option.",
    "280g bowl", "None significant."));

PRODUCTS.push(p("mixed-veg-salad", "Mixed Veg Salad", "healthy-salads", "Healthy Salads", "salad", "primary", 139, 210, 6, 22, 8, 6, 6, 4.5, 60, "15-20 min", ["healthy"], false,
    "A rainbow bowl of fresh seasonal vegetables.",
    "Cucumber, carrot, cabbage, tomato, bell pepper, light dressing.",
    "Vegetables hand-cut fresh daily, tossed to order.",
    "Wide range of vitamins from seasonal produce, very low calorie.",
    "280g bowl", "None significant."));

/* ---- HEALTHY NON-VEG RICEBOWLS ---- */
PRODUCTS.push(p("flavoured-chicken-brown-fried-ricebowl", "Flavoured Chicken Brown Fried Ricebowl", "non-veg-rice-bowls", "Healthy Non-Veg Ricebowls", "bowl", "cocoa", 159, 420, 26, 48, 12, 4, 4, 4.7, 142, "25-30 min", ["healthy"], false,
    "House-flavoured chicken tossed with brown fried rice.",
    "Chicken, brown rice, mixed vegetables, house seasoning.",
    "Chicken stir-fried and tossed with pre-cooked brown rice on high heat.",
    "Balanced protein and complex carbs from brown rice.",
    "380g bowl", "May contain soy."));

PRODUCTS.push(p("fierystar-chicken-brown-fried-ricebowl", "Fierystar Chicken Brown Fried Ricebowl", "non-veg-rice-bowls", "Healthy Non-Veg Ricebowls", "bowl", "cocoa", 159, 430, 27, 47, 13, 4, 4, 4.7, 118, "25-30 min", ["healthy", "new"], false,
    "A spicier take on our signature chicken fried ricebowl.",
    "Chicken, brown rice, mixed vegetables, fiery house sauce.",
    "Chicken wok-tossed with brown rice and a spicy signature sauce.",
    "High protein meal with a bold, spicy kick.",
    "380g bowl", "May contain soy."));

PRODUCTS.push(p("kadai-chicken-brown-ricebowl", "Kadai Chicken Brown Ricebowl", "non-veg-rice-bowls", "Healthy Non-Veg Ricebowls", "bowl", "cocoa", 179, 450, 28, 46, 15, 5, 4, 4.8, 176, "25-30 min", ["healthy"], true,
    "Classic kadai-style chicken curry served over brown rice.",
    "Chicken kadai masala, brown rice, bell pepper, onion.",
    "Chicken slow-cooked kadai-style with whole spices, served over steamed brown rice.",
    "Rich in protein, iron and warming Indian spices.",
    "400g bowl", "None significant."));

PRODUCTS.push(p("chicken-masala-brown-ricebowl", "Chicken Masala Brown Ricebowl", "non-veg-rice-bowls", "Healthy Non-Veg Ricebowls", "bowl", "cocoa", 179, 440, 27, 47, 14, 5, 4, 4.6, 84, "25-30 min", ["healthy"], false,
    "Home-style chicken masala over wholesome brown rice.",
    "Chicken masala, brown rice, onion-tomato gravy.",
    "Chicken simmered in a home-style masala gravy, served over brown rice.",
    "Comfort-food macros with a lean protein base.",
    "400g bowl", "None significant."));

PRODUCTS.push(p("mintspice-chicken-brown-ricebowl", "Mintspice Chicken Brown Ricebowl", "non-veg-rice-bowls", "Healthy Non-Veg Ricebowls", "bowl", "cocoa", 189, 440, 28, 45, 14, 5, 4, 4.7, 69, "25-30 min", ["healthy", "new"], false,
    "Chicken cooked in a fresh mint-forward spice blend.",
    "Chicken, mint-coriander masala, brown rice.",
    "Chicken marinated in mint-coriander paste, cooked and served over brown rice.",
    "Fresh herb-forward flavour with a lean protein profile.",
    "400g bowl", "None significant."));

PRODUCTS.push(p("golden-egg-brown-fried-rice", "Golden Egg Brown Fried Rice", "non-veg-rice-bowls", "Healthy Non-Veg Ricebowls", "bowl", "cocoa", 139, 380, 16, 50, 12, 4, 3, 4.5, 61, "20-25 min", ["healthy"], false,
    "Egg fried brown rice tossed with vegetables.",
    "Scrambled egg, brown rice, mixed vegetables, light soy seasoning.",
    "Eggs scrambled and wok-tossed with brown rice and vegetables.",
    "An affordable, protein-boosted comfort bowl.",
    "360g bowl", "Contains egg, may contain soy."));

/* ---- HEALTHY VEG RICEBOWLS ---- */
PRODUCTS.push(p("paneer-delight-brown-fried-rice-bowl", "Paneer Delight Brown Fried Rice Bowl", "veg-rice-bowls", "Healthy Veg Ricebowls", "bowl", "green", 159, 400, 18, 46, 15, 5, 4, 4.7, 104, "20-25 min", ["healthy"], false,
    "Paneer cubes tossed with brown fried rice and vegetables.",
    "Paneer, brown rice, mixed vegetables, house seasoning.",
    "Paneer pan-seared and wok-tossed with brown rice on high heat.",
    "Vegetarian protein with complex carbs from brown rice.",
    "380g bowl", "Contains dairy."));

PRODUCTS.push(p("golden-spinach-brown-fried-rice-bowl", "Golden Spinach Brown Fried Rice Bowl", "veg-rice-bowls", "Healthy Veg Ricebowls", "bowl", "green", 139, 350, 11, 48, 11, 6, 3, 4.5, 58, "20-25 min", ["healthy"], false,
    "Spinach-forward fried brown rice, light and iron-rich.",
    "Sautéed spinach, brown rice, garlic, light seasoning.",
    "Spinach sautéed with garlic and tossed with brown rice.",
    "Rich in iron and fiber, a light vegetarian bowl.",
    "360g bowl", "None significant."));

PRODUCTS.push(p("paneer-bhurji-brown-rice-bowl", "Paneer Bhurji Brown Rice Bowl", "veg-rice-bowls", "Healthy Veg Ricebowls", "bowl", "green", 169, 410, 19, 44, 17, 5, 4, 4.7, 92, "20-25 min", ["healthy"], false,
    "Scrambled spiced paneer bhurji served over brown rice.",
    "Paneer bhurji, brown rice, onion-tomato masala.",
    "Paneer crumbled and cooked bhurji-style with spices, served over rice.",
    "High-protein vegetarian comfort food.",
    "380g bowl", "Contains dairy."));

PRODUCTS.push(p("paneer-masala-curry-ricebowl", "Paneer Masala Curry Ricebowl", "veg-rice-bowls", "Healthy Veg Ricebowls", "bowl", "green", 179, 420, 20, 46, 17, 5, 5, 4.8, 137, "20-25 min", ["healthy"], true,
    "Paneer simmered in a rich home-style masala curry over brown rice.",
    "Paneer, onion-tomato masala gravy, brown rice.",
    "Paneer simmered in a slow-cooked masala gravy, served over steamed brown rice.",
    "Satisfying vegetarian protein with warming Indian spices.",
    "400g bowl", "Contains dairy."));

/* ---- HEALTHY SANDWICHES ---- */
PRODUCTS.push(p("grilled-chicken-sandwich", "Grilled Chicken Sandwich", "sandwiches", "Healthy Sandwiches", "sandwich", "citrus", 139, 320, 22, 30, 12, 4, 4, 4.7, 128, "15-20 min", ["healthy"], true,
    "Grilled chicken breast on multigrain bread with fresh veggies.",
    "Grilled chicken, multigrain bread, lettuce, tomato, light sauce.",
    "Chicken grilled fresh to order, bread lightly toasted.",
    "High protein lunch option with balanced carbs.",
    "2 slices, 250g", "Contains gluten."));

PRODUCTS.push(p("chicken-tikka-sandwich", "Chicken Tikka Sandwich", "sandwiches", "Healthy Sandwiches", "sandwich", "citrus", 139, 330, 21, 31, 13, 4, 4, 4.6, 79, "15-20 min", ["healthy"], false,
    "Tandoori chicken tikka layered in a multigrain sandwich.",
    "Chicken tikka, multigrain bread, onion, mint chutney.",
    "Chicken marinated and grilled tikka-style, assembled fresh to order.",
    "Bold tandoori flavour with a lean protein base.",
    "2 slices, 250g", "Contains gluten, dairy."));

PRODUCTS.push(p("creamy-dreamy-egg-sandwich", "Creamy Dreamy Egg Sandwich", "sandwiches", "Healthy Sandwiches", "sandwich", "citrus", 129, 300, 14, 28, 14, 3, 4, 4.5, 67, "15-20 min", ["healthy"], false,
    "Creamy egg mayo filling on soft multigrain bread.",
    "Boiled egg, light mayo, multigrain bread, herbs.",
    "Eggs boiled fresh, mashed with a light dressing, assembled to order.",
    "A comforting, protein-rich everyday classic.",
    "2 slices, 230g", "Contains egg, gluten."));

PRODUCTS.push(p("spicy-bread-omelette", "Spicy Bread Omelette", "sandwiches", "Healthy Sandwiches", "sandwich", "citrus", 119, 290, 13, 26, 13, 3, 3, 4.4, 51, "15-20 min", ["healthy"], false,
    "A spiced omelette griddled together with multigrain bread.",
    "Egg, onion, green chili, multigrain bread.",
    "Egg whisked with spices and griddled together with bread.",
    "Quick protein-rich breakfast option.",
    "2 slices, 220g", "Contains egg, gluten."));

PRODUCTS.push(p("paneer-tikka-sandwich", "Paneer Tikka Sandwich", "sandwiches", "Healthy Sandwiches", "sandwich", "citrus", 139, 310, 15, 30, 14, 4, 4, 4.6, 73, "15-20 min", ["healthy"], false,
    "Grilled paneer tikka layered in a multigrain sandwich.",
    "Paneer tikka, multigrain bread, onion, mint chutney.",
    "Paneer marinated and grilled tikka-style, assembled fresh to order.",
    "Vegetarian protein with bold tandoori flavour.",
    "2 slices, 250g", "Contains gluten, dairy."));

PRODUCTS.push(p("masala-french-toast", "Masala French Toast", "sandwiches", "Healthy Sandwiches", "sandwich", "citrus", 129, 280, 11, 27, 12, 3, 4, 4.5, 48, "15-20 min", ["healthy"], false,
    "Savoury spiced French toast, griddled fresh.",
    "Egg, multigrain bread, onion, spices.",
    "Bread dipped in a spiced egg batter and griddled fresh to order.",
    "A savoury protein-rich breakfast twist on a classic.",
    "2 slices, 220g", "Contains egg, gluten."));

PRODUCTS.push(p("almond-feast-french-toast", "Almond Feast French Toast", "sandwiches", "Healthy Sandwiches", "sandwich", "citrus", 129, 320, 12, 32, 15, 4, 8, 4.6, 55, "15-20 min", ["healthy"], false,
    "Sweet French toast topped with almonds and honey drizzle.",
    "Egg, multigrain bread, almonds, honey.",
    "Bread dipped in a light egg batter, griddled and topped with almonds.",
    "A satisfying sweet-breakfast option with healthy fats.",
    "2 slices, 220g", "Contains egg, gluten, tree nuts (almonds)."));

PRODUCTS.push(p("peanut-butter-mashed-banana-toast", "Peanut Butter Mashed Banana Toast", "sandwiches", "Healthy Sandwiches", "sandwich", "citrus", 119, 310, 10, 34, 13, 4, 10, 4.7, 89, "15-20 min", ["healthy"], false,
    "Multigrain toast topped with peanut butter and mashed banana.",
    "Multigrain bread, peanut butter, banana.",
    "Bread lightly toasted, spread with peanut butter and fresh mashed banana.",
    "Naturally sweetened with fruit, good source of healthy fats.",
    "2 slices, 200g", "Contains peanuts, gluten."));

/* ---- HEALTHY PANCAKES ---- */
PRODUCTS.push(p("protein-pancakes", "Protein Pancakes", "pancakes", "Healthy Pancakes", "pancake", "warm", 149, 350, 22, 34, 9, 4, 7, 4.8, 132, "20-25 min", ["healthy"], true,
    "Whey-boosted pancakes for a high-protein breakfast.",
    "Oat flour, whey protein, egg, honey drizzle.",
    "Griddled fresh to order on a low-oil non-stick pan.",
    "High protein breakfast that curbs cravings and supports recovery.",
    "3 pancakes, 220g", "Contains gluten, dairy, egg."));

PRODUCTS.push(p("classic-pancakes", "Classic Pancakes", "pancakes", "Healthy Pancakes", "pancake", "warm", 129, 320, 10, 40, 9, 3, 8, 4.5, 74, "20-25 min", ["healthy"], false,
    "Fluffy multigrain pancakes, a comforting classic.",
    "Multigrain flour, egg, milk, honey drizzle.",
    "Griddled fresh to order on a low-oil non-stick pan.",
    "A wholesome everyday breakfast staple.",
    "3 pancakes, 210g", "Contains gluten, dairy, egg."));

PRODUCTS.push(p("blueberry-pancakes", "Blueberry Pancakes", "pancakes", "Healthy Pancakes", "pancake", "warm", 149, 330, 10, 42, 9, 4, 10, 4.7, 103, "20-25 min", ["healthy"], false,
    "Multigrain pancakes studded with fresh blueberries.",
    "Multigrain flour, fresh blueberries, egg, honey drizzle.",
    "Blueberries folded into the batter, griddled fresh to order.",
    "Antioxidant-rich fruit with naturally sweet flavour.",
    "3 pancakes, 220g", "Contains gluten, dairy, egg."));

PRODUCTS.push(p("chocolate-pancakes", "Chocolate Pancakes", "pancakes", "Healthy Pancakes", "pancake", "warm", 139, 340, 11, 40, 11, 4, 11, 4.7, 96, "20-25 min", ["healthy"], false,
    "Cacao-rich pancakes with a naturally sweetened drizzle.",
    "Multigrain flour, cacao powder, egg, honey drizzle.",
    "Griddled fresh to order on a low-oil non-stick pan.",
    "Chocolate cravings satisfied without the sugar spike.",
    "3 pancakes, 220g", "Contains gluten, dairy, egg."));

PRODUCTS.push(p("spinach-pancakes", "Spinach Pancakes", "pancakes", "Healthy Pancakes", "pancake", "warm", 129, 290, 10, 34, 9, 5, 6, 4.4, 42, "20-25 min", ["healthy"], false,
    "Savoury green pancakes with spinach folded into the batter.",
    "Multigrain flour, spinach purée, egg.",
    "Spinach blended into the batter, griddled fresh to order.",
    "A sneaky way to add greens to your plate.",
    "3 pancakes, 210g", "Contains gluten, egg."));

PRODUCTS.push(p("beetroot-pancakes", "Beetroot Pancakes", "pancakes", "Healthy Pancakes", "pancake", "warm", 129, 300, 9, 38, 8, 4, 9, 4.5, 47, "20-25 min", ["healthy"], false,
    "Naturally pink pancakes with beetroot folded into the batter.",
    "Multigrain flour, beetroot purée, egg, honey drizzle.",
    "Beetroot blended into the batter, griddled fresh to order.",
    "Naturally sweetened and rich in folate.",
    "3 pancakes, 210g", "Contains gluten, egg."));

/* ---- WRAPS ---- */
PRODUCTS.push(p("fusion-maharaja-wrap", "Fusion's Maharaja Wrap", "wraps", "Wraps", "wrap", "grape", 159, 380, 22, 36, 14, 4, 5, 4.9, 187, "15-20 min", ["healthy"], true,
    "Our signature loaded wrap with a whole-wheat roti base.",
    "Spiced chicken, whole-wheat roti, house sauce, fresh vegetables.",
    "Filling cooked fresh and rolled to order in a whole-wheat roti.",
    "A hearty, protein-rich wrap and our best-selling signature item.",
    "280g wrap", "Contains gluten."));

PRODUCTS.push(p("mighty-chicken-wrap", "Mighty Chicken Wrap", "wraps", "Wraps", "wrap", "grape", 149, 360, 21, 34, 13, 4, 4, 4.7, 108, "15-20 min", ["healthy"], false,
    "Grilled chicken rolled in a whole-wheat wrap with fresh veggies.",
    "Grilled chicken, whole-wheat roti, lettuce, sauce.",
    "Chicken grilled fresh to order, rolled tight in whole-wheat roti.",
    "A filling, high-protein wrap for on-the-go eating.",
    "270g wrap", "Contains gluten."));

PRODUCTS.push(p("schezwan-chicken-wrap", "Schezwan Chicken Wrap", "wraps", "Wraps", "wrap", "grape", 149, 370, 21, 35, 14, 4, 5, 4.6, 82, "15-20 min", ["healthy"], false,
    "Spicy Schezwan chicken rolled in a whole-wheat wrap.",
    "Chicken, Schezwan sauce, whole-wheat roti, vegetables.",
    "Chicken tossed in Schezwan sauce, rolled fresh to order.",
    "Bold Indo-Chinese flavour with a lean protein base.",
    "270g wrap", "Contains gluten, may contain soy."));

PRODUCTS.push(p("paneer-delight-wrap", "Paneer Delight Wrap", "wraps", "Wraps", "wrap", "grape", 139, 330, 14, 34, 13, 5, 4, 4.6, 76, "15-20 min", ["healthy"], false,
    "Spiced paneer rolled in a whole-wheat wrap with fresh veggies.",
    "Paneer, whole-wheat roti, onion, capsicum, sauce.",
    "Paneer sautéed with spices, rolled fresh to order.",
    "Vegetarian protein in a portable, satisfying wrap.",
    "260g wrap", "Contains gluten, dairy."));

PRODUCTS.push(p("paneer-tikka-wrap", "Paneer Tikka Wrap", "wraps", "Wraps", "wrap", "grape", 139, 340, 15, 33, 14, 4, 4, 4.6, 69, "15-20 min", ["healthy"], false,
    "Tandoori paneer tikka rolled in a whole-wheat wrap.",
    "Paneer tikka, whole-wheat roti, onion, mint chutney.",
    "Paneer marinated and grilled tikka-style, rolled fresh to order.",
    "Bold tandoori flavour with vegetarian protein.",
    "260g wrap", "Contains gluten, dairy."));

PRODUCTS.push(p("aloo-tikki-wrap", "Aloo Tikki Wrap", "wraps", "Wraps", "wrap", "grape", 139, 320, 8, 42, 11, 4, 5, 4.5, 58, "15-20 min", ["healthy"], false,
    "Spiced potato tikki rolled in a whole-wheat wrap.",
    "Potato tikki, whole-wheat roti, onion, chutney.",
    "Tikki shallow-fried on a low-oil pan, rolled fresh to order.",
    "A comforting vegetarian option with steady-release carbs.",
    "260g wrap", "Contains gluten."));

PRODUCTS.push(p("freaky-egg-masala-wrap", "Freaky Egg Masala Wrap", "wraps", "Wraps", "wrap", "grape", 139, 330, 14, 32, 15, 4, 4, 4.5, 53, "15-20 min", ["healthy"], false,
    "Spiced scrambled egg masala rolled in a whole-wheat wrap.",
    "Egg masala, whole-wheat roti, onion, chutney.",
    "Eggs scrambled with masala spices, rolled fresh to order.",
    "A protein-rich, bold-flavoured everyday wrap.",
    "260g wrap", "Contains gluten, egg."));

PRODUCTS.push(p("creamy-egg-wrap", "Creamy Egg Wrap", "wraps", "Wraps", "wrap", "grape", 139, 320, 13, 31, 14, 3, 4, 4.4, 46, "15-20 min", ["healthy"], false,
    "Creamy egg filling rolled in a soft whole-wheat wrap.",
    "Boiled egg, light mayo, whole-wheat roti, herbs.",
    "Eggs boiled fresh and mixed with a light dressing, rolled to order.",
    "A comforting, protein-rich everyday wrap.",
    "260g wrap", "Contains gluten, egg."));

/* ---- HEALTHY SMOOTHIES & SHAKES ---- */
PRODUCTS.push(p("pre-workout-smoothie", "Pre Workout Smoothie", "smoothies", "Healthy Smoothies & Shakes", "smoothie", "ocean", 149, 240, 10, 38, 5, 3, 18, 4.7, 91, "10-15 min", ["healthy"], false,
    "A light energizing blend to fuel your workout.",
    "Banana, oats, dates, almond milk.",
    "Blended fresh to order, no added refined sugar.",
    "Fast-digesting carbs for pre-workout energy.",
    "400ml cup", "Contains almonds (tree nuts)."));

PRODUCTS.push(p("post-workout-smoothie", "Post Workout Smoothie", "smoothies", "Healthy Smoothies & Shakes", "smoothie", "ocean", 149, 280, 20, 32, 6, 3, 16, 4.8, 124, "10-15 min", ["healthy"], true,
    "A protein-forward blend for post-workout recovery.",
    "Whey protein, banana, peanut butter, milk.",
    "Blended fresh to order immediately after your workout.",
    "High protein to support muscle recovery and repair.",
    "400ml cup", "Contains dairy, peanuts."));

PRODUCTS.push(p("peanut-butter-banana-smoothie", "Peanut Butter Banana Smoothie", "smoothies", "Healthy Smoothies & Shakes", "smoothie", "ocean", 139, 300, 12, 34, 12, 4, 18, 4.7, 88, "10-15 min", ["healthy"], false,
    "A creamy, satisfying classic combo blend.",
    "Peanut butter, banana, milk.",
    "Blended fresh to order, no added refined sugar.",
    "Healthy fats and natural sweetness in every sip.",
    "400ml cup", "Contains dairy, peanuts."));

PRODUCTS.push(p("almond-feast-smoothie", "Almond Feast Smoothie", "smoothies", "Healthy Smoothies & Shakes", "smoothie", "ocean", 139, 260, 9, 28, 11, 3, 16, 4.6, 57, "10-15 min", ["healthy"], false,
    "A nutty, creamy almond-forward blend.",
    "Almonds, banana, milk, honey.",
    "Blended fresh to order with soaked almonds.",
    "Rich in healthy fats and vitamin E.",
    "400ml cup", "Contains dairy, tree nuts (almonds)."));

PRODUCTS.push(p("choco-almond-smoothie", "Choco Almond Smoothie", "smoothies", "Healthy Smoothies & Shakes", "smoothie", "ocean", 149, 290, 11, 32, 12, 3, 18, 4.7, 79, "10-15 min", ["healthy"], false,
    "A chocolate-almond blend that tastes like dessert.",
    "Cacao powder, almonds, banana, milk.",
    "Blended fresh to order, no added refined sugar.",
    "Satisfies chocolate cravings with added protein and healthy fats.",
    "400ml cup", "Contains dairy, tree nuts (almonds)."));

PRODUCTS.push(p("pistachio-smoothie", "Pistachio Smoothie", "smoothies", "Healthy Smoothies & Shakes", "smoothie", "ocean", 149, 280, 10, 30, 12, 3, 17, 4.6, 48, "10-15 min", ["healthy", "new"], false,
    "A creamy, nutty pistachio blend.",
    "Pistachios, banana, milk, honey.",
    "Blended fresh to order with soaked pistachios.",
    "A source of healthy fats and antioxidants.",
    "400ml cup", "Contains dairy, tree nuts (pistachio)."));

PRODUCTS.push(p("dry-fruit-smoothie", "Dry Fruit Smoothie", "smoothies", "Healthy Smoothies & Shakes", "smoothie", "ocean", 159, 310, 12, 36, 12, 4, 19, 4.8, 102, "10-15 min", ["healthy"], false,
    "A rich blend loaded with assorted dry fruits.",
    "Mixed dry fruits, banana, milk.",
    "Dry fruits soaked and blended fresh to order.",
    "Dense in micronutrients and healthy fats.",
    "400ml cup", "Contains dairy, tree nuts."));

PRODUCTS.push(p("kiwi-green-smoothie", "Kiwi Green Smoothie", "smoothies", "Healthy Smoothies & Shakes", "smoothie", "ocean", 149, 190, 5, 34, 2, 5, 20, 4.6, 64, "10-15 min", ["healthy"], false,
    "A refreshing kiwi and spinach green blend.",
    "Kiwi, spinach, apple, coconut water.",
    "Blended fresh to order, no added sugar.",
    "High in vitamin C and gentle on digestion.",
    "400ml cup", "None significant."));

PRODUCTS.push(p("apple-smoothie", "Apple Smoothie", "smoothies", "Healthy Smoothies & Shakes", "smoothie", "ocean", 129, 170, 4, 32, 2, 4, 22, 4.4, 39, "10-15 min", ["healthy"], false,
    "A simple, naturally sweet apple blend.",
    "Apple, banana, milk.",
    "Blended fresh to order, no added sugar.",
    "A light, naturally sweet everyday option.",
    "400ml cup", "Contains dairy."));

PRODUCTS.push(p("green-over-smoothie", "Green Over Smoothie", "smoothies", "Healthy Smoothies & Shakes", "smoothie", "ocean", 129, 180, 5, 30, 3, 5, 15, 4.5, 45, "10-15 min", ["healthy"], false,
    "A leafy green detox-style blend.",
    "Spinach, cucumber, apple, mint.",
    "Blended fresh to order, no added sugar.",
    "Supports digestion with a gentle vitamin boost.",
    "400ml cup", "None significant."));

PRODUCTS.push(p("blueberry-smoothie", "Blueberry Smoothie", "smoothies", "Healthy Smoothies & Shakes", "smoothie", "ocean", 149, 220, 6, 36, 4, 4, 20, 4.7, 71, "10-15 min", ["healthy"], false,
    "A vibrant antioxidant-rich blueberry blend.",
    "Blueberries, banana, milk, honey.",
    "Blended fresh to order, no added refined sugar.",
    "Rich in antioxidants that support recovery.",
    "400ml cup", "Contains dairy."));

PRODUCTS.push(p("snickers-smoothie", "Snickers Smoothie", "smoothies", "Healthy Smoothies & Shakes", "smoothie", "ocean", 139, 300, 11, 32, 13, 3, 19, 4.6, 84, "10-15 min", ["healthy"], false,
    "A dessert-inspired peanut-chocolate blend.",
    "Peanut butter, cacao, banana, milk.",
    "Blended fresh to order, no added refined sugar.",
    "Satisfies dessert cravings with added protein.",
    "400ml cup", "Contains dairy, peanuts."));

PRODUCTS.push(p("watermelon-juice", "Watermelon Juice", "smoothies", "Healthy Smoothies & Shakes", "smoothie", "ocean", 129, 110, 2, 26, 0, 1, 22, 4.5, 41, "10-15 min", ["healthy"], false,
    "Fresh cold-pressed watermelon juice.",
    "Fresh watermelon, mint.",
    "Pressed fresh to order, no added sugar.",
    "Hydrating and naturally refreshing.",
    "400ml cup", "None significant."));

PRODUCTS.push(p("abc-juice", "ABC Juice", "smoothies", "Healthy Smoothies & Shakes", "smoothie", "ocean", 109, 140, 2, 32, 0, 4, 21, 4.6, 55, "10-15 min", ["healthy"], false,
    "Apple, Beetroot and Carrot — a classic detox juice.",
    "Apple, beetroot, carrot.",
    "Pressed fresh to order, no added sugar.",
    "Rich in antioxidants, folate and beta-carotene.",
    "350ml cup", "None significant."));

/* ---- HEALTHY CAKES ---- */
PRODUCTS.push(p("choco-truffle-cake", "Choco Truffle Cake", "healthy-cakes", "Healthy Cakes", "cake", "berry", 399, 340, 7, 38, 14, 4, 16, 4.8, 112, "20-25 min", ["healthy"], true,
    "A rich chocolate truffle cake, whole wheat and sugar-free.",
    "Whole wheat flour, dark cocoa, dates, flax egg.",
    "Baked fresh in small batches, sweetened only with dates.",
    "Satisfies chocolate cravings without any refined sugar.",
    "1 slice, 100g", "Contains gluten."));

PRODUCTS.push(p("chocolate-brownies", "Chocolate Brownies", "healthy-cakes", "Healthy Cakes", "cake", "berry", 399, 330, 7, 36, 14, 4, 15, 4.7, 96, "20-25 min", ["healthy"], false,
    "Fudgy whole wheat brownies, naturally sweetened.",
    "Whole wheat flour, dark cocoa, dates, walnuts.",
    "Baked fresh in small batches daily.",
    "A rich dessert without the sugar spike.",
    "1 piece, 90g", "Contains gluten, tree nuts (walnuts)."));

PRODUCTS.push(p("lamington-choco-cake", "Lamington Choco Cake", "healthy-cakes", "Healthy Cakes", "cake", "berry", 399, 350, 7, 40, 14, 3, 17, 4.6, 58, "20-25 min", ["healthy"], false,
    "Whole wheat sponge coated in chocolate and coconut.",
    "Whole wheat flour, cocoa, desiccated coconut, dates.",
    "Sponge baked fresh, coated in cocoa and coconut.",
    "A classic treat, made sugar-free.",
    "1 slice, 100g", "Contains gluten."));

PRODUCTS.push(p("nutty-fruitty-cake", "Nutty Fruitty Cake", "healthy-cakes", "Healthy Cakes", "cake", "berry", 399, 360, 8, 39, 15, 4, 16, 4.6, 49, "20-25 min", ["healthy"], false,
    "A wholesome cake loaded with nuts and dried fruit.",
    "Whole wheat flour, mixed nuts, dried fruit, dates.",
    "Baked fresh in small batches daily.",
    "Dense in healthy fats and micronutrients.",
    "1 slice, 100g", "Contains gluten, tree nuts."));

PRODUCTS.push(p("dates-and-walnut-cake", "Dates and Walnut Cake", "healthy-cakes", "Healthy Cakes", "cake", "berry", 399, 350, 7, 40, 13, 4, 18, 4.7, 66, "20-25 min", ["healthy"], false,
    "A moist cake sweetened naturally with dates and walnuts.",
    "Whole wheat flour, dates, walnuts, flax egg.",
    "Baked fresh in small batches, sweetened only with dates.",
    "Naturally sweetened with fiber-rich dates.",
    "1 slice, 100g", "Contains gluten, tree nuts (walnuts)."));

PRODUCTS.push(p("dryfruit-cake", "Dryfruit Cake", "healthy-cakes", "Healthy Cakes", "cake", "berry", 399, 360, 8, 38, 15, 4, 16, 4.6, 41, "20-25 min", ["healthy"], false,
    "A rich, dense cake loaded with assorted dry fruits.",
    "Whole wheat flour, mixed dry fruits, dates.",
    "Baked fresh in small batches daily.",
    "Dense in micronutrients and natural sweetness.",
    "1 slice, 100g", "Contains gluten, tree nuts."));

PRODUCTS.push(p("ragi-chocolate-cake", "Ragi Chocolate Cake", "healthy-cakes", "Healthy Cakes", "cake", "berry", 399, 320, 8, 37, 12, 5, 15, 4.7, 73, "20-25 min", ["healthy", "new"], false,
    "Finger-millet chocolate cake, whole wheat and sugar-free.",
    "Ragi (finger millet) flour, cocoa, dates, flax egg.",
    "Baked fresh in small batches, sweetened only with dates.",
    "Ragi adds calcium and fiber to a classic chocolate cake.",
    "1 slice, 100g", "Contains gluten."));

PRODUCTS.push(p("walnut-banana-cake", "Walnut Banana Cake", "healthy-cakes", "Healthy Cakes", "cake", "berry", 399, 340, 7, 39, 13, 4, 17, 4.6, 54, "20-25 min", ["healthy"], false,
    "A moist banana cake topped with crunchy walnuts.",
    "Whole wheat flour, ripe banana, walnuts, dates.",
    "Baked fresh in small batches daily.",
    "Naturally sweetened with banana and dates.",
    "1 slice, 100g", "Contains gluten, tree nuts (walnuts)."));

PRODUCTS.push(p("coffee-cake", "Coffee Cake", "healthy-cakes", "Healthy Cakes", "cake", "berry", 399, 330, 7, 38, 13, 4, 16, 4.6, 46, "20-25 min", ["healthy"], false,
    "A whole wheat sponge cake infused with real coffee.",
    "Whole wheat flour, brewed coffee, dates, flax egg.",
    "Baked fresh in small batches, sweetened only with dates.",
    "A grown-up treat with a gentle caffeine lift.",
    "1 slice, 100g", "Contains gluten."));

const DEFAULT_CUSTOMIZATIONS = [
  { id: "regular", label: "Regular" },
  { id: "brown-rice", label: "Brown Rice" },
  { id: "millets", label: "Millets" },
  { id: "white-rice", label: "White Rice" },
  { id: "whole-wheat-roti", label: "Whole Wheat Roti" },
  { id: "whole-wheat-paratha", label: "Whole Wheat Paratha" }
];

function sortProducts(products, sortKey) {
  const result = products.slice();
  switch (sortKey) {
    case "price-low": result.sort((a, b) => a.price - b.price); break;
    case "price-high": result.sort((a, b) => b.price - a.price); break;
    case "rating": result.sort((a, b) => b.rating - a.rating); break;
    case "protein": result.sort((a, b) => b.protein - a.protein); break;
    case "calories": result.sort((a, b) => a.calories - b.calories); break;
    default: result.sort((a, b) => b.ratingCount - a.ratingCount);
  }
  return result;
}

module.exports = { PRODUCTS, CATEGORIES, DEFAULT_CUSTOMIZATIONS, sortProducts };
