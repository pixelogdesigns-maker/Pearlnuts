import { AlertCircle } from "lucide-react";
import { Button } from "@/components/common/Button";
import PageHeader from "@/components/common/PageHeader";
import { Skeleton } from "@/components/common/Skeleton";
import StateMessage from "@/components/common/StateMessage";
import ComboCard from "@/components/home/ComboCard";
import { useCombos } from "@/hooks/useCombos";
import { usePageTitle } from "@/hooks/usePageTitle";

export default function CombosPage() {
  usePageTitle("Must try combos");
  const { data: combos, loading, error, retry } = useCombos();

  return (
    <>
      <PageHeader compact title="Must Try Combos" intro="Every variety in one box, in 100g and 250g packs." crumbs={[{ label: "Home", to: "/" }, { label: "Must Try Combos" }]} />
      <section className="bg-[linear-gradient(180deg,#0f3a29,#092b20)] py-8 text-cream lg:py-4">
        <div className="container-x grid gap-5 lg:grid-cols-2 lg:gap-6 xl:grid-cols-3">
          {error ? (
            <div className="lg:col-span-2 xl:col-span-3">
              <StateMessage icon={AlertCircle} tone="error" title="We couldn't load the combos" actions={<Button onClick={retry}>Try again</Button>} className="[&_h2]:text-cream [&_p]:text-cream/80">
                Please check your connection and try again.
              </StateMessage>
            </div>
          ) : loading || !combos ? (
            <>
              <Skeleton className="h-[26rem] rounded-[1.75rem] opacity-20" />
              <Skeleton className="h-[26rem] rounded-[1.75rem] opacity-20" />
              <Skeleton className="hidden h-[26rem] rounded-[1.75rem] opacity-20 xl:block" />
            </>
          ) : (
            combos.map((c) => (
              // With an odd number of cards on a two-column screen, the last one sits centred on its own row.
              <div key={c.slug} className="lg:max-xl:odd:last:col-span-2 lg:max-xl:odd:last:w-[calc(50%-0.75rem)] lg:max-xl:odd:last:justify-self-center">
                <ComboCard combo={c} showContents />
              </div>
            ))
          )}
        </div>
      </section>
    </>
  );
}
