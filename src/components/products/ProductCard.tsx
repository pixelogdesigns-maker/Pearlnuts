import { ShoppingBag } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/common/Button";
import { useAddToCart } from "@/hooks/useAddToCart";
import type { Product, WeightKey } from "@/types";
import { cn, discountPercent } from "@/utils/format";
import { categoryLabel, productTitle, variantFor } from "@/utils/product";
import Price from "./Price";
import RatingLine from "./RatingLine";
import ProductImage, { tileTint } from "./ProductImage";
import WeightSelector from "./WeightSelector";
import WishlistButton from "./WishlistButton";

export default function ProductCard({ product, initialWeight = "50g" }: { product: Product; initialWeight?: WeightKey }) {
  const [weight, setWeight] = useState<WeightKey>(initialWeight);
  const { addProduct } = useAddToCart();
  const title = productTitle(product);
  const variant = variantFor(product, weight);
  const off = discountPercent(variant.price, variant.compareAtPrice);
  const href = `/product/${product.slug}`;

  return (
    <article className="group flex h-full flex-col rounded-3xl bg-white p-2.5 shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-lift sm:p-3">
      <div className={cn("relative aspect-[5/4] overflow-hidden rounded-[1.25rem]", tileTint[product.category])}>
        <Link to={href} aria-label={`View ${title}`} className="absolute inset-0 flex items-center justify-center p-3 sm:p-4">
          <ProductImage product={product} className="transition duration-500 group-hover:scale-105" />
        </Link>
        {off > 0 ? (
          <span className="absolute left-2.5 top-2.5 rounded-full bg-berry px-2.5 py-1 text-[0.68rem] font-bold text-white">{off}% OFF</span>
        ) : product.bestSeller ? (
          <span className="absolute left-2.5 top-2.5 rounded-full bg-forest px-2.5 py-1 text-[0.62rem] font-bold uppercase tracking-wider text-gold-light">Best seller</span>
        ) : null}
        <WishlistButton slug={product.slug} name={title} className="absolute right-2.5 top-2.5" />
      </div>

      <div className="flex flex-1 flex-col px-1.5 pb-1 pt-4 sm:px-2">
        <p className="text-[0.68rem] font-bold uppercase tracking-[0.14em] text-gold-dark">{categoryLabel[product.category]}</p>
        <h3 className="mt-1 text-[1.08rem] font-semibold leading-snug text-forest sm:text-[1.15rem]">
          <Link to={href} className="hover:underline">
            {title}
          </Link>
        </h3>
        <RatingLine product={product} className="mt-1.5" />
        <div className="mt-2">
          <Price variant={variant} />
        </div>
        <div className="mt-3">
          <WeightSelector variants={product.variants} value={weight} onChange={setWeight} label={title} compact />
        </div>
        <div className="mt-auto pt-4">
          <Button variant="secondary" className="w-full whitespace-nowrap !px-3 sm:!px-6" onClick={() => addProduct(product, weight)} disabled={!variant.inStock} aria-label={`Add ${title} ${weight} to cart`}>
            <ShoppingBag className="hidden h-4 w-4 text-gold-light sm:block" aria-hidden="true" />
            Add to Cart
          </Button>
        </div>
      </div>
    </article>
  );
}
