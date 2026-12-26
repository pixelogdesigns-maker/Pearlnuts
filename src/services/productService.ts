/**
 * Products and combos. Every page reads the catalogue through these functions.
 *
 * Today they read the sample data in ./sample. When WISH Headless is connected (see wishApi.ts), replace the
 * `notImplemented` branches with real calls and keep the return shapes the same.
 */
import type { Combo, Product, ProductQuery } from "@/types";
import { applyProductQuery } from "@/utils/catalog";
import { sampleCombos, sampleProducts } from "./sample/catalog";
import { isWishConnected, notImplemented } from "./wishApi";

/** Stand-in for network time, so loading states exist from day one. Remove when the real API is in. */
const tick = () => new Promise<void>((resolve) => setTimeout(resolve, 120));

export async function getProducts(query: ProductQuery = {}): Promise<Product[]> {
  if (isWishConnected()) return notImplemented("Loading products");
  await tick();
  return applyProductQuery(sampleProducts, query);
}

export async function getProduct(slug: string): Promise<Product | undefined> {
  if (isWishConnected()) return notImplemented("Loading a product");
  await tick();
  return sampleProducts.find((p) => p.slug === slug);
}

export async function getBestSellers(limit = 8): Promise<Product[]> {
  if (isWishConnected()) return notImplemented("Loading best sellers");
  await tick();
  return sampleProducts.filter((p) => p.bestSeller).slice(0, limit);
}

export async function getRelatedProducts(product: Product, limit = 4): Promise<Product[]> {
  if (isWishConnected()) return notImplemented("Loading related products");
  await tick();
  return sampleProducts.filter((p) => p.category === product.category && p.slug !== product.slug).slice(0, limit);
}

export async function getCombos(): Promise<Combo[]> {
  if (isWishConnected()) return notImplemented("Loading combos");
  await tick();
  return sampleCombos;
}

export async function getCombo(slug: string): Promise<Combo | undefined> {
  if (isWishConnected()) return notImplemented("Loading a combo");
  await tick();
  return sampleCombos.find((c) => c.slug === slug);
}

/** Resolve a list of product slugs (used for what is inside a combo). */
export async function getProductsBySlugs(slugs: string[]): Promise<Product[]> {
  if (isWishConnected()) return notImplemented("Loading combo contents");
  await tick();
  return slugs.map((s) => sampleProducts.find((p) => p.slug === s)).filter((p): p is Product => Boolean(p));
}
