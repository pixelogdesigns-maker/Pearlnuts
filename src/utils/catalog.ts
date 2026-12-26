import type { Product, ProductQuery } from "@/types";
import { productTitle, variantFor } from "./product";

/** Filter and sort a product list. Pure, so it works the same for sample data and for data from the store. */
export function applyProductQuery(products: Product[], q: ProductQuery): Product[] {
  const weight = q.weight ?? "50g";
  const term = q.search?.trim().toLowerCase();

  let list = products.filter((p) => {
    if (q.category && p.category !== q.category) return false;
    if (term && !`${p.name} ${p.displayName ?? ""} ${p.category}`.toLowerCase().includes(term)) return false;
    const price = variantFor(p, weight).price;
    if (q.minPrice !== undefined && price < q.minPrice) return false;
    if (q.maxPrice !== undefined && price > q.maxPrice) return false;
    return true;
  });

  const sort = q.sort ?? "popular";
  list = [...list];
  if (sort === "price-asc") list.sort((a, b) => variantFor(a, weight).price - variantFor(b, weight).price);
  else if (sort === "price-desc") list.sort((a, b) => variantFor(b, weight).price - variantFor(a, weight).price);
  else if (sort === "name") list.sort((a, b) => productTitle(a).localeCompare(productTitle(b)));
  else list.sort((a, b) => Number(!!b.bestSeller) - Number(!!a.bestSeller)); // stable: keeps catalogue order inside each group
  return list;
}
