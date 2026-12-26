import { useCallback, useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { useInView, usePrefersReducedMotion } from "@/hooks/useVisibility";
import { cn } from "@/utils/format";

/** After a visitor swipes or scrolls the row themselves, it waits this long before drifting again. */
const RESUME_AFTER_MS = 4000;

/**
 * A row of cards that drifts slowly to the left and loops, so many cards fit in one short strip.
 * - Stops while the pointer is over it, while something inside has focus, and for a few seconds after a swipe or scroll.
 * - Only moves while it is on screen. Visitors who ask their device for reduced motion get a still row (they can still swipe or scroll it).
 * - It is a normal scrollable row, so a visitor can swipe or scroll it by hand at any time.
 * - The cards are repeated (the copies are hidden from screen readers) so the end joins the start without a jump.
 *
 * Card widths use container units (`cqw`, the width of this row), so write them like `w-[calc((100cqw-0.75rem)/2)]`.
 * `gapClassName` sets the space between cards and must put the same space after the last card, e.g. `gap-3 pr-3`.
 */
export default function AutoScrollRow({
  count,
  label,
  itemClassName,
  gapClassName,
  speed = 30,
  renderItem,
}: {
  /** How many different cards there are. */
  count: number;
  label: string;
  itemClassName: string;
  gapClassName: string;
  /** Pixels per second. */
  speed?: number;
  renderItem: (index: number, isCopy: boolean) => ReactNode;
}) {
  const reducedMotion = usePrefersReducedMotion();
  const scroller = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const inView = useInView(scroller, 0.1);
  const [copies, setCopies] = useState(2);

  const running = inView && !reducedMotion && count > 0;

  // Live state read by the animation loop. Refs, so changing them never re-renders.
  const hovering = useRef(false);
  const focused = useRef(false);
  const holdUntil = useRef(0);
  const loopWidth = useRef(0);
  const lastSet = useRef(0);

  // Measure one full set of cards, and add copies until the row is long enough to loop.
  useEffect(() => {
    const el = scroller.current;
    const list = track.current;
    if (!el || !list) return;
    const measure = () => {
      const items = list.children;
      const first = items[0] as HTMLElement | undefined;
      const next = items[count] as HTMLElement | undefined;
      if (!first || !next) return;
      const width = next.offsetLeft - first.offsetLeft;
      if (width <= 0) return;
      loopWidth.current = width;
      const needed = Math.max(2, Math.ceil(el.clientWidth / width) + 1);
      setCopies((c) => (c === needed ? c : needed));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [count]);

  // The slow drift. The position is kept as a decimal here because browsers round scrollLeft.
  useEffect(() => {
    const el = scroller.current;
    if (!el || !running) return;
    let raf = 0;
    let last = performance.now();
    let pos = el.scrollLeft;
    const tick = (now: number) => {
      const dt = Math.min(now - last, 64);
      last = now;
      const loop = loopWidth.current;
      const held = hovering.current || focused.current || now < holdUntil.current;
      if (!held && loop > 0) {
        // If the visitor moved the row since the last frame, carry on from where they left it.
        if (Math.abs(el.scrollLeft - lastSet.current) > 1.5) pos = el.scrollLeft;
        pos += (speed * dt) / 1000;
        while (pos >= loop) pos -= loop;
        lastSet.current = pos;
        el.scrollLeft = pos;
      } else {
        pos = el.scrollLeft;
        lastSet.current = pos;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [running, speed]);

  // A swipe, wheel turn or key press by the visitor: hold still for a few seconds.
  const hold = useCallback(() => {
    holdUntil.current = performance.now() + RESUME_AFTER_MS;
  }, []);
  const onScroll = useCallback(() => {
    const el = scroller.current;
    if (!el) return;
    // A scroll the loop did not make (a swipe, the wheel, or focus moving to a card) is the visitor's: hold still for a moment.
    if (Math.abs(el.scrollLeft - lastSet.current) > 1.5) hold();
  }, [hold]);

  return (
    <div
      ref={scroller}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      className="no-scrollbar @container -mb-5 -mx-2 overflow-x-auto overscroll-x-contain px-2 pb-8 pt-3 [scroll-behavior:auto]"
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") hovering.current = true;
      }}
      onPointerLeave={() => {
        hovering.current = false;
      }}
      onPointerDown={hold}
      onTouchStart={hold}
      onWheel={hold}
      onKeyDown={hold}
      onFocus={() => {
        focused.current = true;
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) focused.current = false;
      }}
      onScroll={onScroll}
    >
      <ul ref={track} className={cn("flex w-max items-stretch", gapClassName)}>
        {Array.from({ length: copies }, (_, k) =>
          Array.from({ length: count }, (_, i) => (
            <li key={`${k}-${i}`} aria-hidden={k > 0 ? true : undefined} className={cn("flex shrink-0", itemClassName)}>
              <div className="w-full">{renderItem(i, k > 0)}</div>
            </li>
          )),
        )}
      </ul>
    </div>
  );
}
