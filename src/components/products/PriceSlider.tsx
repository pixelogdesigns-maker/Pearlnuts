import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { formatINR } from "@/utils/format";
import "./PriceSlider.css";

/** How long the slider waits after the last movement before it changes the list. */
const SETTLE_MS = 250;

/**
 * A price slider with two handles (lowest and highest price). Drag, tap the line, or use the arrow keys.
 * The list below updates a moment after the handles stop moving, and straight away when a handle is let go.
 * `low` and `high` are the values the page currently uses; `onChange` is called with the new pair.
 */
export default function PriceSlider({
  min,
  max,
  step,
  low,
  high,
  onChange,
}: {
  min: number;
  max: number;
  step: number;
  low: number;
  high: number;
  onChange: (low: number, high: number) => void;
}) {
  const clamp = (n: number) => Math.min(max, Math.max(min, n));
  const [range, setRange] = useState({ lo: clamp(low), hi: clamp(high) });
  const live = useRef(range);
  const timer = useRef(0);
  live.current = range;

  // Follow the page when the filter is cleared, or the pack size (and so the price range) changes.
  useEffect(() => {
    setRange({ lo: Math.min(max, Math.max(min, low)), hi: Math.min(max, Math.max(min, high)) });
  }, [low, high, min, max]);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const commit = () => {
    window.clearTimeout(timer.current);
    onChange(live.current.lo, live.current.hi);
  };
  const settleSoon = () => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(commit, SETTLE_MS);
  };

  const move = (which: "lo" | "hi", value: number) => {
    setRange((r) => {
      const next = which === "lo" ? { lo: Math.min(value, r.hi - step), hi: r.hi } : { lo: r.lo, hi: Math.max(value, r.lo + step) };
      live.current = next;
      return next;
    });
    settleSoon();
  };

  const span = max - min || 1;
  const style = { "--lo": (range.lo - min) / span, "--hi": (range.hi - min) / span } as CSSProperties;
  // When both handles are at the far right the low one must sit on top, or it could not be pulled back.
  const lowOnTop = range.lo > min + span / 2;
  const common = { type: "range" as const, min, max, step, onPointerUp: commit, onKeyUp: commit, onBlur: commit };

  return (
    <div>
      <div className="flex items-center justify-between gap-2 text-sm">
        <span className="rounded-full bg-cream px-3 py-1 font-bold text-forest">{formatINR(range.lo)}</span>
        <span aria-hidden="true" className="text-muted">
          to
        </span>
        <span className="rounded-full bg-cream px-3 py-1 font-bold text-forest">{formatINR(range.hi)}</span>
      </div>
      <div className="price-slider mt-2 px-0" style={style}>
        <div className="price-slider__track" aria-hidden="true" />
        <div className="price-slider__fill" aria-hidden="true" />
        <input {...common} aria-label="Minimum price" aria-valuetext={formatINR(range.lo)} value={range.lo} onChange={(e) => move("lo", Number(e.target.value))} style={{ zIndex: lowOnTop ? 3 : 1 }} />
        <input {...common} aria-label="Maximum price" aria-valuetext={formatINR(range.hi)} value={range.hi} onChange={(e) => move("hi", Number(e.target.value))} style={{ zIndex: 2 }} />
      </div>
      <div className="mt-1 flex justify-between text-xs text-muted" aria-hidden="true">
        <span>{formatINR(min)}</span>
        <span>{formatINR(max)}</span>
      </div>
    </div>
  );
}
