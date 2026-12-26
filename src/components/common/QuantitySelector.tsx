import { Minus, Plus } from "lucide-react";
import { MAX_QTY } from "@/services/cartService";
import { cn } from "@/utils/format";

export default function QuantitySelector({
  value,
  onChange,
  label,
  min = 1,
  size = "md",
}: {
  value: number;
  onChange: (next: number) => void;
  /** Used for screen readers, e.g. the product name. */
  label: string;
  /** Use 0 in the cart so "minus" at 1 removes the line. */
  min?: number;
  size?: "sm" | "md";
}) {
  const dims = size === "sm" ? "h-9 w-9" : "h-11 w-11";
  return (
    <div className="inline-flex items-center rounded-full border border-line bg-white" role="group" aria-label={`Quantity of ${label}`}>
      <button
        type="button"
        onClick={() => onChange(value - 1)}
        disabled={value <= min}
        aria-label={`Decrease quantity of ${label}`}
        className={cn("flex items-center justify-center rounded-full text-forest transition hover:bg-forest/8 disabled:opacity-35", dims)}
      >
        <Minus className="h-4 w-4" aria-hidden="true" />
      </button>
      <span className="min-w-8 text-center text-sm font-bold tabular-nums" aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(value + 1)}
        disabled={value >= MAX_QTY}
        aria-label={`Increase quantity of ${label}`}
        className={cn("flex items-center justify-center rounded-full text-forest transition hover:bg-forest/8 disabled:opacity-35", dims)}
      >
        <Plus className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}
