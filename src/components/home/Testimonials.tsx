import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import ProductBowl from "@/components/common/ProductBowl";
import SampleBadge from "@/components/common/SampleBadge";
import SectionHeading from "@/components/common/SectionHeading";
import Stars from "@/components/common/Stars";
import { reviews, sampleReviews } from "@/config/content";
import { useInView, usePrefersReducedMotion } from "@/hooks/useVisibility";
import { sampleProducts } from "@/services/sample/catalog";
import type { Review } from "@/types";
import { cn } from "@/utils/format";

/** How long each review stays open while the rail turns by itself. Stops for good once the visitor uses it. */
const AUTO_ADVANCE_MS = 6000;

/** Placeholder picture backgrounds, used in turn when a review has no photo yet. */
const placeholderBackgrounds = [
  "bg-[radial-gradient(circle_at_50%_35%,#237a4f,#0f3a29_72%)]",
  "bg-[radial-gradient(circle_at_50%_35%,#f8ecd0,#e3c98f_78%)]",
  "bg-[radial-gradient(circle_at_50%_35%,#f3d98a,#c9951c_80%)]",
];

interface Sizes {
  /** Width of a closed frame. */
  closed: number;
  /** How much of each closed frame shows (the rest is tucked under its neighbour). */
  step: number;
  /** Width of the open frame. */
  open: number;
  /** Height of every frame. */
  height: number;
}

/** Frame sizes for the width of the section. Phones show a thin sliver of each neighbour, wide screens the whole rail. */
function sizesFor(width: number): Sizes {
  if (width < 560) return { closed: 76, step: 46, open: Math.max(210, Math.min(272, width - 92)), height: 384 };
  if (width < 900) return { closed: 120, step: 76, open: Math.min(440, width - 120), height: 416 };
  if (width < 1200) return { closed: 150, step: 104, open: 520, height: 448 };
  return { closed: 170, step: 128, open: 600, height: 480 };
}

const FRAME = 8; // the white mat around each photograph, in px

/**
 * One framed photograph in the rail. The picture is laid out at the size of the OPEN frame and the frame is a window onto it:
 * when the frame opens out the window widens and shows more of the picture, so it re-crops instead of stretching or scaling.
 * The caption only appears on the open frame.
 */
