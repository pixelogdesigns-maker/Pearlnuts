/**
 * SAMPLE CATALOGUE. Prices come from the PearlNuts price list (50g, 100g, 250g, 500g, 1kg, in ₹).
 * Descriptions, benefits and nutrition are sample text and typical values for layout only.
 * TODO(client): replace with the store's real catalogue. When WISH Headless is connected, productService.ts
 * reads from the store and this file is no longer used.
 */
import { categoryImages, comboImages, productImages } from "@/config/images";
import { WEIGHTS } from "@/types";
import type { ArtLayer, ArtShape, ArtSpec, Category, CategorySlug, Combo, NutritionFacts, Product } from "@/types";

const layer = (shape: ArtShape, fill: string, edge: string, share = 1): ArtLayer => ({ shape, fill, edge, share });

interface RawProduct {
  slug: string;
  name: string;
  displayName?: string;
  category: CategorySlug;
  prices: [number, number, number, number, number];
  art: ArtSpec;
  nutrition?: NutritionFacts;
  bestSeller?: boolean;
}

const n = (energyKcal: number, proteinG: number, carbsG: number, fatG: number): NutritionFacts => ({
  energyKcal,
  proteinG,
  carbsG,
  fatG,
});

const cashew = layer("cashew", "#f3dda3", "#d2a95c");
const almond = layer("almond", "#b5753e", "#7c4a22");
const pistaShell = layer("pista-shell", "#e8d3a5", "#b09255");
const pistaKernel = layer("pista", "#a5c84a", "#6f9a2b");
const walnut = layer("walnut", "#c9a06b", "#8b6234");

