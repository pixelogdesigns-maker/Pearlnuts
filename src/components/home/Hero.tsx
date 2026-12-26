import { Check } from "lucide-react";
import { ButtonLink } from "@/components/common/Button";
import { LeafCorner } from "@/components/common/Decor";
import HeroSlider from "@/components/home/HeroSlider";
import { hero } from "@/config/content";

/** Section A: the large hero banner. The picture on the right is HeroSlider (photos are set in config/images.ts). */
export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-forest-dark text-cream">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(700px_460px_at_78%_42%,rgb(217_169_40/0.28),transparent_62%),radial-gradient(900px_500px_at_0%_100%,rgb(29_90_65/0.9),transparent_60%),linear-gradient(135deg,#092b20_0%,#123d2c_55%,#0d3324_100%)]"
      />
      <LeafCorner className="-left-6 bottom-6 hidden rotate-[200deg] scale-150 opacity-70 md:block" />
      <LeafCorner className="-right-8 top-2 hidden scale-150 opacity-60 md:block" />

      <div className="container-x relative grid items-center gap-10 pb-40 pt-12 sm:pt-16 lg:grid-cols-[1.2fr_1fr] lg:gap-6 lg:pb-40 lg:pt-20">
        <div className="animate-rise text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/50 px-4 py-2 text-[0.7rem] font-bold uppercase tracking-[0.16em] text-gold-light">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
            Premium dry fruits, nuts &amp; seeds
          </span>
          <h1 className="mt-6 text-[2.9rem] font-semibold leading-[1.04] tracking-tight sm:text-6xl lg:text-[3.6rem] xl:text-[4.1rem]">
            {hero.titleLine1}
            <span className="mt-1 block font-medium italic text-gold-light">{hero.titleLine2}</span>
          </h1>
          <p className="mx-auto mt-6 max-w-lg text-lg leading-relaxed text-cream/85">{hero.text}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink to="/shop" size="lg" className="w-full sm:w-auto">
              {hero.primaryCta}
            </ButtonLink>
            <ButtonLink to="/combos" variant="outline-light" size="lg" className="w-full sm:w-auto">
              {hero.secondaryCta}
            </ButtonLink>
          </div>
          <ul className="mt-9 flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm font-medium text-cream/85">
            {hero.trust.map((t) => (
              <li key={t} className="flex items-center gap-2">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gold text-forest-dark">
                  <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>

        <HeroSlider />
      </div>
    </section>
  );
}
