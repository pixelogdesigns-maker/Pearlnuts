import { AlertCircle, Banknote, CreditCard, Leaf, ShoppingBag, SearchX, Thermometer, Truck } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Button, ButtonLink } from "@/components/common/Button";
import Breadcrumbs from "@/components/common/Breadcrumbs";
import QuantitySelector from "@/components/common/QuantitySelector";
import SampleBadge from "@/components/common/SampleBadge";
import { Skeleton } from "@/components/common/Skeleton";
import StateMessage from "@/components/common/StateMessage";
import NutritionTable from "@/components/products/NutritionTable";
import Price from "@/components/products/Price";
import RatingLine from "@/components/products/RatingLine";
import ProductGrid from "@/components/products/ProductGrid";
import ProductImage, { tileTint } from "@/components/products/ProductImage";
import WeightSelector from "@/components/products/WeightSelector";
import WishlistButton from "@/components/products/WishlistButton";
import { delivery } from "@/config/commerce";
import { useAddToCart } from "@/hooks/useAddToCart";
import { useAsync } from "@/hooks/useAsync";
import { usePageTitle } from "@/hooks/usePageTitle";
import { getProduct, getRelatedProducts } from "@/services/productService";
import type { WeightKey } from "@/types";
import { cn, formatINR } from "@/utils/format";
import { categoryLabel, productTitle, variantFor } from "@/utils/product";

function ProductSkeleton() {
  return (
    <div className="container-x grid gap-10 py-10 lg:grid-cols-2">
      <Skeleton className="aspect-square w-full rounded-3xl" />
      <div className="space-y-4">
        <Skeleton className="h-5 w-24" />
        <Skeleton className="h-10 w-3/4" />
        <Skeleton className="h-8 w-40" />
        <Skeleton className="h-24 w-full" />
        <Skeleton className="h-14 w-full" />
      </div>
    </div>
  );
}