const raw: RawProduct[] = [
  {
    slug: "cashew-w320",
    name: "Cashew W320",
    displayName: "Premium Cashew W320",
    category: "nuts",
    prices: [48, 95, 238, 475, 950],
    art: { layers: [cashew], count: 54 },
    nutrition: n(553, 18.2, 30.2, 43.9),
    bestSeller: true,
  },
  {
    slug: "almond-california",
    name: "Almond California",
    displayName: "California Almonds",
    category: "nuts",
    prices: [60, 120, 300, 600, 1200],
    art: { layers: [almond], count: 52 },
    nutrition: n(579, 21.2, 21.6, 49.9),
    bestSeller: true,
  },
  {
    slug: "pista-without-shell",
    name: "Pista Without Shell",
    displayName: "Pistachios",
    category: "nuts",
    prices: [145, 290, 725, 1450, 2900],
    art: { layers: [pistaKernel], count: 60, scale: 1.05 },
    nutrition: n(560, 20.2, 27.2, 45.3),
    bestSeller: true,
  },
  {
    slug: "pista-with-shell",
    name: "Pista With Shell",
    category: "nuts",
    prices: [100, 200, 500, 1000, 2000],
    art: { layers: [pistaShell], count: 50 },
    nutrition: n(560, 20.2, 27.2, 45.3),
  },
  {
    slug: "walnut",
    name: "Walnut",
    displayName: "Walnuts",
    category: "nuts",
    prices: [75, 150, 375, 750, 1500],
    art: { layers: [walnut], count: 34, scale: 1.05 },
    nutrition: n(654, 15.2, 13.7, 65.2),
    bestSeller: true,
  },
  {
    slug: "black-raisins",
    name: "Black Raisins",
    category: "dry-fruits",
    prices: [29, 58, 145, 290, 580],
    art: { layers: [layer("raisin", "#2f2840", "#120e1c")], count: 90 },
    nutrition: n(299, 3.1, 79.2, 0.5),
    bestSeller: true,
  },
  {
    slug: "green-raisins",
    name: "Green Raisins",
    category: "dry-fruits",
    prices: [28, 56, 140, 280, 560],
    art: { layers: [layer("raisin", "#c4c93e", "#8e9420")], count: 90 },
    nutrition: n(299, 3.1, 79.2, 0.5),
    bestSeller: true,
  },
  {
    slug: "dates",
    name: "Dates",
    displayName: "Premium Dates",
    category: "dry-fruits",
    prices: [28, 56, 140, 280, 560],
    art: { layers: [layer("date", "#6b2a1a", "#3e140b")], count: 42 },
    nutrition: n(277, 1.8, 75, 0.2),
    bestSeller: true,
  },
  {
    slug: "fig-anjeer",
    name: "Fig / Anjeer",
    displayName: "Dried Figs",
    category: "dry-fruits",
    prices: [58, 115, 288, 575, 1150],
    art: { layers: [layer("fig", "#d8a860", "#a87a38")], count: 38 },
    nutrition: n(249, 3.3, 63.9, 0.9),
    bestSeller: true,
  },
  {
    slug: "sunflower-seeds",
    name: "Sunflower Seeds",
    category: "seeds",
    prices: [20, 40, 100, 200, 400],
    art: { layers: [layer("sunflower", "#d5d2c6", "#4a4740")], count: 110 },
    nutrition: n(584, 20.8, 20, 51.5),
  },
  {
    slug: "cucumber-seeds",
    name: "Cucumber Seeds",
    category: "seeds",
    prices: [43, 85, 213, 425, 850],
    art: { layers: [layer("seed-flat", "#efe3c0", "#c6b27a")], count: 120 },
  },
  {
    slug: "chia-seeds",
    name: "Chia Seeds",
    category: "seeds",
    prices: [25, 50, 125, 250, 500],
    art: {
      layers: [layer("seed-tiny", "#4a4742", "#26241f", 3), layer("seed-tiny", "#9a9388", "#6a645a", 1)],
      count: 260,
    },
    nutrition: n(486, 16.5, 42.1, 30.7),
  },
  {
    slug: "subcha-seeds",
    name: "Subcha Seeds",
    category: "seeds",
    prices: [20, 40, 100, 200, 400],
    art: { layers: [layer("seed-tiny", "#1f1f1f", "#000000")], count: 260 },
  },
  {
    slug: "watermelon-seeds",
    name: "Watermelon Seeds",
    category: "seeds",
    prices: [45, 90, 225, 450, 900],
    art: { layers: [layer("seed-flat", "#ebdfbb", "#b8a774")], count: 120 },
    nutrition: n(557, 28.3, 15.3, 47.4),
  },
  {
    slug: "pumpkin-seeds",
    name: "Pumpkin Seeds",
    category: "seeds",
    prices: [40, 80, 200, 400, 800],
    art: { layers: [layer("seed-flat", "#86a93f", "#4b6a1d")], count: 110, scale: 1.1 },
    nutrition: n(559, 30.2, 10.7, 49.1),
  },
  {
    slug: "flax-seeds",
    name: "Flax Seeds",
    category: "seeds",
    prices: [13, 25, 63, 125, 250],
    art: { layers: [layer("seed-oval", "#8a4b24", "#4f2610")], count: 200 },
    nutrition: n(534, 18.3, 28.9, 42.2),
  },
  {
    slug: "haleem-seeds",
    name: "Haleem Seeds",
    category: "seeds",
    prices: [15, 30, 75, 150, 300],
    art: { layers: [layer("seed-tiny", "#7a2a22", "#461511")], count: 260 },
  },
  {
    slug: "sesame-nylon",
    name: "Sesame (Nylon)",
    category: "seeds",
    prices: [23, 45, 113, 225, 450],
    art: { layers: [layer("seed-tiny", "#f3ecda", "#cfc2a0")], count: 280 },
    nutrition: n(573, 17.7, 23.5, 49.7),
  },
];

