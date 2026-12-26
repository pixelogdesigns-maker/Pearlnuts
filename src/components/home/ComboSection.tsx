import { AlertCircle } from "lucide-react";
import { Button, ButtonLink } from "@/components/common/Button";
import { LeafCorner } from "@/components/common/Decor";
import SectionHeading from "@/components/common/SectionHeading";
import { Skeleton } from "@/components/common/Skeleton";
import StateMessage from "@/components/common/StateMessage";
import { useCombos } from "@/hooks/useCombos";
import ComboCarousel, { comboCardWidth } from "./ComboCarousel";

/** Section E: the Must Try Combos, in one short row with arrow buttons so they take little height. */
export default function ComboSection() {
  const { data: combos, loading, error, retry } = useCombos();
  const seeMoreButton = (
    <ButtonLink to="/combos" variant="outline-light" size="lg">
      See more
    </ButtonLink>
  );
  const seeMore = <div className="mt-8 text-center">{seeMoreButton}</div>;

  return (
    <section aria-labelledby="combos-title" className="relative overflow-hidden bg-[radial-gradient(700px_320px_at_50%_0%,rgb(217_169_40/0.2),transparent_65%),linear-gradient(180deg,#0f3a29,#092b20)] py-12 text-cream sm:py-16">
      <LeafCorner className="-right-8 -top-4 hidden scale-150 opacity-60 md:block" />
      <div className="container-x relative">
        <div id="combos-title">
          <SectionHeading tone="dark" label="Must Try Combos" title={<>Every variety, <span className="italic text-gold-light">one box</span></>} intro="Our most-loved combos, packed with every product in one box." />
        </div>

        <div className="mt-8">
          {error ? (
            <>
              <StateMessage icon={AlertCircle} tone="error" title="We couldn't load the combos" actions={<Button onClick={retry}>Try again</Button>} className="[&_h2]:text-cream [&_p]:text-cream/80">
                Please check your connection and try again.
              </StateMessage>
              {seeMore}
            </>
          ) : loading || !combos ? (
            <>
              <div className="no-scrollbar @container -mx-2 flex gap-5 overflow-hidden px-2 py-3 lg:gap-6">
                {[0, 1, 2].map((i) => (
                  <Skeleton key={i} className={`h-[26rem] shrink-0 rounded-[1.75rem] opacity-20 ${comboCardWidth}`} />
                ))}
              </div>
              {seeMore}
            </>
          ) : (
            <ComboCarousel combos={combos}>{seeMoreButton}</ComboCarousel>
          )}
        </div>
      </div>
    </section>
  );
}
