import type { Product, WeightKey } from "@/types";
import ProductCard from "./ProductCard";

export default function ProductGrid({ products, weight, columns = 4 }: { products: Product[]; weight?: WeightKey; columns?: 3 | 4 }) {
  return (
    <ul className={`grid grid-cols-2 gap-3 sm:gap-5 ${columns === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
      {products.map((p) => (
        // Key includes the weight so each card's chosen pack size resets when the shop's weight filter changes.
        <li key={`${p.slug}-${weight ?? "default"}`}>
          <ProductCard product={p} initialWeight={weight} />
        </li>
      ))}
    </ul>
  );
}
