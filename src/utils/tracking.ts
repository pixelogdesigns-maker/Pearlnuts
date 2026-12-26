import type { CourierId } from "@/config/couriers";

/** Removes spaces and makes letters capital, so "rx 123456789 in" becomes "RX123456789IN". */
export function normaliseTrackingNumber(raw: string): string {
  return raw.replace(/\s+/g, "").toUpperCase();
}

/** Returns a message for the customer, or "" when the number looks right. This only checks the format. */
export function trackingNumberError(courier: CourierId, raw: string): string {
  const n = normaliseTrackingNumber(raw);
  if (!n) return "Please enter your tracking number.";
  if (courier === "india-post") {
    // India Post numbers have 13 characters: 2 letters, 9 digits, then IN. Example: RX123456789IN.
    return /^[A-Z]{2}\d{9}IN$/.test(n) ? "" : "India Post tracking numbers have 13 characters and end with IN, for example RX123456789IN.";
  }
  return /^[A-Z0-9/-]{5,25}$/.test(n) ? "" : "Enter the tracking number exactly as printed on your courier receipt (letters and numbers only).";
}

/** Copies text to the clipboard. Returns false when the browser does not allow it. */
export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}
