import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Star } from "lucide-react";
import { GoldCoin, SilverCoin } from "@/components/common/Decor";
import ProductBowl from "@/components/common/ProductBowl";
import { heroSlides } from "@/config/content";
import { heroImage, heroSlideImages } from "@/config/images";
import { useInView, usePrefersReducedMotion } from "@/hooks/useVisibility";
import { heroArt, heroSlideArt } from "@/services/sample/catalog";
import { isLuckyDrawActive } from "@/utils/pricing";
import { cn } from "@/utils/format";
import "./HeroSlider.css";

/** How long each slide stays still before the next one slides in. */
const SLIDE_MS = 4500;
/** A little longer than the slide animation in HeroSlider.css (1000ms). */
const SLIDE_OUT_MS = 1300;

type Slide = (typeof heroSlides)[number];

/** The gold coin slide: one big gold coin with silver coins and a few sparkles. Drawn, so no photo is needed. */
function CoinArt() {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div aria-hidden="true" className="absolute left-1/2 top-[44%] h-[70%] w-[62%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(248_222_151/0.5),transparent)]" />
      <div className="relative mt-[2%] w-[44%] animate-float">
        <GoldCoin className="w-full drop-shadow-[0_26px_22px_rgba(0,0,0,0.45)]" />
        <SilverCoin className="absolute -bottom-[8%] -left-[26%] w-[42%] drop-shadow-[0_14px_12px_rgba(0,0,0,0.4)]" />
        <SilverCoin className="absolute -bottom-[1%] -right-[22%] w-[32%] drop-shadow-[0_12px_10px_rgba(0,0,0,0.4)]" />
        {[
          "-left-[18%] top-[2%] h-6 w-6 [animation-delay:0s]",
          "-right-[16%] top-[30%] h-5 w-5 [animation-delay:0.9s]",
          "left-[8%] -bottom-[16%] h-4 w-4 [animation-delay:1.7s]",
          "left-[40%] -top-[14%] h-4 w-4 [animation-delay:2.2s]",
        ].map((pos) => (
          <svg key={pos} viewBox="0 0 24 24" aria-hidden="true" className={cn("hs-sparkle absolute fill-gold-light", pos)}>
            <path d="M12 0c1 7 5 11 12 12-7 1-11 5-12 12-1-7-5-11-12-12 7-1 11-5 12-12z" />
          </svg>
        ))}
      </div>
    </div>
  );
}

function SlideArt({ slide }: { slide: Slide }) {
  const photo = slide.id === "mix" ? heroImage : heroSlideImages[slide.id];
  if (slide.id === "lucky-draw" && !photo) return <CoinArt />;
  return (
    <div className="absolute inset-x-0 bottom-[3%] w-full animate-float">
      {photo ? (
        <img src={photo} alt={slide.alt} className="w-full drop-shadow-2xl" />
      ) : (
        <ProductBowl
          art={slide.id === "mix" ? heroArt : heroSlideArt[slide.id as "nuts" | "seeds" | "dry-fruits"]}
          seed={slide.id === "mix" ? "hero-bowl" : `hero-${slide.id}`}
          label={slide.alt}
          className="w-full drop-shadow-[0_28px_24px_rgba(0,0,0,0.45)]"
        />
      )}
    </div>
  );
}

/**
 * The picture on the right of the home-page hero. It slides to the next picture by itself, one at a time:
 * the mixed bowl, nuts, seeds, dry fruits and the gold coin lucky draw. Dots under it let a visitor jump to one.
 *
 * - Stops while the mouse is over it, while a dot or link has keyboard focus, while the tab is hidden and while it is off screen.
 * - Visitors who ask their device for reduced motion get no auto-play and no sliding (they can use the dots).
 * - The photos come from config/images.ts (heroImage, heroSlideImages); until then the slides are drawings.
 * - The lucky draw slide is left out when the campaign is off or over, like the Lucky Draw section.
 */
