import { ShoppingBag, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { ButtonLink } from "@/components/common/Button";
import PageHeader from "@/components/common/PageHeader";
import QuantitySelector from "@/components/common/QuantitySelector";
import { Skeleton } from "@/components/common/Skeleton";
import StateMessage from "@/components/common/StateMessage";
import CartSummary from "@/components/cart/CartSummary";
import ComboThumb from "@/components/cart/ComboThumb";
import ProductImage, { tileTint } from "@/components/products/ProductImage";
import { useAsync } from "@/hooks/useAsync";
import { useCart } from "@/hooks/useCart";
import { usePageTitle } from "@/hooks/usePageTitle";
import { getProductsBySlugs } from "@/services/productService";
import { cn, formatINR } from "@/utils/format";

export default function CartPage() {
  usePageTitle("Your cart");
  const { lines, ready, subtotal, weightGrams, setQty, removeItem, clear } = useCart();
  const productSlugs = lines.filter((l) => l.kind === "product").map((l) => l.slug);
  const { data: products } = useAsync(() => getProductsBySlugs([...new Set(productSlugs)]), [[...new Set(productSlugs)].sort().join(",")]);
  const bySlug = new Map((products ?? []).map((p) => [p.slug, p]));

  return (
    <>
      <PageHeader title="Your cart" crumbs={[{ label: "Home", to: "/" }, { label: "Cart" }]} />
      <div className="container-x py-8 lg:py-12">
        {!ready ? (
          <div className="grid gap-8 lg:grid-cols-[1fr_24rem]">
            <div className="space-y-4">
              <Skeleton className="h-32 w-full rounded-3xl" />
              <Skeleton className="h-32 w-full rounded-3xl" />
            </div>
            <Skeleton className="h-96 w-full rounded-3xl" />
          </div>
        ) : lines.length === 0 ? (
          <StateMessage
            icon={ShoppingBag}
            title="Your cart is empty"
            actions={
              <>
                <ButtonLink to="/shop">Start shopping</ButtonLink>
                <ButtonLink to="/combos" variant="outline">
                  See combos
                </ButtonLink>
              </>
            }
          >
            Add some nuts, dry fruits or seeds and they will show up here.
          </StateMessage>
        ) : (
          <div className="grid items-start gap-8 lg:grid-cols-[1fr_24rem]">
            <section aria-labelledby="cart-items">
              <div className="flex items-center justify-between">
                <h2 id="cart-items" className="text-2xl font-semibold text-forest">
                  Items ({lines.reduce((n, l) => n + l.qty, 0)})
                </h2>
                <button type="button" onClick={clear} className="text-sm font-semibold text-berry underline-offset-4 hover:underline">
                  Empty cart
                </button>
              </div>
              <ul className="mt-5 space-y-4">
                {lines.map((line) => {
                  const product = bySlug.get(line.slug);
                  const href = line.kind === "combo" ? "/combos" : `/product/${line.slug}`;
                  return (
                    <li key={line.key} className="flex gap-4 rounded-3xl border border-line bg-white p-4 shadow-card sm:gap-5 sm:p-5">
                      <Link to={href} aria-label={`View ${line.name}`} className={cn("flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-2xl p-2 sm:h-28 sm:w-28", product ? tileTint[product.category] : "bg-forest")}>
                        {product ? <ProductImage product={product} /> : <ComboThumb />}
                      </Link>
                      <div className="flex min-w-0 flex-1 flex-col">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <h3 className="text-lg font-semibold leading-snug text-forest">
                              <Link to={href} className="hover:underline">
                                {line.name}
                              </Link>
                            </h3>
                            <p className="mt-0.5 text-sm text-muted">
                              {line.kind === "combo" ? "Combo pack" : `Pack size: ${line.variant}`} · {formatINR(line.unitPrice)} each
                            </p>
                          </div>
                          <button type="button" onClick={() => removeItem(line.key)} aria-label={`Remove ${line.name} ${line.variant} from cart`} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-berry transition hover:bg-berry/10">
                            <Trash2 className="h-5 w-5" aria-hidden="true" />
                          </button>
                        </div>
                        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-3">
                          <QuantitySelector value={line.qty} min={0} size="sm" label={`${line.name} ${line.variant}`} onChange={(n) => setQty(line.key, n)} />
                          <p className="font-display text-xl font-bold text-forest">{formatINR(line.unitPrice * line.qty)}</p>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
              <Link to="/shop" className="mt-6 inline-block text-sm font-bold text-forest underline underline-offset-4">
                ← Continue shopping
              </Link>
            </section>

            <aside aria-label="Order summary" className="lg:sticky lg:top-28">
              <CartSummary subtotal={subtotal} weightGrams={weightGrams} context="cart">
                <ButtonLink to="/checkout" size="lg" className="w-full">
                  Proceed to Checkout
                </ButtonLink>
              </CartSummary>
            </aside>
          </div>
        )}
      </div>
    </>
  );
}
