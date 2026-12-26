import { useCallback } from "react";
import type { Combo, Product, WeightKey } from "@/types";
import { productTitle, variantFor } from "@/utils/product";
import { parseGrams } from "@/utils/weight";
import { useAuthPrompt } from "./useAuthPrompt";
import { useCart } from "./useCart";
import { useToast } from "./useToast";

interface AddOptions {
  silent?: boolean;
  /** Runs after the item has really been added (for Buy Now, which moves on to checkout). */
  onAdded?: () => void;
}

/**
 * One place that adds things to the cart and tells the visitor about it.
 * A first-time guest sees the Sign in / Sign up prompt before the item is added; the add happens when they continue as a guest.
 */
export function useAddToCart() {
  const { addItem } = useCart();
  const toast = useToast();
  const { requireChoice } = useAuthPrompt();

  const addProduct = useCallback(
    (product: Product, weight: WeightKey, qty = 1, options: AddOptions = {}) => {
      const variant = variantFor(product, weight);
      if (!variant.inStock) {
        toast.error(`${productTitle(product)} (${weight}) is out of stock.`);
        return;
      }
      requireChoice(() => {
        addItem({
          key: `${product.slug}:${variant.weight}`,
          kind: "product",
          slug: product.slug,
          name: productTitle(product),
          variant: variant.weight,
          grams: parseGrams(variant.weight),
          unitPrice: variant.price,
          qty,
        });
        if (!options.silent) toast.success(`${productTitle(product)} (${variant.weight}) added to your cart.`, { label: "View cart", to: "/cart" });
        options.onAdded?.();
      });
    },
    [addItem, toast, requireChoice],
  );

  const addCombo = useCallback(
    (combo: Combo, options: AddOptions = {}) => {
      requireChoice(() => {
        addItem({ key: `${combo.slug}:combo`, kind: "combo", slug: combo.slug, name: combo.name, variant: "Combo", grams: parseGrams(combo.totalWeight), unitPrice: combo.price, qty: 1 });
        if (!options.silent) toast.success(`${combo.name} added to your cart.`, { label: "View cart", to: "/cart" });
        options.onAdded?.();
      });
    },
    [addItem, toast, requireChoice],
  );

  return { addProduct, addCombo };
}