export default function ProductPage() {
  const { slug = "" } = useParams();
  const navigate = useNavigate();
  const { addProduct } = useAddToCart();
  const { data: product, loading, error, retry } = useAsync(() => getProduct(slug), [slug]);
  const { data: related } = useAsync(async () => (product ? getRelatedProducts(product, 4) : []), [product?.slug]);

  const [weight, setWeight] = useState<WeightKey>("250g");
  const [qty, setQty] = useState(1);
  const [imageIndex, setImageIndex] = useState(0);

  // Reset the choices when a different product opens (for example from "You may also like").
  useEffect(() => {
    setWeight("250g");
    setQty(1);
    setImageIndex(0);
  }, [slug]);

  usePageTitle(product ? productTitle(product) : error ? "Something went wrong" : undefined);

  if (error) {
    return (
      <div className="container-x py-16">
        <StateMessage icon={AlertCircle} tone="error" title="We couldn't load this product" actions={<Button onClick={retry}>Try again</Button>}>
          Please check your connection and try again.
        </StateMessage>
      </div>
    );
  }
  if (loading) return <ProductSkeleton />;
  if (!product) {
    return (
      <div className="container-x py-16">
        <StateMessage icon={SearchX} title="We couldn't find that product" actions={<ButtonLink to="/shop">Browse all products</ButtonLink>}>
          It may have been renamed or is no longer sold.
        </StateMessage>
      </div>
    );
  }

  const title = productTitle(product);
  const variant = variantFor(product, weight);
  const total = variant.price * qty;
  const galleryCount = Math.max(1, product.images.length);

  return (
    <>
      <Breadcrumbs crumbs={[{ label: "Home", to: "/" }, { label: "Shop", to: "/shop" }, { label: categoryLabel[product.category], to: `/shop/${product.category}` }, { label: title }]} />

      <div className="container-x grid gap-8 py-8 [--pp:clamp(0.5rem,2.3svh,1.6rem)] lg:grid-cols-[minmax(0,clamp(20rem,72svh,46%))_minmax(0,1fr)] lg:gap-x-12 lg:gap-y-[var(--pp)] lg:py-[var(--pp)] xl:gap-x-14">
        {/* On a laptop or desktop the picture stretches to the height of the text column, so it ends level with the Add to Cart row. Spacing and sizes scale with the screen height (--pp) so the whole block and the four points under it fit on one screen. */}
        <div className="flex flex-col">
          <div className={cn("relative aspect-square overflow-hidden rounded-[2rem] shadow-card lg:aspect-auto lg:min-h-[18rem] lg:flex-1", tileTint[product.category])}>
            <div className="absolute inset-0 p-8 sm:p-12 lg:p-8">
              <ProductImage product={product} index={imageIndex} />
            </div>
            <WishlistButton slug={product.slug} name={title} className="absolute right-4 top-4 h-11 w-11" />
          </div>
          {galleryCount > 1 && (
            <ul className="mt-4 grid grid-cols-4 gap-3" aria-label="Product pictures">
              {Array.from({ length: galleryCount }, (_, i) => (
                <li key={i}>
                  <button
                    type="button"
                    onClick={() => setImageIndex(i)}
                    aria-label={`Show picture ${i + 1}`}
                    aria-current={i === imageIndex}
                    className={cn("aspect-square w-full overflow-hidden rounded-2xl border-2 p-1.5", tileTint[product.category], i === imageIndex ? "border-forest" : "border-transparent")}
                  >
                    <ProductImage product={product} index={i} />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div>
          <p className="text-[0.72rem] font-bold uppercase tracking-[0.16em] text-gold-dark">
            <Link to={`/shop/${product.category}`} className="hover:underline">
              {categoryLabel[product.category]}
            </Link>
          </p>
          <h1 className="mt-2 text-3xl font-semibold text-forest sm:text-4xl lg:mt-1 lg:text-[clamp(1.6rem,4.8svh,2.5rem)] lg:leading-tight">{title}</h1>
          {product.rating !== undefined && (
            <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 lg:mt-[calc(var(--pp)*0.5)]">
              <RatingLine product={product} size="md" />
              <SampleBadge>Sample rating and sold numbers</SampleBadge>
            </div>
          )}
          <div className="mt-4 lg:mt-[calc(var(--pp)*0.6)]">
            <Price variant={variant} size="pdp" />
          </div>
          <p className="mt-5 leading-relaxed text-ink/85 lg:mt-[calc(var(--pp)*0.8)] lg:leading-normal">{product.description}</p>

          <div className="mt-7 lg:mt-[var(--pp)]">
            <p className="mb-3 text-sm font-bold lg:mb-[calc(var(--pp)*0.6)]">
              Pack size: <span className="font-medium text-muted">{weight}</span>
            </p>
            <WeightSelector variants={product.variants} value={weight} onChange={setWeight} label={title} prices />
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-4 lg:mt-[var(--pp)]">
            <QuantitySelector value={qty} onChange={setQty} label={title} />
            <p className="text-sm text-muted">
              Total <strong className="text-lg text-forest">{formatINR(total)}</strong>
            </p>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:mt-[var(--pp)]">
            <Button variant="secondary" size="lg" className="flex-1 lg:h-[clamp(2.75rem,6.7svh,3.5rem)]" onClick={() => addProduct(product, weight, qty)} disabled={!variant.inStock}>
              <ShoppingBag className="h-5 w-5 text-gold-light" aria-hidden="true" />
              Add to Cart
            </Button>
            <Button
              size="lg"
              className="flex-1 lg:h-[clamp(2.75rem,6.7svh,3.5rem)]"
              disabled={!variant.inStock}
              onClick={() => {
                addProduct(product, weight, qty, { silent: true, onAdded: () => navigate("/checkout") });
              }}
            >
              Buy Now
            </Button>
          </div>
          {!variant.inStock && <p className="mt-3 text-sm font-semibold text-berry">This pack size is out of stock.</p>}

        </div>

        <ul
          aria-label="Delivery and payment"
          className="grid grid-cols-4 gap-1 rounded-2xl border border-line bg-white px-1.5 py-4 text-[0.68rem] leading-snug max-[359px]:text-[0.62rem] sm:px-3 md:px-4 md:py-3.5 md:text-sm lg:col-span-2 lg:py-[clamp(0.55rem,1.85svh,1.25rem)]"
        >
          {[
            { Icon: Truck, text: delivery.freeDeliveryEnabled ? `Free delivery above ${formatINR(delivery.freeAbove)}` : "Delivery all over India" },
            { Icon: Leaf, text: "100% natural, hygienically packed" },
            { Icon: Banknote, text: `Cash on Delivery (₹${delivery.codAdvance} advance)` },
            { Icon: CreditCard, text: "Online payment: UPI, cards, net banking" },
          ].map(({ Icon, text }) => (
            <li
              key={text}
              className="flex flex-col items-center gap-1.5 px-0.5 text-center md:flex-row md:justify-center md:gap-3 md:border-l md:border-line md:px-4 md:text-left md:first:border-l-0"
            >
              <Icon className="h-5 w-5 shrink-0 text-gold-dark" aria-hidden="true" />
              <span>{text}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="container-x grid gap-6 pb-12 lg:grid-cols-3">
        <section aria-labelledby="benefits" className="rounded-3xl border border-line bg-white p-7">
          <h2 id="benefits" className="text-2xl font-semibold text-forest">
            Benefits
          </h2>
          <ul className="mt-4 space-y-3">
            {product.benefits.map((b) => (
              <li key={b} className="flex gap-3 text-[0.95rem] leading-relaxed">
                <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rounded-full bg-gold" />
                {b}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="nutrition" className="rounded-3xl border border-line bg-white p-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 id="nutrition" className="text-2xl font-semibold text-forest">
              Nutritional information
            </h2>
            <SampleBadge>Sample values</SampleBadge>
          </div>
          {product.nutrition ? (
            <NutritionTable facts={product.nutrition} weight={weight} />
          ) : (
            <p className="mt-4 text-muted">Nutritional information will be added soon.</p>
          )}
        </section>

        <section aria-labelledby="storage" className="rounded-3xl border border-line bg-white p-7">
          <h2 id="storage" className="flex items-center gap-2 text-2xl font-semibold text-forest">
            <Thermometer className="h-6 w-6 text-gold-dark" aria-hidden="true" />
            Storage
          </h2>
          <p className="mt-4 leading-relaxed">{product.storage}</p>
        </section>
      </div>

      {related && related.length > 0 && (
        <section aria-labelledby="related" className="bg-white py-14">
          <div className="container-x">
            <h2 id="related" className="text-3xl font-semibold text-forest">
              You may also like
            </h2>
            <div className="mt-8">
              <ProductGrid products={related} />
            </div>
          </div>
        </section>
      )}
    </>
  );
}
