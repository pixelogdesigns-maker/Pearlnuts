import { CalendarDays, Gift, ShoppingBag, Trophy } from "lucide-react";
import { ButtonLink } from "@/components/common/Button";
import { GoldCoin, SilverCoin } from "@/components/common/Decor";
import PageHeader from "@/components/common/PageHeader";
import StateMessage from "@/components/common/StateMessage";
import { EntriesTable } from "@/components/home/LuckyDrawSection";
import { luckyDraw } from "@/config/commerce";
import { usePageTitle } from "@/hooks/usePageTitle";
import { formatINR } from "@/utils/format";
import { isLuckyDrawActive } from "@/utils/pricing";

const steps = [
  { icon: ShoppingBag, title: "Shop", text: `Order ${formatINR(luckyDraw.minPurchase)} or more during the offer period.` },
  { icon: Gift, title: "Earn entries", text: "The bigger your order, the more entries you get." },
  { icon: Trophy, title: "Win", text: `Winners are drawn on ${luckyDraw.drawLabel}.` },
];

export default function LuckyDrawPage() {
  usePageTitle("Lucky draw");
  const active = isLuckyDrawActive();

  return (
    <>
      <PageHeader title={luckyDraw.title} intro={luckyDraw.headline} crumbs={[{ label: "Home", to: "/" }, { label: "Lucky Draw" }]} />
      <div className="container-x py-12 lg:py-16">
        {!active ? (
          <StateMessage icon={Trophy} title="The lucky draw isn't running right now" actions={<ButtonLink to="/shop">Browse products</ButtonLink>}>
            Check back soon for the next one.
          </StateMessage>
        ) : (
          <>
            <ol className="grid gap-5 md:grid-cols-3">
              {steps.map((s, i) => (
                <li key={s.title} className="rounded-3xl border border-line bg-white p-7 text-center shadow-card">
                  <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-forest text-gold-light ring-4 ring-gold/25">
                    <s.icon className="h-7 w-7" strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <p className="mt-4 text-xs font-bold uppercase tracking-[0.16em] text-gold-dark">Step {i + 1}</p>
                  <h2 className="mt-1 text-2xl font-semibold text-forest">{s.title}</h2>
                  <p className="mt-2 text-muted">{s.text}</p>
                </li>
              ))}
            </ol>

            <div className="mt-12 grid gap-8 lg:grid-cols-2">
              <section aria-labelledby="prizes" className="rounded-3xl bg-forest p-8 text-cream shadow-card">
                <h2 id="prizes" className="text-3xl font-semibold text-gold-light">
                  The prizes
                </h2>
                <ul className="mt-6 space-y-4">
                  <li className="flex items-center gap-4 rounded-2xl bg-cream/10 p-4 ring-1 ring-gold/40">
                    <GoldCoin className="h-14 w-14 shrink-0" />
                    <p>
                      <span className="block text-sm text-cream/70">1 winner</span>
                      <span className="block font-display text-xl font-semibold capitalize">{luckyDraw.firstPrize}</span>
                    </p>
                  </li>
                  <li className="flex items-center gap-4 rounded-2xl bg-cream/10 p-4 ring-1 ring-gold/40">
                    <SilverCoin className="h-14 w-14 shrink-0" />
                    <p>
                      <span className="block text-sm text-cream/70">{luckyDraw.otherWinners} winners</span>
                      <span className="block font-display text-xl font-semibold capitalize">{luckyDraw.otherPrize}</span>
                    </p>
                  </li>
                </ul>
                <p className="mt-6 flex items-center gap-2 text-cream/85">
                  <CalendarDays className="h-5 w-5 text-gold" aria-hidden="true" />
                  Offer period: {luckyDraw.periodLabel} · Draw on {luckyDraw.drawLabel}
                </p>
              </section>

              <section aria-labelledby="entries">
                <h2 id="entries" className="sr-only">
                  Entries
                </h2>
                <EntriesTable />
              </section>
            </div>

            <section aria-labelledby="terms" className="mt-10 rounded-3xl border border-dashed border-line bg-white p-7">
              <h2 id="terms" className="text-xl font-semibold text-forest">
                Terms
              </h2>
              {/* TODO(client): replace with the real eligibility rules and terms. Nothing here is invented. */}
              <p className="mt-2 text-muted">Eligibility and full terms will be added here by PearlNuts.</p>
            </section>

            <div className="mt-10 text-center">
              <ButtonLink to="/shop" size="lg">
                Shop now and join
              </ButtonLink>
            </div>
          </>
        )}
      </div>
    </>
  );
}
