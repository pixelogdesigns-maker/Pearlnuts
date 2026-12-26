import { CalendarDays, Trophy } from "lucide-react";
import { ButtonLink } from "@/components/common/Button";
import { GoldCoin, LeafCorner, SilverCoin } from "@/components/common/Decor";
import { luckyDraw } from "@/config/commerce";
import { formatINR } from "@/utils/format";
import { isLuckyDrawActive } from "@/utils/pricing";

/** The slab table, shared by the home section and the Lucky Draw page. */
export function EntriesTable({ dark = false }: { dark?: boolean }) {
  return (
    <div className={dark ? "rounded-3xl bg-cream px-6 pb-6 pt-14 text-ink shadow-lift sm:pt-[4.5rem]" : "rounded-3xl bg-white p-6 shadow-card"}>
      <table className="w-full text-left">
        <caption className="sr-only">Lucky draw entries by purchase value</caption>
        <thead>
          <tr className="border-b-2 border-gold/50">
            <th scope="col" className="pb-3 text-[0.7rem] font-bold uppercase tracking-[0.16em] text-gold-dark">
              Purchase value
            </th>
            <th scope="col" className="pb-3 text-right text-[0.7rem] font-bold uppercase tracking-[0.16em] text-gold-dark">
              Lucky draw entries
            </th>
          </tr>
        </thead>
        <tbody>
          {luckyDraw.slabs.map((s) => (
            <tr key={s.min} className="border-b border-line last:border-0">
              <th scope="row" className="py-3 font-display text-lg font-semibold text-forest">
                {formatINR(s.min)} {s.min === luckyDraw.slabs[luckyDraw.slabs.length - 1].min ? "and above" : ""}
              </th>
              <td className="py-3 text-right font-bold text-gold-dark">
                {s.entries} {s.entries === 1 ? "entry" : "entries"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Section H: the Lucky Draw promotion. All details come from config/commerce.ts. Hidden when the campaign is off or over. */
export default function LuckyDrawSection() {
  if (!isLuckyDrawActive()) return null;

  return (
    <section aria-labelledby="lucky-title" className="relative overflow-hidden bg-[radial-gradient(700px_400px_at_85%_20%,rgb(217_169_40/0.3),transparent_62%),linear-gradient(135deg,#092b20,#123d2c_65%,#0d3324)] py-16 text-cream sm:py-24">
      <LeafCorner className="-left-8 -top-2 hidden scale-150 opacity-50 md:block" />
      <span aria-hidden="true" className="absolute -bottom-24 right-10 h-72 w-72 rounded-full border border-gold/25" />
      <div className="container-x relative grid items-center gap-10 lg:grid-cols-[1.15fr_1fr]">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2 text-[0.72rem] font-bold uppercase tracking-[0.15em] text-forest-dark">
            <Trophy className="h-4 w-4" aria-hidden="true" />
            {luckyDraw.title}
          </span>
          <h2 id="lucky-title" className="mt-5 text-[2.3rem] font-semibold leading-[1.05] tracking-tight sm:text-6xl">
            {luckyDraw.headline.split(" ").slice(0, -1).join(" ")} <span className="italic text-gold-light">{luckyDraw.headline.split(" ").slice(-1)}</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-cream/85">
            Shop for {formatINR(luckyDraw.minPurchase)} or more between {luckyDraw.periodLabel} and you are entered into the draw. The more you spend, the more entries you earn.
          </p>
          <ul className="mt-6 flex flex-wrap justify-center gap-3 text-sm font-semibold">
            <li className="flex items-center gap-2 rounded-full bg-cream/10 px-4 py-2.5 ring-1 ring-gold/40">
              <GoldCoin className="h-6 w-6" />1 × {luckyDraw.firstPrize}
            </li>
            <li className="flex items-center gap-2 rounded-full bg-cream/10 px-4 py-2.5 ring-1 ring-gold/40">
              <SilverCoin className="h-6 w-6" />
              {luckyDraw.otherWinners} × {luckyDraw.otherPrize}
            </li>
          </ul>
          <p className="mt-5 flex items-center justify-center gap-2 text-sm font-medium text-cream/80">
            <CalendarDays className="h-4 w-4 text-gold" aria-hidden="true" />
            Offer period: {luckyDraw.periodLabel} · Draw on {luckyDraw.drawLabel}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink to="/shop" size="lg" className="w-full sm:w-auto">
              Join Now
            </ButtonLink>
            <ButtonLink to="/lucky-draw" variant="outline-light" size="lg" className="w-full sm:w-auto">
              How it works
            </ButtonLink>
          </div>
        </div>

        <div className="relative mx-auto mt-14 w-full max-w-md lg:mt-0">
          <div aria-hidden="true" className="pointer-events-none absolute -right-4 -top-16 z-10 flex items-end">
            <GoldCoin className="h-28 w-28 animate-float drop-shadow-xl sm:h-32 sm:w-32" />
            <SilverCoin className="-ml-4 h-16 w-16 drop-shadow-lg" />
            <SilverCoin className="-ml-3 mb-4 h-12 w-12 drop-shadow-lg" />
          </div>
          <EntriesTable dark />
        </div>
      </div>
    </section>
  );
}
