/**
 * Page copy in one place. Edit the words here without touching the components.
 * Anything marked TODO(client) is a draft that PearlNuts should confirm.
 */
import { zoneRulesText } from "@/utils/pricing";
import { delivery, deliveryZones } from "./commerce";
import { reviewImages, videoImages } from "./images";
import type { Review, VideoItem } from "@/types";

export const hero = {
  titleLine1: "Nature's Goodness,",
  titleLine2: "Packed with Love.",
  text: "Discover premium quality dry fruits, nuts and seeds, carefully selected for your everyday wellness.",
  primaryCta: "Shop Now",
  secondaryCta: "Explore Combos",
  trust: ["100% Natural", "Hygienically Packed", "Cash on Delivery"],
};

/**
 * The slides in the home-page hero, in order. The picture sits beside "Nature's Goodness" and slides to the next one by itself.
 * `to` is where the small link under the picture goes. The "lucky-draw" slide hides itself when the campaign is off or over.
 * Pictures: slide 1 is `heroImage` in config/images.ts, the rest are `heroSlideImages` there.
 */
export const heroSlides = [
  { id: "mix", label: "Our premium collection", cta: "Shop all", to: "/shop", alt: "A wooden bowl heaped with almonds, cashews, pistachios and walnuts" },
  { id: "nuts", label: "Premium nuts", cta: "Shop nuts", to: "/shop/nuts", alt: "A wooden bowl of cashews, almonds and walnuts" },
  { id: "seeds", label: "Healthy seeds", cta: "Shop seeds", to: "/shop/seeds", alt: "A wooden bowl of mixed seeds" },
  { id: "dry-fruits", label: "Dry fruits", cta: "Shop dry fruits", to: "/shop/dry-fruits", alt: "A wooden bowl of dates, raisins and figs" },
  { id: "lucky-draw", label: "Gold coin lucky draw", cta: "Join the lucky draw", to: "/lucky-draw", alt: "A gold coin and silver coins, the lucky draw prizes" },
] as const;

/**
 * The short message that shows when a visitor taps a category tile on the home page ("Shop by category").
 * TODO(client): draft wording, PearlNuts should confirm or change it.
 */
export const categoryMessages: Record<string, string> = {
  nuts: "Crunchy, rich and fresh.",
  "dry-fruits": "Naturally sweet and good.",
  seeds: "Tiny seeds, big goodness.",
};

export const promo = {
  headline: "Healthy Choices. Happy Living.",
  text: "Premium nuts, dry fruits and seeds for every kitchen, in pack sizes from 50g to 1kg.",
  cta: "Shop Premium Collection",
};

export const whyChoose = [
  { title: "Premium Quality", text: "Only top-grade nuts, dry fruits and seeds make it into a PearlNuts pack.", icon: "gem" },
  { title: "Hygienically Packed", text: "Packed with care in clean, sealed packs so they reach you fresh.", icon: "shield" },
  { title: "100% Natural", text: "Naturally nutritious, with nothing added to the goodness.", icon: "sprout" },
  { title: "Carefully Selected", text: "Each batch is looked over by hand before it is packed.", icon: "badge" },
] as const;

export const videoSection = {
  title: "Experience the PearlNuts Difference",
  intro: "A closer look at who we are and what goes into every pack.",
};

/**
 * Videos (the five Instagram reels in the Watch section). Each card plays by itself, on a loop and with NO sound, once it has a video:
 *  - `file`: your own video, e.g. "/videos/brand-story.mp4" (copy the file into public/videos/). MP4 (H.264) is best.
 *  - `youtubeId`: or paste a YouTube video id (a YouTube Short works well) instead.
 * `file` wins if both are given. Cards with neither show "Coming soon". The titles below are placeholders: rename them to match the real reels.
 * Instagram itself cannot be made to play muted and on a loop inside a page, so use the reel's own video file (the client's own content).
 * Tips: upright 9:16 like a reel, short (10 to 30 seconds), under about 8 MB each so the page stays fast. Sound is not needed.
 * The row shows 2 videos on a phone and scrolls slowly through the rest; to add more reels, just add lines here.
 */
export const videos: VideoItem[] = [
  { id: "brand-story", title: "Our Brand Story", subtitle: "Meet PearlNuts", artSlug: "almond-california", file: "", youtubeId: "" },
  { id: "premium-quality", title: "Premium Quality", subtitle: "Our promise", artSlug: "cashew-w320", file: "", youtubeId: "" },
  { id: "seeds-benefits", title: "Benefits of Seeds", subtitle: "For a healthy life", artSlug: "chia-seeds", file: "", youtubeId: "" },
  { id: "packed-with-care", title: "Packed with Care", subtitle: "Fresh and hygienic", artSlug: "walnut", file: "", youtubeId: "" },
  { id: "must-try-combos", title: "Must Try Combos", subtitle: "Every variety, one box", artSlug: "dates", file: "", youtubeId: "" },
].map((v) => ({ ...v, file: v.file || undefined, youtubeId: v.youtubeId || undefined, thumbnail: videoImages[v.id] || undefined }));

