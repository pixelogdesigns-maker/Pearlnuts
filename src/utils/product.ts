import type { Product, Variant, WeightKey } from "@/types";

export const productTitle = (p: Product) => p.displayName ?? p.name;

export function variantFor(p: Product, weight: WeightKey): Variant {
  return p.variants.find((v) => v.weight === weight) ?? p.variants[0];
}

export const startingPrice = (p: Product) => Math.min(...p.variants.map((v) => v.price));

export const categoryLabel: Record<string, string> = {
  nuts: "Nuts",
  "dry-fruits": "Dry Fruits",
  seeds: "Seeds",
};
