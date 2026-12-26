/**
 * YOUR IMAGES. This is the one file to edit when you have real photos.
 *
 * 1. Put the picture file in the `public/images/` folder (products in `public/images/products/`, the rest in `public/images/site/`).
 * 2. Write its path below, starting with a slash. Example:  "cashew-w320": ["/images/products/cashew-w320.jpg"]
 * 3. Anything left empty keeps the drawn placeholder, so you can add photos one at a time.
 *
 * Tips: JPG or WebP, about 1000px wide, under 200 KB each. Square photos (1:1) for products and categories.
 * The hero works best as a wide photo (4:3) or a PNG with a transparent background.
 * Once the store is connected, product photos come from the store and this list is no longer needed for products.
 */

/** Product photos by product slug. The first picture is the main one; extra pictures become gallery thumbnails. */
export const productImages: Record<string, string[]> = {
  "cashew-w320": [],
  "almond-california": [],
  "pista-without-shell": [],
  "pista-with-shell": [],
  walnut: [],
  "black-raisins": [],
  "green-raisins": [],
  dates: [],
  "fig-anjeer": [],
  "sunflower-seeds": [],
  "cucumber-seeds": [],
  "chia-seeds": [],
  "subcha-seeds": [],
  "watermelon-seeds": [],
  "pumpkin-seeds": [],
  "flax-seeds": [],
  "haleem-seeds": [],
  "sesame-nylon": [],
};

/** Photos for the three category cards. */
export const categoryImages: Record<string, string> = {
  nuts: "",
  "dry-fruits": "",
  seeds: "",
};

/** Photos for the combos (a collage or box shot works well). */
export const comboImages: Record<string, string> = {
  "9-seeds-combo": "",
  "premium-combo": "",
  "nuts-dry-fruits-combo": "",
};

/** Video thumbnails. Leave empty to draw a placeholder (or use the YouTube thumbnail once there is a youtubeId). */
export const videoImages: Record<string, string> = {
  "brand-story": "",
  "premium-quality": "",
  "seeds-benefits": "",
  "packed-with-care": "",
  "must-try-combos": "",
};

/** Customer photos for the review rail, by review id (see `reviews` in content.ts). Leave empty to draw a placeholder. */
export const reviewImages: Record<string, string> = {
  "review-1": "",
  "review-2": "",
  "review-3": "",
  "review-4": "",
  "review-5": "",
  "review-6": "",
};

/** The big picture on the home page hero. */
export const heroImage = "";

/**
 * Photos for the extra home-page hero slides (the picture beside "Nature's Goodness" slides one by one).
 * Keys: "nuts", "seeds", "dry-fruits", "lucky-draw". The first slide is `heroImage` above. Leave a key empty to keep the drawing.
 * Same tips as the hero: a wide 4:3 photo, or a PNG with a transparent background.
 */
export const heroSlideImages: Record<string, string> = {
  nuts: "",
  seeds: "",
  "dry-fruits": "",
  "lucky-draw": "",
};

/** The photo on the "Healthy Choices. Happy Living." banner. */
export const promoImage = "";