const benefitsByCategory: Record<CategorySlug, string[]> = {
  nuts: [
    "A good source of protein and healthy fats",
    "Crunchy and satisfying for everyday snacking",
    "Great for sweets, baking and festive gifting",
  ],
  "dry-fruits": [
    "Naturally sweet, with no sugar added",
    "A source of fibre and natural energy",
    "Easy to add to cereals, desserts and lunchboxes",
  ],
  seeds: [
    "Small seeds with plenty of fibre and minerals",
    "Easy to add to smoothies, salads, curd and rotis",
    "A simple way to add variety to everyday meals",
  ],
};

const storage =
  "Store in a cool, dry place in an airtight container, away from direct sunlight and moisture. In humid weather, keep it in the fridge for longer freshness.";

/**
 * SAMPLE rating and sold numbers, only so the cards can be designed and checked. They are not real.
 * Replace with the store's review average and order counts once the store is connected (the cards hide them when missing).
 */
const sampleStats: Record<string, { rating: number; sold: number }> = {
  "cashew-w320": { rating: 4.8, sold: 1250 },
  "almond-california": { rating: 4.8, sold: 1180 },
  "pista-without-shell": { rating: 4.7, sold: 420 },
  "pista-with-shell": { rating: 4.6, sold: 360 },
  walnut: { rating: 4.7, sold: 640 },
  "black-raisins": { rating: 4.6, sold: 530 },
  "green-raisins": { rating: 4.7, sold: 610 },
  dates: { rating: 4.8, sold: 980 },
  "fig-anjeer": { rating: 4.7, sold: 450 },
  "sunflower-seeds": { rating: 4.5, sold: 390 },
  "cucumber-seeds": { rating: 4.5, sold: 210 },
  "chia-seeds": { rating: 4.7, sold: 740 },
  "subcha-seeds": { rating: 4.5, sold: 260 },
  "watermelon-seeds": { rating: 4.6, sold: 330 },
  "pumpkin-seeds": { rating: 4.7, sold: 520 },
  "flax-seeds": { rating: 4.6, sold: 480 },
  "haleem-seeds": { rating: 4.5, sold: 180 },
  "sesame-nylon": { rating: 4.6, sold: 300 },
};

export const sampleProducts: Product[] = raw.map((r) => ({
  id: r.slug,
  slug: r.slug,
  name: r.name,
  displayName: r.displayName,
  category: r.category,
  description: `${r.displayName ?? r.name} from PearlNuts: premium quality, carefully selected and hygienically packed. Available in 50g, 100g, 250g, 500g and 1kg packs.`,
  benefits: benefitsByCategory[r.category],
  nutrition: r.nutrition,
  storage,
  variants: WEIGHTS.map((weight, i) => ({ weight, price: r.prices[i], inStock: true })),
  art: r.art,
  bestSeller: r.bestSeller,
  rating: sampleStats[r.slug]?.rating,
  soldCount: sampleStats[r.slug]?.sold,
  images: productImages[r.slug] ?? [],
}));

const categoryList: Category[] = [
  {
    slug: "nuts",
    name: "Nuts",
    blurb: "Almond, Cashew, Pista, Walnut",
    art: { layers: [almond, cashew, pistaShell, walnut], count: 50 },
  },
  {
    slug: "dry-fruits",
    name: "Dry Fruits",
    blurb: "Dates, Raisins, Fig",
    art: {
      layers: [
        layer("date", "#6b2a1a", "#3e140b", 2),
        layer("raisin", "#c4c93e", "#8e9420", 2),
        layer("raisin", "#e0a233", "#b27412", 1),
        layer("fig", "#d8a860", "#a87a38", 1),
      ],
      count: 60,
    },
  },
  {
    slug: "seeds",
    name: "Seeds",
    blurb: "Chia, Flax, Pumpkin, Sesame",
    art: {
      layers: [
        layer("seed-flat", "#86a93f", "#4b6a1d", 2),
        layer("seed-oval", "#8a4b24", "#4f2610", 2),
        layer("seed-tiny", "#4a4742", "#26241f", 3),
        layer("seed-flat", "#efe3c0", "#c6b27a", 2),
      ],
      count: 110,
    },
  },
];

