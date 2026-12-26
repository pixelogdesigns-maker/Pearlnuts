import { getCombos, getProductsBySlugs } from "@/services/productService";
import type { Combo, Product } from "@/types";
import { useAsync } from "./useAsync";

export interface ComboWithItems extends Combo {
  products: Product[];
}

/** All combos together with the products inside them. */
export function useCombos() {
  return useAsync<ComboWithItems[]>(async () => {
    const combos = await getCombos();
    const slugs = [...new Set(combos.flatMap((c) => c.items))];
    const products = await getProductsBySlugs(slugs);
    const bySlug = new Map(products.map((p) => [p.slug, p]));
    return combos.map((c) => ({ ...c, products: c.items.map((s) => bySlug.get(s)).filter((p): p is Product => Boolean(p)) }));
  }, []);
}
