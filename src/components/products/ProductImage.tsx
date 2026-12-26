import ProductBowl from "@/components/common/ProductBowl";
import type { Product } from "@/types";
import { cn } from "@/utils/format";
import { productTitle } from "@/utils/product";

/** Soft background colours behind each category's pictures. */
export const tileTint: Record<string, string> = {
  nuts: "bg-[radial-gradient(circle_at_50%_40%,#fdefc9,#f3d89c)]",
  "dry-fruits": "bg-[radial-gradient(circle_at_50%_40%,#f9e2d2,#ecc19b)]",
  seeds: "bg-[radial-gradient(circle_at_50%_40%,#eef1d2,#d4deaa)]",
};

/** The product's photo when there is one, otherwise the drawn bowl. `index` picks a gallery picture. */
export default function ProductImage({ product, index = 0, className }: { product: Product; index?: number; className?: string }) {
  const src = product.images[index];
  const title = productTitle(product);
  if (src) {
    return <img src={src} alt={title} loading="lazy" decoding="async" className={cn("h-full w-full object-cover", className)} />;
  }
  return <ProductBowl art={product.art} seed={`${product.slug}-${index}`} label={title} className={cn("h-full w-full", className)} />;
}
