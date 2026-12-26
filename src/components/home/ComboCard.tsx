import { ShoppingBag } from "lucide-react";
import { Button } from "@/components/common/Button";
import ComboArt from "@/components/products/ComboArt";
import { useAddToCart } from "@/hooks/useAddToCart";
import type { ComboWithItems } from "@/hooks/useCombos";
import { formatINR } from "@/utils/format";
import { productTitle } from "@/utils/product";

/**
 * One combo card, kept compact so the combos fit on one screen. Used on the home page and the Combos page.
 */
export default function ComboCard({ combo, showContents = false }: { combo: ComboWithItems; showContents?: boolean }) {
  const { addCombo } = useAddToCart();
  const many = combo.itemCount > 9;
  const few = combo.itemCount <= 6;

  return (
    <article className="relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-gold/70 bg-[linear-gradient(160deg,var(--color-sandal-light),var(--color-sandal))] p-5 text-ink shadow-[0_22px_50px_-18px_rgb(0_0_0/0.55)] ring-4 ring-gold/25 sm:p-6">
      <span aria-hidden="true" className="absolute -right-10 -top-10 h-36 w-36 rounded-full border border-gold-dark/20" />
      <div className="relative flex items-start justify-between gap-4">
        <div>
          <span className="inline-block rounded-full bg-forest px-3 py-1 text-[0.66rem] font-bold uppercase tracking-[0.13em] text-gold-light">{combo.tag}</span>
          <h3 className="mt-2.5 text-xl font-semibold leading-tight text-forest sm:text-2xl">{combo.name}</h3>
          <p className="mt-1 text-sm font-medium text-ink/85">
            {combo.itemCount} × {combo.unitWeight} = {combo.totalWeight}
          </p>
        </div>
        <p className="shrink-0 text-right">
          <span className="block text-xs font-semibold text-ink/80">Price</span>
          <span className="block font-display text-3xl font-bold leading-none text-forest sm:text-4xl">{formatINR(combo.price)}</span>
        </p>
      </div>

      <div className="relative my-3 flex min-h-[7rem] flex-1 items-center justify-center">
        {combo.image ? (
          <img src={combo.image} alt={`${combo.name} contents`} loading="lazy" decoding="async" className="max-h-44 w-full object-contain" />
        ) : (
          <ComboArt products={combo.products} cols={many ? 7 : few ? 6 : 5} mobileCols={few ? 3 : 5} className={many || few ? "w-full" : "w-[78%]"} />
        )}
      </div>

      {showContents ? (
        <p className="relative text-center text-[0.8rem] leading-snug text-ink/85">
          <span className="font-semibold text-forest">Includes: </span>
          {combo.products.map(productTitle).join(" · ")}
        </p>
      ) : (
        <p className="relative line-clamp-2 text-center text-sm leading-snug text-ink/85">{combo.description}</p>
      )}

      <Button variant="secondary" size="md" className="relative mt-3 w-full" onClick={() => addCombo(combo)} aria-label={`Add ${combo.name} to cart`}>
        <ShoppingBag className="h-5 w-5" aria-hidden="true" />
        Add to Cart
      </Button>
    </article>
  );
}
