/**
 * Cart storage. Today the cart lives in this browser (localStorage).
 * TODO(wish): when WISH Headless carts are available, create/update the store cart here and return its lines.
 */
import type { CartLine } from "@/types";
import { parseGrams } from "@/utils/weight";
import { getCombo, getProduct } from "./productService";

const STORAGE_KEY = "pearlnuts-cart-v1";
export const MAX_QTY = 20;

export function saveCart(lines: CartLine[]): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
  } catch {
    // Storage unavailable (private mode): the cart still works for this visit.
  }
}

export function clearSavedCart(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Nothing saved to wipe.
  }
}

/** Read the saved cart and rebuild each line from the current catalogue, so old prices never survive a price change. */
export async function loadCart(): Promise<CartLine[]> {
  let saved: unknown;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    saved = raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
  if (!Array.isArray(saved)) return [];
  const lines = await Promise.all(saved.map(reprice));
  return lines.filter((l): l is CartLine => l !== null);
}

async function reprice(item: unknown): Promise<CartLine | null> {
  if (!item || typeof item !== "object") return null;
  const s = item as Partial<CartLine>;
  if (typeof s.slug !== "string" || typeof s.qty !== "number" || s.qty < 1) return null;
  const qty = Math.min(MAX_QTY, Math.floor(s.qty));
  try {
    if (s.kind === "combo") {
      const combo = await getCombo(s.slug);
      if (!combo) return null;
      return { key: `${combo.slug}:combo`, kind: "combo", slug: combo.slug, name: combo.name, variant: "Combo", grams: parseGrams(combo.totalWeight), unitPrice: combo.price, qty };
    }
    const product = await getProduct(s.slug);
    const variant = product?.variants.find((v) => v.weight === s.variant);
    if (!product || !variant) return null;
    return {
      key: `${product.slug}:${variant.weight}`,
      kind: "product",
      slug: product.slug,
      name: product.displayName ?? product.name,
      variant: variant.weight,
      grams: parseGrams(variant.weight),
      unitPrice: variant.price,
      qty,
    };
  } catch {
    return null;
  }
}
