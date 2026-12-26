import ProductBowl from "@/components/common/ProductBowl";
import type { Product } from "@/types";
import { productTitle } from "@/utils/product";

/**
 * A collage of small bowls, one per item in the combo, with an incomplete last row centred.
 * `cols` is the number per row from the sm breakpoint up, `mobileCols` below it.
 * Replace with a real photo through config/images.ts.
 */
export default function ComboArt({ products, cols, mobileCols = cols, className }: { products: Product[]; cols: number; mobileCols?: number; className?: string }) {
  return (
    <div
      className={className}
      style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0.25rem 0", ["--cols" as string]: cols, ["--cols-m" as string]: mobileCols }}
      role="img"
      aria-label={`Contains ${products.map(productTitle).join(", ")}`}
    >
      {products.map((p) => (
        <div key={p.slug} className="w-[calc(100%/var(--cols-m))] sm:w-[calc(100%/var(--cols))]">
          <ProductBowl art={p.art} seed={`${p.slug}-mini`} density={0.55} className="h-auto w-full" />
        </div>
      ))}
    </div>
  );
}
