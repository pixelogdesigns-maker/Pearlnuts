import { AlertCircle } from "lucide-react";
import { Button, ButtonLink } from "@/components/common/Button";
import SampleBadge from "@/components/common/SampleBadge";
import SectionHeading from "@/components/common/SectionHeading";
import { ProductGridSkeleton } from "@/components/common/Skeleton";
import StateMessage from "@/components/common/StateMessage";
import ProductGrid from "@/components/products/ProductGrid";
import { useAsync } from "@/hooks/useAsync";
import { getBestSellers } from "@/services/productService";

/** Section C: Best Sellers, eight products. */
export default function BestSellers() {
  const { data: products, loading, error, retry } = useAsync(() => getBestSellers(8), []);

  return (
    <section aria-labelledby="best-sellers-title" className="py-16 sm:py-20">
      <div className="container-x">
        <div id="best-sellers-title">
          <SectionHeading label="Best Sellers" title="Loved by our customers" intro="Pick your pack size, from 50g to 1kg." extra={<SampleBadge>Sample data until the store is connected</SampleBadge>} />
        </div>
        <div className="mt-10">
          {error ? (
            <StateMessage icon={AlertCircle} tone="error" title="We couldn't load the best sellers" actions={<Button onClick={retry}>Try again</Button>}>
              Please check your connection and try again.
            </StateMessage>
          ) : loading || !products ? (
            <ProductGridSkeleton count={8} />
          ) : (
            <ProductGrid products={products} />
          )}
        </div>
        <div className="mt-10 text-center">
          <ButtonLink to="/shop" variant="outline" size="lg">
            View all products
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
