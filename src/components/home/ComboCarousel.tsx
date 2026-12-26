import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { usePrefersReducedMotion } from "@/hooks/useVisibility";
import type { ComboWithItems } from "@/hooks/useCombos";
import { cn } from "@/utils/format";
import ComboCard from "./ComboCard";

/** Width of one card: the whole row on a phone (one combo clearly in view), half the row from tablet up (two combos clearly in view). */
export const comboCardWidth = "w-[100cqw] md:w-[calc((100cqw-1.25rem)/2)] lg:w-[calc((100cqw-1.5rem)/2)]";

const arrowButton =
  "absolute top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-gold-dark/40 bg-gold text-forest-dark shadow-lift transition hover:bg-gold-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream disabled:pointer-events-none disabled:opacity-0 md:h-12 md:w-12";

/**
 * The home page combos: one row that stays still until the visitor moves it.
 * - Round arrow buttons on the left and right move it one combo at a time (the one that has nowhere to go fades out).
 * - Swiping, the mouse wheel and the Tab key work too, and the row snaps to a whole combo.
 * - At rest it shows one full combo on a phone and two full combos on a tablet or computer.
 */
export default function ComboCarousel({ combos, children }: { combos: ComboWithItems[]; children?: ReactNode }) {
  const reducedMotion = usePrefersReducedMotion();
  const scroller = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const update = useCallback(() => {
    const el = scroller.current;
    if (!el) return;
    const start = el.scrollLeft <= 2;
    const end = el.scrollLeft >= el.scrollWidth - el.clientWidth - 2;
    setEdge((e) => (e.start === start && e.end === end ? e : { start, end }));
  }, []);

  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [update, combos.length]);

  const step = (direction: 1 | -1) => {
    const el = scroller.current;
    if (!el) return;
    const items = el.querySelectorAll("li");
    const first = items[0] as HTMLElement | undefined;
    const second = items[1] as HTMLElement | undefined;
    const width = first && second ? second.offsetLeft - first.offsetLeft : el.clientWidth;
    el.scrollBy({ left: direction * width, behavior: reducedMotion ? "auto" : "smooth" });
  };

  const fits = edge.start && edge.end; // everything is already in view: no arrows needed

  return (
    <div>
      <div className="relative">
        <button type="button" onClick={() => step(-1)} disabled={edge.start} aria-label="Previous combo" className={cn(arrowButton, "-left-3 lg:-left-6", fits && "hidden")}>
          <ChevronLeft className="h-6 w-6" aria-hidden="true" />
        </button>
        <button type="button" onClick={() => step(1)} disabled={edge.end} aria-label="Next combo" className={cn(arrowButton, "-right-3 lg:-right-6", fits && "hidden")}>
          <ChevronRight className="h-6 w-6" aria-hidden="true" />
        </button>

        <div
          ref={scroller}
          role="region"
          aria-roledescription="carousel"
          aria-label="Must Try Combos"
          onScroll={update}
          className="no-scrollbar @container -mx-2 snap-x snap-mandatory scroll-px-2 overflow-x-auto overscroll-x-contain px-2 py-3"
        >
          <ul className="flex w-max items-stretch gap-5 lg:gap-6">
            {combos.map((c) => (
              <li key={c.slug} className={cn("flex shrink-0 snap-start", comboCardWidth)}>
                <div className="w-full">
                  <ComboCard combo={c} />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {children && <div className="mt-6 flex justify-center sm:mt-8">{children}</div>}
    </div>
  );
}
