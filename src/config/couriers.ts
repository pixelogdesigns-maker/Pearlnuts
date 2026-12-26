/**
 * Couriers that PearlNuts ships with, for the Track Order page.
 *
 * The page does not read parcel status itself. It checks the tracking number's format, then opens the courier's
 * OWN tracking page. Couriers do not offer a public address a website can call, and no status is ever invented.
 *
 * To switch on a courier, set `trackUrl` to its official tracking page (https only).
 * While `trackUrl` is empty the page offers to check the parcel for the customer on WhatsApp instead.
 */

export type CourierId = "india-post" | "sd-courier";

export interface Courier {
  id: CourierId;
  name: string;
  hint: string;
  /** Shown as the placeholder in the number box. */
  example: string;
  /** The courier's official tracking page. Empty = not set up yet. */
  trackUrl: string;
  /** Short address shown to the customer so they can see where they are going. */
  trackSite: string;
  /** What to do on the courier's page. */
  afterOpen: string;
}

export const couriers: Courier[] = [
  {
    id: "india-post",
    name: "India Post",
    hint: "Speed Post and Registered Parcel",
    example: "RX123456789IN",
    // Checked on the official site on 22 Dec 2026: the tracking box sits at the top of the home page.
    trackUrl: "https://www.indiapost.gov.in/",
    trackSite: "indiapost.gov.in",
    afterOpen: "On the India Post page, paste your number in the tracking box at the top and press Track. It may also ask you to type a short verification code.",
  },
  {
    id: "sd-courier",
    name: "SD Courier",
    hint: "The number printed on your courier receipt",
    example: "Your SD Courier number",
    // TODO(client): paste SD Courier's official tracking page address here (https://...).
    trackUrl: "",
    trackSite: "",
    afterOpen: "On the SD Courier page, paste your number in the tracking box and press Track.",
  },
];

export const defaultCourierId: CourierId = "india-post";

export function getCourier(id: CourierId): Courier {
  return couriers.find((c) => c.id === id) ?? couriers[0];
}