export const sampleCategories: Category[] = categoryList.map((c) => ({ ...c, image: categoryImages[c.slug] || undefined }));

/** Art for the big bowl on the hero and promo banner. */
export const heroArt: ArtSpec = {
  layers: [almond, cashew, pistaShell, walnut, layer("pista", "#a5c84a", "#6f9a2b", 0.6)],
  count: 130,
  scale: 1.25,
};

/** Art for the extra hero slides (one bowl each). Sample drawings until real photos are set in config/images.ts (heroSlideImages). */
export const heroSlideArt: Record<"nuts" | "seeds" | "dry-fruits", ArtSpec> = {
  nuts: {
    layers: [layer("cashew", "#f3dda3", "#d2a95c", 3), layer("almond", "#b5753e", "#7c4a22", 3), layer("walnut", "#c9a06b", "#8b6234", 1.2)],
    count: 120,
    scale: 1.3,
  },
  seeds: {
    layers: [
      layer("seed-flat", "#86a93f", "#4b6a1d", 3),
      layer("sunflower", "#d5d2c6", "#4a4740", 3),
      layer("seed-oval", "#8a4b24", "#4f2610", 2),
      layer("seed-flat", "#efe3c0", "#c6b27a", 2),
      layer("seed-tiny", "#2a2824", "#0d0c0a", 2),
    ],
    count: 170,
    scale: 1.3,
  },
  "dry-fruits": {
    layers: [
      layer("date", "#6b2a1a", "#3e140b", 3),
      layer("raisin", "#c4c93e", "#8e9420", 2),
      layer("raisin", "#2f2840", "#120e1c", 2),
      layer("fig", "#d8a860", "#a87a38", 2),
    ],
    count: 110,
    scale: 1.3,
  },
};

const comboList: Combo[] = [
  {
    id: "combo-9-seeds",
    slug: "9-seeds-combo",
    name: "9 Seeds Combo",
    tag: "Must Try Combo",
    description: "Nine everyday seeds in one box, 100g of each. A simple way to try the whole range.",
    price: 499,
    unitWeight: "100g",
    totalWeight: "900g",
    itemCount: 9,
    items: [
      "pumpkin-seeds",
      "flax-seeds",
      "sunflower-seeds",
      "chia-seeds",
      "subcha-seeds",
      "cucumber-seeds",
      "watermelon-seeds",
      "sesame-nylon",
      "haleem-seeds",
    ],
  },
  {
    id: "combo-premium-14",
    slug: "premium-combo",
    name: "Premium Combo",
    tag: "Christmas • New Year • Pongal",
    description: "Fourteen premium nuts, dry fruits and seeds, 100g of each. A festive favourite for gifting.",
    price: 999,
    unitWeight: "100g",
    totalWeight: "1.4kg",
    itemCount: 14,
    items: [
      "cashew-w320",
      "almond-california",
      "pista-with-shell",
      "black-raisins",
      "green-raisins",
      "dates",
      "fig-anjeer",
      "sunflower-seeds",
      "chia-seeds",
      "subcha-seeds",
      "pumpkin-seeds",
      "flax-seeds",
      "haleem-seeds",
      "sesame-nylon",
    ],
  },
  {
    id: "combo-250-nuts-dry-fruits",
    slug: "nuts-dry-fruits-combo",
    name: "Nuts & Dry Fruits Combo",
    tag: "250g Combo Pack",
    description: "Cashew, almond, green raisins, dates, walnut and fig, 250g of each. All over India, Cash on Delivery available.",
    price: 1444,
    unitWeight: "250g",
    totalWeight: "1.5kg",
    itemCount: 6,
    items: ["cashew-w320", "almond-california", "green-raisins", "dates", "walnut", "fig-anjeer"],
  },
];

export const sampleCombos: Combo[] = comboList.map((c) => ({ ...c, image: comboImages[c.slug] || undefined }));
