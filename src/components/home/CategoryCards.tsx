import { useEffect, useRef, useState } from "react";
import { AlertCircle, ArrowRight, X } from "lucide-react";
import { Link } from "react-router-dom";
import ProductBowl from "@/components/common/ProductBowl";
import { Skeleton } from "@/components/common/Skeleton";
import StateMessage from "@/components/common/StateMessage";
import { Button } from "@/components/common/Button";
import { categoryMessages } from "@/config/content";
import { useAsync } from "@/hooks/useAsync";
import { getCategories } from "@/services/categoryService";
import { tileTint } from "@/components/products/ProductImage";
import { cn } from "@/utils/format";
import "./CategoryCards.css";

/** The colour of each tile. Own palette: roasted brown, plum and leaf green. */
const tileTone: Record<string, string> = {
  nuts: "bg-gradient-to-br from-[#9a6633] to-[#693f1f]",
  "dry-fruits": "bg-gradient-to-br from-[#8c3a4b] to-[#5b2030]",
  seeds: "bg-gradient-to-br from-[#4f8247] to-[#2c5729]",
};

/**
 * Section B: Shop by Category. A compact strip that overlaps the bottom of the hero.
 * Three coloured tiles across on every screen, each with a round picture on top and the name.
 * Tapping a tile swaps the picture for a short message and a "Shop now" link (see categoryMessages in config/content.ts).
 * It closes again on another tap, the close button, Escape, or a tap anywhere else.
 */
