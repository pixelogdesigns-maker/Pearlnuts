import type { Variant, WeightKey } from "@/types";
import { cn } from "@/utils/format";

/** Pack-size chips. `compact` is for product cards, the large version shows each price (product page). */
export default function WeightSelector({
  variants,
  value,
  onChange,
  label,
  compact = false,
  prices = false,
}: {
  variants: Variant[];
  value: WeightKey;
  onChange: (w: WeightKey) => void;
  label: string;
  compact?: boolean;
  prices?: boolean;
}) {
  return (
    <div role="radiogroup" aria-label={`Pack size for ${label}`} className={cn("flex flex-wrap", compact ? "gap-1" : "gap-2.5")}>
      {variants.map((v) => {
        const active = v.weight === value;
        return (
          <button
            key={v.weight}
            type="button"
            role="radio"
            aria-checked={active}
            disabled={!v.inStock}
            onClick={() => onChange(v.weight)}
            className={cn(
              "rounded-full border font-semibold transition disabled:opacity-40 disabled:line-through",
              compact ? "px-1.5 py-1 text-[0.66rem] sm:px-2" : "flex min-w-[5.2rem] flex-col items-center px-4 py-2 text-sm lg:py-[clamp(0.25rem,1.1svh,0.5rem)]",
              active ? "border-forest bg-forest text-cream shadow-sm" : "border-line bg-white text-ink hover:border-forest/60",
            )}
          >
            <span>{v.weight}</span>
            {prices && <span className={cn("text-xs font-medium", active ? "text-gold-light" : "text-muted")}>₹{v.price.toLocaleString("en-IN")}</span>}
          </button>
        );
      })}
    </div>
  );
}
