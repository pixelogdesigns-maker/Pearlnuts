export type WeightKey = "50g" | "100g" | "250g" | "500g" | "1kg";

export const WEIGHTS: readonly WeightKey[] = ["50g", "100g", "250g", "500g", "1kg"];

export type CategorySlug = "nuts" | "dry-fruits" | "seeds";

/** Shapes the placeholder bowl illustration can draw. Real photos replace these later. */
export type ArtShape =
  | "almond"
  | "cashew"
  | "pista-shell"
  | "pista"
  | "walnut"
  | "raisin"
  | "date"
  | "fig"
  | "seed-oval"
  | "seed-tiny"
  | "seed-flat"
  | "sunflower";

export interface ArtLayer {
  shape: ArtShape;
  fill: string;
  edge: string;
  /** Relative share of this shape in the pile (default 1). */
  share?: number;
}

export interface ArtSpec {
  layers: ArtLayer[];
  /** Number of pieces drawn in the pile. */
  count?: number;
  /** Size multiplier for each piece. */
  scale?: number;
}

export interface Variant {
  weight: WeightKey;
  price: number;
  /** Original (struck-through) price. Only set when the store provides one. */
  compareAtPrice?: number;
  inStock: boolean;
}

export interface NutritionFacts {
  /** Per 100g. */
  energyKcal: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  /** Marketing name used on cards when it differs from the price-list name. */
  displayName?: string;
  category: CategorySlug;
  description: string;
  benefits: string[];
  nutrition?: NutritionFacts;
  storage: string;
  variants: Variant[];
  art: ArtSpec;
  bestSeller?: boolean;
  /** Average rating out of 5. Shown with a star when set. SAMPLE values until the store's reviews are connected. */
  rating?: number;
  /** How many have been sold, shown in brackets next to the rating. SAMPLE values until the store's order numbers are connected. */
  soldCount?: number;
  /** Real photos. When present they replace the drawn bowl. */
  images: string[];
}

export interface Category {
  slug: CategorySlug;
  name: string;
  blurb: string;
  art: ArtSpec;
  /** Real photo. When set it replaces the drawn bowl. */
  image?: string;
}

export interface Combo {
  id: string;
  slug: string;
  name: string;
  tag: string;
  description: string;
  price: number;
  /** Product slugs included. Every item in a combo has the same pack size, `unitWeight`. */
  items: string[];
  itemCount: number;
  /** Pack size of each item, e.g. "100g" or "250g". */
  unitWeight: string;
  /** All items together, e.g. "900g" or "1.5kg". */
  totalWeight: string;
  /** Real photo of the combo. When set it replaces the drawn bowls. */
  image?: string;
}

export interface VideoItem {
  id: string;
  title: string;
  subtitle?: string;
  /** YouTube video id. Leave empty until the video exists. */
  youtubeId?: string;
  /** Path of your own video file, e.g. "/videos/brand-story.mp4" (put the file in public/videos/). Used before youtubeId. */
  file?: string;
  thumbnail?: string;
  /** Which product's bowl to draw on the placeholder thumbnail. */
  artSlug: string;
}

export interface Review {
  id: string;
  name: string;
  location: string;
  text: string;
  rating: number;
  /** Which product's bowl to draw on the placeholder picture. */
  artSlug: string;
  /** The customer's photo, e.g. "/images/site/review-1.jpg". Empty = the drawn placeholder. */
  photo?: string;
}

export interface CartLine {
  /** Unique per product + pack size, e.g. "cashew-w320:250g". */
  key: string;
  kind: "product" | "combo";
  slug: string;
  name: string;
  /** Pack size label, e.g. "250g", or "Combo". */
  variant: string;
  /** Weight of ONE pack in grams (a combo: all its items together). Delivery by weight adds it up. */
  grams: number;
  unitPrice: number;
  qty: number;
}

export interface CheckoutDetails {
  name: string;
  email: string;
  phone: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  state: string;
  pincode: string;
  paymentMethod: PaymentMethodId;
}

export type PaymentMethodId = "cod" | "online";

export interface OrderRequest {
  lines: CartLine[];
  details: CheckoutDetails;
  /**
   * The amounts this page showed the customer. Display values only: the store must work out the real delivery charge,
   * total and advance itself and never trust these.
   */
  amounts: PaymentAmounts;
}

export interface PaymentAmounts {
  subtotal: number;
  deliveryCharge: number;
  /** Subtotal plus delivery charge. */
  total: number;
  /** Paid online now: the whole total, or only the advance for Cash on Delivery. */
  payNow: number;
  /** Paid in cash when the order arrives (0 for online payment). */
  payOnDelivery: number;
  /** Total parcel weight in grams, which decides the online-payment delivery charge. */
  weightGrams: number;
}

export interface ProductQuery {
  category?: CategorySlug;
  search?: string;
  weight?: WeightKey;
  minPrice?: number;
  maxPrice?: number;
  sort?: SortKey;
}

export type SortKey = "popular" | "price-asc" | "price-desc" | "name";
