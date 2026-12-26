import { ButtonLink } from "@/components/common/Button";
import ProductBowl from "@/components/common/ProductBowl";
import { Pearls } from "@/components/common/Decor";
import { promo } from "@/config/content";
import { promoImage } from "@/config/images";
import { heroArt } from "@/services/sample/catalog";

/** Section D: the green and gold promotional banner. */
export default function PromoBanner() {
  return (
    <section aria-label="Promotion" className="pb-16 sm:pb-20">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[2rem] bg-[radial-gradient(600px_300px_at_90%_50%,rgb(217_169_40/0.35),transparent_65%),linear-gradient(120deg,#092b20,#123d2c_60%,#1a5139)] px-6 py-10 text-cream shadow-lift ring-1 ring-gold/40 sm:px-12 sm:py-14">
          <span aria-hidden="true" className="absolute -right-16 -top-16 h-64 w-64 rounded-full border border-gold/30" />
          <span aria-hidden="true" className="absolute -right-6 -top-6 h-44 w-44 rounded-full border border-gold/20" />
          <div className="relative grid items-center gap-6 md:grid-cols-[1.2fr_1fr]">
            <div className="text-center">
              <Pearls />
              <h2 className="mt-4 text-[2.1rem] font-semibold leading-[1.08] tracking-tight sm:text-5xl">
                {promo.headline.split(". ")[0]}.
                <span className="block italic text-gold-light">{promo.headline.split(". ")[1]}</span>
              </h2>
              <p className="mx-auto mt-4 max-w-md text-lg text-cream/85">{promo.text}</p>
              <ButtonLink to="/shop" size="lg" className="mt-7 w-full sm:w-auto">
                {promo.cta}
              </ButtonLink>
            </div>
            <div className="mx-auto w-full max-w-sm md:max-w-none">
              {promoImage ? (
                <img src={promoImage} alt="" loading="lazy" decoding="async" className="w-full rounded-2xl" />
              ) : (
                <ProductBowl art={heroArt} seed="promo-bowl" className="w-full drop-shadow-[0_24px_20px_rgba(0,0,0,0.4)]" />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