/**
 * SAMPLE testimonials. They are placeholders for layout and are labelled "Sample" on the page.
 * TODO(client): replace with genuine customer reviews (real names, real text), then set `sampleReviews = false`.
 */
export const sampleReviews = true;
export const reviews: Review[] = [
  { id: "review-1", name: "Customer name", location: "City", text: "Excellent quality and great taste! Highly recommended.", rating: 5, artSlug: "almond-california" },
  { id: "review-2", name: "Customer name", location: "City", text: "Fresh, well packed and delivered on time.", rating: 5, artSlug: "cashew-w320" },
  { id: "review-3", name: "Customer name", location: "City", text: "The 9 Seeds Combo is a great way to try everything.", rating: 5, artSlug: "chia-seeds" },
  { id: "review-4", name: "Customer name", location: "City", text: "Good value for the price, and the packs are neat and sealed.", rating: 5, artSlug: "dates" },
  { id: "review-5", name: "Customer name", location: "City", text: "The nuts are crunchy and the seeds taste fresh.", rating: 4, artSlug: "walnut" },
  { id: "review-6", name: "Customer name", location: "City", text: "Easy to order and it reached us quickly. Will order again.", rating: 5, artSlug: "green-raisins" },
].map((r) => ({ ...r, photo: reviewImages[r.id] || undefined }));

export const about = {
  /** PearlNuts' own words (supplied by the client). The first sentence is shown as the lead line. */
  story: {
    lead: "Like a pearl, the finest things in nature are worth choosing with care.",
    body: "At PearlNuts, we believe good health and a touch of luxury belong on every family's table. As first-time entrepreneurs, we began with a simple promise: premium dry fruits, nuts and seeds at honest, affordable prices. Every pack is hygienically prepared and delivered with care, because your trust is our true treasure.",
    values: ["Premium Quality", "Honest Pricing", "Packed with Care"],
  },
  // TODO(client): the commitment, sourcing and packaging text below is still draft copy written from the brand brief. Replace with PearlNuts' own details.
  commitment: [
    { title: "Premium quality", text: "We choose products for quality first. If it is not good enough for our own kitchen, it does not go in the pack." },
    { title: "100% natural", text: "Natural goodness, with nothing unnecessary added." },
    { title: "Fair and clear", text: delivery.freeDeliveryEnabled ? "Simple pack sizes from 50g to 1kg, clear prices and free delivery on larger orders." : "Simple pack sizes from 50g to 1kg and clear prices." },
  ],
  sourcing: [
    "Our nuts, dry fruits and seeds are sourced from trusted growers and suppliers and checked on arrival before they are approved for packing.",
    "We keep the range focused on products our customers use every day, and we add new ones only when they meet our standard.",
  ],
  packaging: [
    "Every product is packed hygienically in food-safe packs and sealed to keep it fresh.",
    "You can choose 50g, 100g, 250g, 500g or 1kg packs, so you can try something new or stock up for the month.",
  ],
};

// TODO(client): the client must supply the real text for these pages. Shipping uses only facts from the price list and posters.
export const policies: Record<string, { title: string; body: string[] }> = {
  shipping: {
    title: "Shipping Policy",
    body: [
      ...(delivery.freeDeliveryEnabled ? [`Delivery is free on purchases above ₹${delivery.freeAbove}.`] : []),
      "Delivery charges depend on where you live and how you pay.",
      ...deliveryZones.map((z) => zoneRulesText(z)),
      `Cash on Delivery needs a minimum order of ₹${delivery.codMinOrder}. A ₹${delivery.codAdvance} advance is paid online when you order, and the rest is paid in cash on delivery.`,
      // TODO(client): confirm the couriers. The Track Order page offers India Post and SD Courier (see config/couriers.ts).
      "We ship with India Post and SD Courier. Once your order is shipped, you can follow it on the Track Order page.",
      "Delivery timelines will be added here.",
    ],
  },
  returns: {
    title: "Refund Policy",
    body: ["Our return and refund policy will be published here."],
  },
  privacy: {
    title: "Privacy Policy",
    body: ["Our privacy policy will be published here."],
  },
  terms: {
    title: "Terms & Conditions",
    body: ["Our terms and conditions will be published here."],
  },
};
