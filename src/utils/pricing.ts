import { delivery, deliveryZones, luckyDraw } from "@/config/commerce";
import type { DeliveryZone } from "@/config/commerce";
import type { PaymentAmounts, PaymentMethodId } from "@/types";
import { formatWeight } from "@/utils/weight";

/** Does this order total get free delivery? */
export function qualifiesForFreeDelivery(total: number): boolean {
  if (!delivery.freeDeliveryEnabled) return false;
  return delivery.freeInclusive ? total >= delivery.freeAbove : total > delivery.freeAbove;
}

/** Rupees still needed for free delivery (0 when already qualified). */
export function amountToFreeDelivery(total: number): number {
  const target = delivery.freeInclusive ? delivery.freeAbove : delivery.freeAbove + 1;
  return Math.max(0, target - total);
}

/** The amount the free-delivery progress bar fills up to. */
export function freeDeliveryTarget(): number {
  return delivery.freeInclusive ? delivery.freeAbove : delivery.freeAbove + 1;
}

/**
 * The delivery zone for a state: its own zone, else the "other states" zone, else undefined (the checkout then stops
 * the order, because no price is set). With no state chosen yet (the cart page, or a fresh checkout) the first zone,
 * Tamil Nadu, is quoted.
 */
export function zoneForState(state?: string): DeliveryZone | undefined {
  if (!state) return deliveryZones[0];
  const own = deliveryZones.find((z) => z.states.some((s) => s.toLowerCase() === state.toLowerCase()));
  return own ?? deliveryZones.find((z) => z.otherStates);
}

/** The delivery charge for a zone, payment method and parcel weight, before any free-delivery rule. */
export function zoneCharge(zone: DeliveryZone, method: PaymentMethodId, weightGrams: number): number {
  if (method === "cod") return zone.codCharge;
  const slab = zone.onlineSlabs.find((s) => s.upToGrams === undefined || weightGrams <= s.upToGrams);
  return slab ? slab.charge : 0;
}

/** The delivery charge for this order (0 for an empty cart, or when free delivery is on and earned). */
export function deliveryCharge(subtotal: number, weightGrams: number, method: PaymentMethodId, zone: DeliveryZone = deliveryZones[0]): number {
  if (subtotal <= 0) return 0;
  return qualifiesForFreeDelivery(subtotal) ? 0 : zoneCharge(zone, method, weightGrams);
}

/** The online-payment weight slabs in words, e.g. "₹60 up to 2 kg, ₹80 above 2 kg", or "₹100" for a flat price. */
export function onlineSlabText(zone: DeliveryZone): string {
  if (zone.onlineSlabs.length === 1) return `₹${zone.onlineSlabs[0].charge}`;
  let from = 0;
  return zone.onlineSlabs
    .map((s) => {
      const text = s.upToGrams !== undefined ? `₹${s.charge} up to ${formatWeight(s.upToGrams)}` : `₹${s.charge} above ${formatWeight(from)}`;
      from = s.upToGrams ?? from;
      return text;
    })
    .join(", ");
}

/** True when the zone's online charge depends on the parcel weight. */
export function chargesByWeight(zone: DeliveryZone): boolean {
  return zone.onlineSlabs.length > 1;
}

/** One zone's delivery prices as a sentence, e.g. "Inside Tamil Nadu: Cash on Delivery ₹20. Online payment ₹60 up to 2 kg, ₹80 above 2 kg (by parcel weight)." */
export function zoneRulesText(zone: DeliveryZone): string {
  const where = zone.otherStates ? zone.name : `Inside ${zone.name}`;
  return `${where}: Cash on Delivery ₹${zone.codCharge}. Online payment ${onlineSlabText(zone)}${chargesByWeight(zone) ? " (by parcel weight)" : ""}.`;
}

/** Cash on Delivery needs a minimum goods total. */
export function isCodAllowed(subtotal: number): boolean {
  return delivery.codAvailable && subtotal >= delivery.codMinOrder;
}

/** Rupees still needed to reach the Cash on Delivery minimum (0 when reached). */
export function codShortfall(subtotal: number): number {
  return Math.max(0, delivery.codMinOrder - subtotal);
}

/**
 * What the customer pays now and what is left for the doorstep. Online payment: everything now.
 * Cash on Delivery: the advance now (never more than the bill), the rest in cash on delivery.
 * The lucky draw still counts the goods total (subtotal) only, never the delivery charge.
 */
export function paymentAmounts(subtotal: number, weightGrams: number, method: PaymentMethodId, zone: DeliveryZone = deliveryZones[0]): PaymentAmounts {
  const charge = deliveryCharge(subtotal, weightGrams, method, zone);
  const total = subtotal + charge;
  const payNow = method === "cod" ? Math.min(delivery.codAdvance, total) : total;
  return { subtotal, deliveryCharge: charge, total, payNow, payOnDelivery: total - payNow, weightGrams };
}

export function isLuckyDrawActive(now: Date = new Date()): boolean {
  return luckyDraw.enabled && now >= new Date(luckyDraw.start) && now <= new Date(luckyDraw.end);
}

/** Lucky draw entries for an order total: the highest slab reached. */
export function luckyDrawEntries(total: number): number {
  let entries = 0;
  for (const slab of luckyDraw.slabs) {
    if (total >= slab.min) entries = slab.entries;
  }
  return entries;
}

/** The next slab above the current total, if any. */
export function nextLuckyDrawSlab(total: number): { min: number; entries: number; needed: number } | null {
  const next = luckyDraw.slabs.find((s) => s.min > total);
  return next ? { ...next, needed: next.min - total } : null;
}