function Frame({
  review,
  index,
  open,
  sizes,
  left,
  zIndex,
  animate,
  onOpen,
}: {
  review: Review;
  index: number;
  open: boolean;
  sizes: Sizes;
  left: number;
  zIndex: number;
  animate: boolean;
  onOpen: () => void;
}) {
  const art = sampleProducts.find((p) => p.slug === review.artSlug)?.art;
  const layerWidth = sizes.open - FRAME * 2;
  const layer: CSSProperties = { width: layerWidth, left: "50%", marginLeft: -layerWidth / 2 };
  const captionWidth = layerWidth - 24;

  return (
    <li
      data-review-frame
      aria-current={open ? "true" : undefined}
      aria-label={`Review ${index + 1} of ${reviews.length}`}
      style={{ left, width: open ? sizes.open : sizes.closed, height: sizes.height, zIndex }}
      className={cn(
        "group absolute top-0 rounded-[1.4rem] bg-white shadow-[-10px_6px_24px_-8px_rgb(18_61_44/0.45)]",
        animate && "transition-[left,width] duration-[650ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
      )}
    >
      <div className="relative h-full overflow-hidden rounded-[1.05rem]" style={{ margin: FRAME, height: `calc(100% - ${FRAME * 2}px)` }}>
        {/* The picture: always the width of the open frame, centred, so a narrow frame crops it. */}
        <div data-review-picture className={cn("absolute inset-y-0 overflow-hidden", !review.photo && placeholderBackgrounds[index % placeholderBackgrounds.length])} style={layer}>
          {review.photo ? (
            <img src={review.photo} alt="" loading="lazy" decoding="async" draggable={false} className="h-full w-full object-cover" />
          ) : art ? (
            <ProductBowl art={art} seed={`review-${review.id}`} className="absolute left-1/2 top-[8%] w-[56%] -translate-x-1/2" />
          ) : null}
        </div>

        {/* Closed frames are dimmed a little; the open one is clear. */}
        <span aria-hidden="true" className={cn("pointer-events-none absolute inset-0 bg-forest-dark transition-opacity duration-500", open ? "opacity-0" : "opacity-45 group-hover:opacity-20")} />

        {/* The caption, written at the open width so it never re-wraps while the frame moves. */}
        <figure
          aria-hidden={open ? undefined : true}
          className={cn(
            "absolute bottom-3 rounded-2xl bg-cream/95 p-4 shadow-card backdrop-blur-sm transition-[opacity,transform] duration-500",
            open ? "translate-y-0 opacity-100 delay-200" : "pointer-events-none translate-y-3 opacity-0",
          )}
          style={{ width: captionWidth, left: "50%", marginLeft: -captionWidth / 2 }}
        >
          <Quote className="absolute right-3 top-3 h-7 w-7 text-gold/40" aria-hidden="true" />
          <Stars rating={review.rating} className="h-3.5 w-3.5" />
          <blockquote className="mt-2 line-clamp-4 font-display text-[1.05rem] font-medium leading-snug text-forest sm:text-xl">“{review.text}”</blockquote>
          <figcaption className="mt-3 flex items-center gap-2.5">
            <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-forest text-sm font-bold text-gold-light">
              {review.name.charAt(0)}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-bold">{sampleReviews ? `[${review.name}]` : review.name}</span>
              <span className="block truncate text-xs text-muted">{sampleReviews ? `[${review.location}], India` : `${review.location}, India`}</span>
            </span>
            {sampleReviews && (
              <span className="hidden shrink-0 sm:block">
                <SampleBadge>Sample</SampleBadge>
              </span>
            )}
          </figcaption>
        </figure>

        {!open && (
          <button type="button" onClick={onOpen} aria-label={`Show review ${index + 1} of ${reviews.length}`} className="absolute inset-0 z-10 cursor-pointer rounded-[1.05rem] focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-gold" />
        )}
      </div>
    </li>
  );
}

/**
 * Section I: the reviews as framed photographs shingled into a rail, with the middle one opened out to carry its caption.
 * - The open frame turns by itself every few seconds until the visitor uses it, and waits while the pointer is over it or it is off screen.
 * - Click a closed frame, press the arrow buttons or the arrow keys, tap a dot, or swipe or drag the rail to move.
 * - Visitors who ask their device for reduced motion get no turning by itself and no sliding.
 * Labelled as samples until genuine reviews (and customer photos in config/images.ts) replace them.
 */
