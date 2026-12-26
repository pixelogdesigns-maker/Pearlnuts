import type { Variant } from "@/types";
import { cn, discountPercent, formatINR } from "@/utils/format";

/** Price with the pack size, the original price when there is one, and the discount badge. */
export default function Price({ variant, size = "md" }: { variant: Variant; size?: "md" | "lg" | "pdp" }) {
  const off = discountPercent(variant.price, variant.compareAtPrice);
  return (
    <p className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
      <span className={cn("font-display font-bold text-forest", size === "pdp" ? "text-4xl lg:text-[clamp(1.9rem,5.2svh,2.25rem)] lg:leading-none" : size === "lg" ? "text-4xl" : "text-[1.55rem]")}>{formatINR(variant.price)}</span>
      <span className={cn("text-muted", size === "md" ? "text-xs" : "text-base")}>/ {variant.weight}</span>
      {off > 0 && variant.compareAtPrice && (
        <>
          <s className={cn("text-muted", size === "md" ? "text-sm" : "text-lg")}>
            <span className="sr-only">Original price </span>
            {formatINR(variant.compareAtPrice)}
          </s>
          <span className="rounded-md bg-berry px-1.5 py-0.5 text-xs font-bold text-white">{off}% off</span>
        </>
      )}
    </p>
  );
}
