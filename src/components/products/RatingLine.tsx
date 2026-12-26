import { Star } from "lucide-react";
import type { Product } from "@/types";
import { cn, formatSold } from "@/utils/format";

/**
 * Star, rating and the sold count in brackets, e.g. "★ 4.8 (1.2k sold)".
 * Shows only what the product has: nothing when there is no rating, no bracket when there is no sold count.
 */
export default function RatingLine({ product, size = "sm", className }: { product: Pick<Product, "rating" | "soldCount">; size?: "sm" | "md"; className?: string }) {
  const { rating, soldCount } = product;
  if (rating === undefined) return null;
  const label = `Rated ${rating.toFixed(1)} out of 5${soldCount !== undefined ? `, ${formatSold(soldCount)}` : ""}`;
  return (
    <p className={cn("flex items-center gap-1.5", size === "md" ? "text-[0.95rem]" : "text-[0.8rem]", className)} aria-label={label}>
      <Star className={cn("fill-gold text-gold", size === "md" ? "h-[1.05rem] w-[1.05rem]" : "h-3.5 w-3.5")} aria-hidden="true" />
      <span className="font-bold text-ink" aria-hidden="true">
        {rating.toFixed(1)}
      </span>
      {soldCount !== undefined && (
        <span className="text-muted" aria-hidden="true">
          ({formatSold(soldCount)})
        </span>
      )}
    </p>
  );
}
