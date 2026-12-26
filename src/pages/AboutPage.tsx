import { BadgeCheck, Gem, Package, Sprout } from "lucide-react";
import { ButtonLink } from "@/components/common/Button";
import PageHeader from "@/components/common/PageHeader";
import SampleBadge from "@/components/common/SampleBadge";
import { about } from "@/config/content";
import { usePageTitle } from "@/hooks/usePageTitle";

const commitmentIcons = [Gem, Sprout, BadgeCheck];

function Block({ icon: Icon, title, paragraphs }: { icon: typeof Package; title: string; paragraphs: string[] }) {
  return (
    <section className="rounded-3xl border border-line bg-white p-7 shadow-card">
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-forest text-gold-light">
        <Icon className="h-6 w-6" aria-hidden="true" />
      </span>
      <h2 className="mt-4 text-2xl font-semibold text-forest">{title}</h2>
      <div className="mt-3 space-y-3 leading-relaxed text-ink/85">
        {paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
    </section>
  );
}

export default function AboutPage() {
  usePageTitle("About us");
  return (
    <>
      <PageHeader title="About PearlNuts" intro="Naturally nutritious, carefully selected and packed with love." crumbs={[{ label: "Home", to: "/" }, { label: "About Us" }]} />

      <div className="container-x py-12 lg:py-16">
        <section aria-labelledby="story" className="mx-auto max-w-3xl text-center">
          <h2 id="story" className="text-3xl font-semibold text-forest sm:text-4xl">
            Our story
          </h2>
          <p className="mt-6 font-display text-2xl font-medium italic leading-snug text-forest sm:text-[1.9rem]">{about.story.lead}</p>
          <p className="mt-5 text-lg leading-relaxed text-ink/85">{about.story.body}</p>
          <ul className="mt-7 flex flex-wrap items-center justify-center gap-x-3 gap-y-2" aria-label="What we stand for">
            {about.story.values.map((v, i) => (
              <li key={v} className="flex items-center gap-3">
                {i > 0 && <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-gold" />}
                <span className="rounded-full bg-forest px-5 py-2 text-[0.8rem] font-bold uppercase tracking-[0.12em] text-gold-light">{v}</span>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="commitment" className="mt-14">
          <div className="text-center">
            <SampleBadge>Draft copy for the sections below, to be replaced with the brand's own details</SampleBadge>
          </div>
          <h2 id="commitment" className="mt-4 text-center text-3xl font-semibold text-forest">
            Our commitment to quality
          </h2>
          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {about.commitment.map((c, i) => {
              const Icon = commitmentIcons[i % commitmentIcons.length];
              return (
                <li key={c.title} className="rounded-3xl bg-forest p-7 text-cream shadow-card">
                  <Icon className="h-8 w-8 text-gold" strokeWidth={1.6} aria-hidden="true" />
                  <h3 className="mt-4 text-xl font-semibold text-gold-light">{c.title}</h3>
                  <p className="mt-2 leading-relaxed text-cream/85">{c.text}</p>
                </li>
              );
            })}
          </ul>
        </section>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          <Block icon={Sprout} title="Sourcing" paragraphs={about.sourcing} />
          <Block icon={Package} title="Quality and packaging" paragraphs={about.packaging} />
        </div>

        <div className="mt-14 text-center">
          <ButtonLink to="/shop" size="lg">
            Shop PearlNuts
          </ButtonLink>
        </div>
      </div>
    </>
  );
}