export default function Testimonials() {
  const count = reviews.length;
  const reducedMotion = usePrefersReducedMotion();
  const section = useRef<HTMLElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const inView = useInView(section, 0.3);
  const [width, setWidth] = useState(0);
  const [animate, setAnimate] = useState(false);
  const [active, setActive] = useState(Math.floor((count - 1) / 2));
  const [used, setUsed] = useState(false); // the visitor has taken over
  const [hovering, setHovering] = useState(false);
  const [focused, setFocused] = useState(false);
  const drag = useRef<{ x: number; moved: boolean } | null>(null);
  const suppressClick = useRef(false);

  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    const measure = () => setWidth(el.clientWidth);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [count]);

  // Start sliding only after the first layout, so the rail does not animate in from nowhere.
  const measured = width > 0;
  useEffect(() => {
    if (!measured) return;
    const id = requestAnimationFrame(() => setAnimate(true));
    return () => cancelAnimationFrame(id);
  }, [measured]);

  const go = useCallback(
    (to: number, byVisitor = true) => {
      if (byVisitor) setUsed(true);
      setActive(((to % count) + count) % count);
    },
    [count],
  );

  const auto = inView && !reducedMotion && !used && !hovering && !focused && count > 1;
  useEffect(() => {
    if (!auto) return;
    const id = window.setTimeout(() => setActive((a) => (a + 1) % count), AUTO_ADVANCE_MS);
    return () => window.clearTimeout(id);
  }, [auto, active, count]);

  if (count === 0) return null;

  const sizes = sizesFor(width || 1000);
  const groupWidth = (count - 1) * sizes.step + sizes.open;
  const shift = groupWidth <= width ? (width - groupWidth) / 2 : -Math.min(Math.max(active * sizes.step + sizes.open / 2 - width / 2, 0), groupWidth - width);
  const leftOf = (i: number) => shift + (i <= active ? i * sizes.step : i * sizes.step + sizes.open - sizes.closed);

  return (
    <section ref={section} aria-labelledby="reviews-title" className="overflow-hidden py-16 sm:py-24">
      <div className="container-x">
        <div id="reviews-title">
          <SectionHeading label="Reviews" title="What our customers say" extra={sampleReviews ? <SampleBadge>Sample testimonials, replace with real reviews</SampleBadge> : undefined} />
        </div>

        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Customer reviews"
          className="mt-10 sm:mt-12"
          onPointerEnter={(e) => {
            if (e.pointerType === "mouse") setHovering(true);
          }}
          onPointerLeave={() => setHovering(false)}
          onFocus={() => setFocused(true)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocused(false);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") {
              e.preventDefault();
              go(active + 1);
            } else if (e.key === "ArrowLeft") {
              e.preventDefault();
              go(active - 1);
            }
          }}
        >
          <div
            ref={box}
            className="relative -my-6 py-6"
            style={{ touchAction: "pan-y" }}
            onPointerDown={(e) => {
              drag.current = { x: e.clientX, moved: false };
            }}
            onPointerMove={(e) => {
              if (drag.current && Math.abs(e.clientX - drag.current.x) > 8) drag.current.moved = true;
            }}
            onPointerUp={(e) => {
              const d = drag.current;
              drag.current = null;
              if (!d) return;
              const dx = e.clientX - d.x;
              if (Math.abs(dx) > 40) {
                suppressClick.current = true;
                window.setTimeout(() => (suppressClick.current = false), 0);
                go(active + (dx < 0 ? 1 : -1));
              } else if (d.moved) {
                suppressClick.current = true;
                window.setTimeout(() => (suppressClick.current = false), 0);
              }
            }}
            onPointerCancel={() => (drag.current = null)}
          >
            <ul className="relative" style={{ height: sizes.height }}>
              {reviews.map((r, i) => (
                <Frame
                  key={r.id}
                  review={r}
                  index={i}
                  open={i === active}
                  sizes={sizes}
                  left={leftOf(i)}
                  zIndex={i === active ? 40 : 30 - Math.abs(i - active)}
                  animate={animate}
                  onOpen={() => {
                    if (!suppressClick.current) go(i);
                  }}
                />
              ))}
            </ul>
          </div>

          <p className="sr-only" aria-live="polite">
            {used ? `Review ${active + 1} of ${count}: ${reviews[active].text}` : ""}
          </p>

          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => go(active - 1)}
              aria-label="Previous review"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-forest/20 bg-white text-forest shadow-card transition hover:border-gold hover:bg-gold hover:text-forest-dark"
            >
              <ChevronLeft className="h-6 w-6" aria-hidden="true" />
            </button>
            <div className="flex items-center" role="group" aria-label="Choose a review">
              {reviews.map((r, i) => (
                <button key={r.id} type="button" onClick={() => go(i)} aria-label={`Show review ${i + 1} of ${count}`} aria-current={i === active ? "true" : undefined} className="group/dot flex h-6 items-center px-1">
                  <span className={cn("block h-2.5 rounded-full transition-all duration-300", i === active ? "w-7 bg-gold" : "w-2.5 bg-forest/25 group-hover/dot:bg-forest/50")} />
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => go(active + 1)}
              aria-label="Next review"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-forest/20 bg-white text-forest shadow-card transition hover:border-gold hover:bg-gold hover:text-forest-dark"
            >
              <ChevronRight className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
