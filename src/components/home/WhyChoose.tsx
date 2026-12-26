import { useRef } from "react";
import SectionHeading from "@/components/common/SectionHeading";
import { whyChoose } from "@/config/content";
import { GemIcon, SealIcon, ShieldIcon, SproutIcon } from "./WhyIcons";
import { useWhyMotion } from "./useWhyMotion";
import "./WhyChoose.css";

const icons = { gem: GemIcon, shield: ShieldIcon, sprout: SproutIcon, badge: SealIcon } as const;

/** The gold line that draws itself under "PearlNuts?" (it is part of the word's box, so it never moves the layout). */
function Underline() {
  return (
    <svg className="why-underline pointer-events-none absolute left-0 top-[88%] block w-full overflow-visible" viewBox="0 0 200 12" aria-hidden="true" focusable="false">
      <path d="M3 8.5C45 3.5 100 3 140 5.5S185 8 197 4" pathLength={1} fill="none" stroke="var(--color-gold)" strokeWidth={3} strokeLinecap="round" />
    </svg>
  );
}

/**
 * Section G: four reasons to choose PearlNuts.
 * The motion (scroll reveal, underline, hover and icons) is in useWhyMotion.ts and WhyChoose.css.
 * Everything here is plain visible markup, so the section reads fine even if that script never runs.
 * The four cards always sit in one row. They shrink with the screen: on a phone and small tablet a card shows the icon
 * and title only (the short description is kept for screen readers), and the description shows from 768px up.
 */
export default function WhyChoose() {
  const root = useRef<HTMLElement>(null);
  useWhyMotion(root);

  return (
    <section ref={root} data-why aria-labelledby="why-title" className="bg-white py-16 sm:py-24">
      <div className="container-x">
        <div id="why-title" className="why-head" data-why-head>
          <SectionHeading
            label="Why PearlNuts"
            labelClassName="why-badge"
            titleClassName="why-title"
            title={
              <>
                Why choose{" "}
                <span className="relative inline-block italic text-gold-dark">
                  PearlNuts?
                  <Underline />
                </span>
              </>
            }
          />
        </div>
        <ul className="mt-8 grid grid-cols-4 gap-1.5 sm:mt-12 sm:gap-3 md:gap-4 lg:gap-6">
          {whyChoose.map((item) => {
            const Icon = icons[item.icon];
            return (
              <li key={item.title} data-why-card className="why-card rounded-2xl border border-line bg-cream px-1 py-3 text-center max-[359px]:px-0.5 sm:px-2 sm:py-5 md:p-4 lg:rounded-3xl lg:p-7">
                <span className="why-icon mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-forest text-gold-light ring-2 ring-gold/25 sm:h-14 sm:w-14 lg:h-[4.5rem] lg:w-[4.5rem] lg:ring-4">
                  <Icon />
                </span>
                <h3 className="mt-2 text-[0.66rem] font-semibold leading-tight text-forest [overflow-wrap:anywhere] max-[359px]:text-[0.56rem] sm:mt-4 sm:text-sm md:text-base lg:mt-5 lg:text-xl lg:leading-normal">{item.title}</h3>
                <p className="text-[0.8rem] leading-snug text-muted max-md:sr-only md:mt-2 lg:text-[0.95rem] lg:leading-relaxed">{item.text}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