export default function HeroSlider() {
  const slides = heroSlides.filter((s) => s.id !== "lucky-draw" || isLuckyDrawActive());
  const count = slides.length;
  const root = useRef<HTMLDivElement>(null);
  const inView = useInView(root, 0.3);
  const reducedMotion = usePrefersReducedMotion();
  const [pos, setPos] = useState({ active: 0, leaving: -1 });
  const [held, setHeld] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);

  const goTo = useCallback((next: number) => setPos((p) => (p.active === next ? p : { active: next, leaving: p.active })), []);

  // Once a slide has finished sliding out, park it on the right again (unseen) so it always comes back in from the right.
  useEffect(() => {
    if (pos.leaving < 0) return;
    const gone = pos.leaving;
    const t = window.setTimeout(() => setPos((p) => (p.leaving === gone ? { ...p, leaving: -1 } : p)), SLIDE_OUT_MS);
    return () => window.clearTimeout(t);
  }, [pos.leaving, pos.active]);

  useEffect(() => {
    const on = () => setTabVisible(!document.hidden);
    on();
    document.addEventListener("visibilitychange", on);
    return () => document.removeEventListener("visibilitychange", on);
  }, []);

  const playing = count > 1 && inView && tabVisible && !held && !reducedMotion;
  useEffect(() => {
    if (!playing) return;
    const t = window.setTimeout(() => goTo((pos.active + 1) % count), SLIDE_MS);
    return () => window.clearTimeout(t);
  }, [playing, pos.active, count, goTo]);

  const current = slides[Math.min(pos.active, count - 1)];

  return (
    <div
      ref={root}
      role="group"
      aria-roledescription="carousel"
      aria-label="PearlNuts highlights"
      className="mx-auto w-full max-w-[34rem] animate-rise [animation-delay:150ms]"
      data-testid="hero-slider"
      onPointerEnter={(e) => e.pointerType === "mouse" && setHeld(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setHeld(false)}
      onFocus={(e) => e.target.matches(":focus-visible") && setHeld(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node | null) && setHeld(false)}
    >
      <div className="relative">
        <div className="relative mx-auto aspect-[4/3.45] w-[86%] rounded-t-[999px] rounded-b-[2rem] border border-gold/60 bg-[radial-gradient(circle_at_50%_38%,#237a4f_0%,#17543a_52%,#0c3626_100%)] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)]">
          <span aria-hidden="true" className="absolute inset-3 rounded-t-[999px] rounded-b-[1.4rem] border border-gold/25" />
          <span aria-hidden="true" className="absolute left-1/2 top-[14%] h-[52%] w-[70%] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgb(248_222_151/0.5),transparent_68%)]" />
        </div>

        <div className="hs-window absolute inset-y-0 -left-[6%] -right-[6%]" aria-live="off">
          {slides.map((slide, i) => (
            <div
              key={slide.id}
              className="hs-slide"
              data-testid={`hero-slide-${slide.id}`}
              data-state={i === pos.active ? "active" : i === pos.leaving ? "leaving" : undefined}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${count}: ${slide.label}`}
              aria-hidden={i !== pos.active}
            >
              <SlideArt slide={slide} />
            </div>
          ))}
        </div>

        <div className="absolute right-0 top-[6%] z-10 flex h-28 w-28 flex-col items-center justify-center rounded-full border-2 border-gold bg-forest-dark text-center shadow-lift sm:h-32 sm:w-32">
          <span className="flex gap-0.5" aria-hidden="true">
            {[0, 1, 2].map((i) => (
              <Star key={i} className="h-3 w-3 fill-gold text-gold" />
            ))}
          </span>
          <span className="mt-1 font-display text-lg font-semibold leading-tight text-gold-light sm:text-xl">
            Premium
            <br />
            Quality
          </span>
        </div>
      </div>

      <div className="mt-4 flex flex-col items-center gap-1">
        <Link
          key={current.id}
          to={current.to}
          data-testid="hero-slide-link"
          className="hs-caption inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-semibold text-cream/90 transition hover:text-gold-light focus-visible:outline-gold"
        >
          <span className="capitalize">{current.label}</span>
          <span aria-hidden="true" className="text-gold/60">
            ·
          </span>
          <span className="inline-flex items-center gap-1 text-gold-light">
            {current.cta}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </Link>
        <div role="group" aria-label="Choose a picture" className="flex items-center">
          {slides.map((slide, i) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Show ${slide.label}`}
              aria-current={i === pos.active ? "true" : undefined}
              data-testid={`hero-dot-${slide.id}`}
              className="group flex h-6 items-center justify-center px-1"
            >
              <span className={cn("block h-2 rounded-full transition-all duration-500", i === pos.active ? "w-6 bg-gold" : "w-2 bg-cream/35 group-hover:bg-cream/60")} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
