import { Link } from "react-router-dom";
import { Button } from "@/components/common/Button";
import { WEIGHTS } from "@/types";
import type { CategorySlug, WeightKey } from "@/types";
import { cn } from "@/utils/format";
import PriceSlider from "./PriceSlider";

/** The lowest and highest price for the chosen pack size, and the step the slider moves in. */
export interface PriceBounds {
  min: number;
  max: number;
  step: number;
}

export interface FilterValues {
  category?: CategorySlug;
  weight: WeightKey;
  minPrice?: number;
  maxPrice?: number;
}

const categories: { label: string; slug?: CategorySlug }[] = [
  { label: "All products" },
  { label: "Nuts", slug: "nuts" },
  { label: "Dry Fruits", slug: "dry-fruits" },
  { label: "Seeds", slug: "seeds" },
];

const groupTitle = "text-[0.72rem] font-bold uppercase tracking-[0.16em] text-gold-dark";

/** Category, pack size and price filters. Used in the desktop sidebar and the mobile drawer. */
export default function FilterPanel({
  values,
  searchString,
  onWeight,
  onPrice,
  onClear,
  priceBounds,
}: {
  values: FilterValues;
  /** Current query string (including "?"), kept when moving between categories. */
  searchString: string;
  onWeight: (w: WeightKey) => void;
  onPrice: (min?: number, max?: number) => void;
  onClear: () => void;
  /** Price range of the whole shop for the chosen pack size. Until it is known the slider is not shown. */
  priceBounds?: PriceBounds;
}) {
  return (
    <div className="space-y-7">
      <fieldset>
        <legend className={groupTitle}>Category</legend>
        <ul className="mt-3 space-y-1">
          {categories.map((c) => {
            const active = c.slug === values.category;
            return (
              <li key={c.label}>
                <Link
                  to={{ pathname: c.slug ? `/shop/${c.slug}` : "/shop", search: searchString }}
                  aria-current={active ? "page" : undefined}
                  className={cn("flex items-center justify-between rounded-xl px-3.5 py-2.5 text-[0.95rem] font-semibold transition", active ? "bg-forest text-cream" : "text-ink hover:bg-forest/8")}
                >
                  {c.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </fieldset>

      <fieldset>
        <legend className={groupTitle}>Pack size</legend>
        <div role="radiogroup" aria-label="Pack size" className="mt-3 flex flex-wrap gap-2">
          {WEIGHTS.map((w) => (
            <button
              key={w}
              type="button"
              role="radio"
              aria-checked={values.weight === w}
              onClick={() => onWeight(w)}
              className={cn("rounded-full border px-3.5 py-1.5 text-sm font-semibold transition", values.weight === w ? "border-forest bg-forest text-cream" : "border-line bg-white hover:border-forest/60")}
            >
              {w}
            </button>
          ))}
        </div>
        <p className="mt-2 text-xs text-muted">Prices on this page are shown for the selected pack size.</p>
      </fieldset>

      <fieldset>
        <legend className={groupTitle}>Price for {values.weight}</legend>
        <div className="mt-3">
          {priceBounds && priceBounds.max > priceBounds.min ? (
            <PriceSlider
              min={priceBounds.min}
              max={priceBounds.max}
              step={priceBounds.step}
              low={values.minPrice ?? priceBounds.min}
              high={values.maxPrice ?? priceBounds.max}
              // At the very ends the slider means "no limit", so those are not kept in the address.
              onChange={(lo, hi) => onPrice(lo <= priceBounds.min ? undefined : lo, hi >= priceBounds.max ? undefined : hi)}
            />
          ) : (
            <p className="text-sm text-muted">Loading prices…</p>
          )}
        </div>
      </fieldset>

      <Button variant="ghost" size="sm" className="w-full" onClick={onClear}>
        Clear all filters
      </Button>
    </div>
  );
}
