/**
 * Store rules: delivery, lucky draw, payment options and feature switches.
 * Everything here is configurable. Nothing is read from a backend yet.
 */
import type { PaymentMethodId } from "@/types";

/**
 * "sample" while products, prices and content come from src/services/sample.
 * Switches to "live" automatically once the WISH Headless connection is configured (see services/wishApi.ts).
 * While it is "sample", the pages show small "Sample data" labels so nobody mistakes it for the real catalogue.
 */
export const BASE_DATA_SOURCE = "sample" as const;

export const delivery = {
  /**
   * The client does not offer free delivery, so every free-delivery message (cart bar, checkout, product page,
   * About and Shipping text) is hidden. Set to true to bring them all back; the rule below then applies.
   */
  freeDeliveryEnabled: false,
  /** Poster wording: "Purchase Above ₹999". Only used when freeDeliveryEnabled is true. */
  freeAbove: 999,
  /**
   * false = free delivery only when the total is MORE than ₹999 (matches the poster, so the ₹999 combo alone does not qualify).
   * true  = ₹999 and above qualifies.
   * TODO(client): confirm which one they mean.
   */
  freeInclusive: false,
  codAvailable: true,
  /**
   * Cash on Delivery needs this advance paid online first (through the store's Razorpay payment). It is taken off the
   * bill, so the customer pays the rest in cash on delivery. If the whole bill is smaller, only the bill is taken.
   * TODO(client): confirm the advance is adjusted in the bill, and what happens to it if the parcel is refused.
   */
  codAdvance: 100,
  /**
   * Cash on Delivery is only offered when the goods total (before delivery) is at least this many rupees.
   * Smaller orders can still be paid online.
   */
  codMinOrder: 150,
};

/**
 * What delivery costs, by delivery zone (a list of states with the same prices).
 * Tamil Nadu has its own prices; every other state uses the zone marked `otherStates`. If no zone matches a state
 * (for example if the `otherStates` zone is removed), the checkout says delivery is not set up there and stops the
 * order, because we must never show a made-up charge.
 *
 *  - codCharge: flat charge for Cash on Delivery orders (on top of the ₹100 advance, which is part of the bill).
 *  - onlineSlabs: charge for Online Payment by parcel weight, checked in order. The first slab whose `upToGrams` is
 *    at least the parcel weight applies; the last slab has no limit.
 *    Confirmed by the client: the brief gave "below 1.5 kg ₹60, above 2 kg ₹80" and nothing for 1.5 to 2 kg, so ₹60 applies up to
 *    and including 2 kg. Change `upToGrams` (1500 or 2000) or add a slab to change that.
 *    Confirmed by the client: online delivery (₹60 to ₹80) costing more than Cash on Delivery (₹20) is intended.
 *  - otherStates: this zone is used for every state that is not listed in any other zone.
 */
export interface DeliveryZone {
  name: string;
  states: string[];
  /** Use this zone for every state not listed in another zone. */
  otherStates?: boolean;
  codCharge: number;
  onlineSlabs: { upToGrams?: number; charge: number }[];
}

export const deliveryZones: DeliveryZone[] = [
  {
    name: "Tamil Nadu",
    states: ["Tamil Nadu"],
    codCharge: 20,
    onlineSlabs: [{ upToGrams: 2000, charge: 60 }, { charge: 80 }],
  },
  {
    // Confirmed by the client: ₹100 flat for Cash on Delivery and Online Payment, any weight, in every state except Tamil Nadu.
    // (The courier's own rates rise with weight; change `onlineSlabs` / `codCharge` here if that ever changes.)
    name: "Other states",
    states: [],
    otherStates: true,
    codCharge: 100,
    onlineSlabs: [{ charge: 100 }],
  },
];

export const luckyDraw = {
  /** Switch the whole campaign off (home section, page and cart hints) without deleting the details. */
  enabled: true,
  title: "Festive Gold Coin Lucky Draw",
  headline: "Win Exciting Prizes!",
  /** Offer window in IST. The section, entry hints and cart line switch off after `end`. */
  start: "2026-12-01T00:00:00+05:30",
  end: "2027-01-15T23:59:59+05:30",
  periodLabel: "1 Dec – 15 Jan",
  drawLabel: "Pongal Day",
  minPurchase: 500,
  /** Entries earned by order total: the highest slab reached applies. */
  slabs: [
    { min: 500, entries: 1 },
    { min: 1000, entries: 2 },
    { min: 1500, entries: 4 },
    { min: 2000, entries: 5 },
    { min: 2500, entries: 7 },
  ],
  // TODO(client): the posters disagree. The Premium Combo poster says ONE winner, the 9 Seeds poster and the mockup say TEN. Using ten.
  // TODO(client): no rule is given for totals above ₹2,500. The top slab is capped at 7 entries.
  firstPrize: "0.5 gram gold coin",
  otherWinners: 9,
  otherPrize: "2 gram silver coin each",
  totalWinners: 10,
};

export interface PaymentOption {
  id: PaymentMethodId;
  label: string;
  hint: string;
}

/**
 * What the checkout page offers: Cash on Delivery and Online Payment (Razorpay). These are labels only. Razorpay is
 * connected on the store side (never in this project, and its secret key must never be placed here); the real payment
 * step must come from the WISH Headless payment workflow (see services/orderService.ts).
 * Nothing here charges or confirms anything.
 */
export const paymentOptions: PaymentOption[] = [
  { id: "cod", label: "Cash on Delivery", hint: `Minimum order ₹${delivery.codMinOrder}. Pay a ₹${delivery.codAdvance} advance online now and the rest in cash when your order arrives.` },
  { id: "online", label: "Online Payment", hint: "UPI, cards and net banking, paid securely through Razorpay." },
];

/** Switch parts of the interface on or off. */
export const features = {
  /** The account page is a placeholder until member login is connected. */
  accountIcon: true,
};