export default function CategoryCards() {
  const {
    data: categories,
    loading,
    error,
    retry,
  } = useAsync(getCategories, []);
  const [open, setOpen] = useState<string | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const faces = useRef<Record<string, HTMLButtonElement | null>>({});
  const links = useRef<Record<string, HTMLAnchorElement | null>>({});
  // Where to put keyboard focus after the next change: into the message that just opened, or back on the tile that closed.
  const focusNext = useRef<{ slug: string; to: "link" | "face" } | null>(null);

  useEffect(() => {
    const want = focusNext.current;
    if (!want) return;
    focusNext.current = null;
    (want.to === "link"
      ? links.current[want.slug]
      : faces.current[want.slug]
    )?.focus();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const outside = (e: PointerEvent) => {
      if (root.current && !root.current.contains(e.target as Node))
        setOpen(null);
    };
    const escape = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      const inside = root.current?.contains(document.activeElement);
      if (inside) focusNext.current = { slug: open, to: "face" };
      setOpen(null);
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  return (
    <section
      aria-labelledby="categories-title"
      className="relative z-10 -mt-24 pb-4 lg:-mt-28"
    >
      <div className="container-x">
        <div
          ref={root}
          className="relative rounded-[1.75rem] bg-white px-3 pb-4 pt-9 shadow-lift ring-1 ring-line sm:px-6 md:pb-5 md:pt-10"
        >
          <h2
            id="categories-title"
            className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-forest px-6 py-2 font-sans text-[0.75rem] font-bold uppercase tracking-[0.18em] text-gold-light shadow-card sm:text-[0.8rem]"
          >
            Shop by category
          </h2>

          {error ? (
            <StateMessage
              icon={AlertCircle}
              tone="error"
              title="We couldn't load the categories"
              actions={<Button onClick={retry}>Try again</Button>}
            >
              Please check your connection and try again.
            </StateMessage>
          ) : (
            // --c is the size of the round picture. It sits half above its tile, so each item leaves room for half of it.
            <ul className="grid grid-cols-3 gap-2.5 sm:gap-5 md:gap-8">
              {loading || !categories
                ? [0, 1, 2].map((i) => (
                    <li
                      key={i}
                      className="pt-[calc(var(--c)/2)] [--c:3.9rem] sm:[--c:5.2rem] md:[--c:6rem]"
                    >
                      <Skeleton className="h-28 w-full rounded-[1.4rem] sm:h-32 md:h-36" />
                    </li>
                  ))
                : categories.map((c) => {
                    const isOpen = open === c.slug;
                    const panelId = `category-message-${c.slug}`;
                    return (
                      <li
                        key={c.slug}
                        className="pt-[calc(var(--c)/2)] [--c:3.9rem] sm:[--c:5.2rem] md:[--c:6rem]"
                      >
                        <div
                          data-testid={`category-tile-${c.slug}`}
                          data-open={isOpen ? "" : undefined}
                          className={cn(
                            "cat-tile relative h-full min-h-[8rem] rounded-[1.4rem] text-white shadow-card ring-1 ring-gold/40 sm:min-h-[8.4rem] md:min-h-[9rem]",
                            tileTone[c.slug],
                          )}
                        >
                          {/* Face: the round picture and the name. */}
                          <button
                            type="button"
                            ref={(el) => {
                              faces.current[c.slug] = el;
                            }}
                            inert={isOpen}
                            aria-expanded={isOpen}
                            aria-controls={panelId}
                            data-testid={`category-face-${c.slug}`}
                            onClick={(e) => {
                              if (e.detail === 0)
                                focusNext.current = {
                                  slug: c.slug,
                                  to: "link",
                                }; // opened from the keyboard
                              setOpen(isOpen ? null : c.slug);
                            }}
                            className="cat-face group relative flex h-full min-h-[inherit] w-full flex-col items-center justify-end rounded-[inherit] px-1 pb-3 pt-[calc(var(--c)/2+0.3rem)] text-center focus-visible:outline-gold sm:pb-4"
                          >
                            <span
                              className={cn(
                                "absolute left-1/2 top-0 flex h-[var(--c)] w-[var(--c)] -translate-x-1/2 -translate-y-1/2 items-center justify-center overflow-hidden rounded-full border-[3px] border-gold bg-white shadow-lift",
                                tileTint[c.slug],
                              )}
                            >
                              {c.image ? (
                                <img
                                  src={c.image}
                                  alt=""
                                  loading="lazy"
                                  decoding="async"
                                  className="h-full w-full object-cover"
                                />
                              ) : (
                                <ProductBowl
                                  art={c.art}
                                  seed={`cat-${c.slug}`}
                                  className="w-[132%] max-w-none translate-y-[3%] transition duration-500 group-hover:scale-105"
                                />
                              )}
                            </span>
                            <span className="font-display text-[1rem] font-semibold leading-tight sm:text-xl md:text-2xl">
                              {c.name}
                            </span>
                          </button>

                          {/* Message: a short line and the link to the shop page. */}
                          <div
                            id={panelId}
                            role="group"
                            aria-label={c.name}
                            inert={!isOpen}
                            data-testid={`category-message-${c.slug}`}
                            className="cat-msg flex flex-col rounded-[inherit] px-2 pb-3 pt-7 text-center sm:px-8 sm:py-3"
                          >
                            <button
                              type="button"
                              aria-label={`Close ${c.name} message`}
                              data-testid={`category-close-${c.slug}`}
                              onClick={() => {
                                focusNext.current = {
                                  slug: c.slug,
                                  to: "face",
                                };
                                setOpen(null);
                              }}
                              className="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-full sm:h-6 sm:w-6 text-white/70 transition hover:bg-white/15 hover:text-white focus-visible:outline-gold sm:right-2 sm:top-2"
                            >
                              <X className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                            {/* my-auto centres the text and link, and on a very narrow phone lets them grow downwards (never up under the close button). */}
                            <div className="my-auto flex flex-col items-center gap-2 sm:gap-3">
                              <p className="text-[0.72rem] font-medium leading-snug sm:text-base md:text-lg">
                                {categoryMessages[c.slug] ?? c.blurb}
                              </p>
                              <Link
                                ref={(el) => {
                                  links.current[c.slug] = el;
                                }}
                                to={`/shop/${c.slug}`}
                                aria-label={`Shop ${c.name}`}
                                data-testid={`category-link-${c.slug}`}
                                className="inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-gold px-2.5 py-1.5 text-[0.7rem] min-[400px]:px-3 font-bold text-forest-dark shadow-gold transition hover:bg-gold-light focus-visible:outline-white sm:px-4 sm:py-2 sm:text-sm"
                              >
                                Shop now
                                <ArrowRight
                                  className="hidden h-3 w-3 min-[400px]:block sm:h-3.5 sm:w-3.5"
                                  aria-hidden="true"
                                />
                              </Link>
                            </div>
                          </div>
                        </div>
                      </li>
                    );
                  })}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
