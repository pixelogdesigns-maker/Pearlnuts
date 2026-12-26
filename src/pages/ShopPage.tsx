import { AlertCircle, PackageSearch, Search, SlidersHorizontal } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import type { FormEvent } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { Button } from "@/components/common/Button";
import PageHeader from "@/components/common/PageHeader";
import SampleBadge from "@/components/common/SampleBadge";
import { ProductGridSkeleton } from "@/components/common/Skeleton";
import StateMessage from "@/components/common/StateMessage";
import FilterDrawer from "@/components/products/FilterDrawer";
import FilterPanel from "@/components/products/FilterPanel";
import ProductGrid from "@/components/products/ProductGrid";
import { useAsync } from "@/hooks/useAsync";
import { usePageTitle } from "@/hooks/usePageTitle";
import { getProducts } from "@/services/productService";
import { WEIGHTS } from "@/types";
import type { CategorySlug, SortKey, WeightKey } from "@/types";
import { categoryLabel, variantFor } from "@/utils/product";
import NotFoundPage from "./NotFoundPage";

const PAGE_SIZE = 12;
const CATEGORY_SLUGS: CategorySlug[] = ["nuts", "dry-fruits", "seeds"];
const SORTS: { value: SortKey; label: string }[] = [
  { value: "popular", label: "Popularity" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "name", label: "Name: A to Z" },
];

const toNumber = (v: string | null) => {
  if (v === null || v.trim() === "") return undefined;
  const n = Number(v);
  return Number.isFinite(n) && n >= 0 ? n : undefined;
};

/** Shop page: filters live in the address bar, so a filtered view can be shared and the back button works. */
export default function ShopPage() {
  const { category: categoryParam } = useParams();
  const [params, setParams] = useSearchParams();
  const navigate = useNavigate();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [visible, setVisible] = useState(PAGE_SIZE);

  const category = CATEGORY_SLUGS.find((c) => c === categoryParam);
  const invalidCategory = categoryParam !== undefined && !category;

  const q = params.get("q") ?? "";
  const sort = (SORTS.find((s) => s.value === params.get("sort"))?.value ?? "popular") as SortKey;
  const weight = (WEIGHTS.find((w) => w === params.get("weight")) ?? "50g") as WeightKey;
  const minPrice = toNumber(params.get("minPrice"));
  const maxPrice = toNumber(params.get("maxPrice"));

  const [searchText, setSearchText] = useState(q);
  useEffect(() => setSearchText(q), [q]);

  const title = category ? categoryLabel[category] : q ? `Results for “${q}”` : "All products";
  usePageTitle(invalidCategory ? undefined : title);

  const { data: products, loading, error, retry } = useAsync(
    () => getProducts({ category, search: q, sort, weight, minPrice, maxPrice }),
    [category, q, sort, weight, minPrice, maxPrice],
  );

  // The slider's range: the cheapest and dearest price of the whole shop at this pack size (so it stays put when the category changes).
  const { data: everyProduct } = useAsync(() => getProducts({ weight }), [weight]);
  const priceBounds = useMemo(() => {
    if (!everyProduct?.length) return undefined;
    const prices = everyProduct.map((p) => variantFor(p, weight).price);
    const lo = Math.min(...prices);
    const hi = Math.max(...prices);
    const step = hi - lo <= 300 ? 5 : hi - lo <= 1500 ? 10 : 50;
    return { min: Math.floor(lo / step) * step, max: Math.ceil(hi / step) * step, step };
  }, [everyProduct, weight]);

  // Start from the first page again whenever the filters change.
  useEffect(() => setVisible(PAGE_SIZE), [category, q, sort, weight, minPrice, maxPrice]);

  const update = useCallback(
    (changes: Record<string, string | undefined>) => {
      const next = new URLSearchParams(params);
      for (const [k, v] of Object.entries(changes)) {
        if (v === undefined || v === "") next.delete(k);
        else next.set(k, v);
      }
      setParams(next, { replace: true });
    },
    [params, setParams],
  );

  const clearAll = () => navigate({ pathname: "/shop" }, { replace: true });

  const filterValues = useMemo(() => ({ category, weight, minPrice, maxPrice }), [category, weight, minPrice, maxPrice]);
  const searchString = params.toString() ? `?${params.toString()}` : "";
  const activeFilters = [q && "search", minPrice !== undefined && "min", maxPrice !== undefined && "max", weight !== "50g" && "weight"].filter(Boolean).length;

  if (invalidCategory) return <NotFoundPage />;

  const panel = (
    <FilterPanel
      values={filterValues}
      searchString={searchString}
      // Prices differ a lot between pack sizes, so a new pack size starts with the full price range again.
      onWeight={(w) => update({ weight: w === "50g" ? undefined : w, minPrice: undefined, maxPrice: undefined })}
      priceBounds={priceBounds}
      onPrice={(lo, hi) => update({ minPrice: lo?.toString(), maxPrice: hi?.toString() })}
      onClear={clearAll}
    />
  );

  const shown = products?.slice(0, visible) ?? [];
  const submitSearch = (e: FormEvent) => {
    e.preventDefault();
    update({ q: searchText.trim() || undefined });
  };

  return (
    <>
      <PageHeader
        title={title}
        intro={category ? undefined : "Premium nuts, dry fruits and seeds in packs from 50g to 1kg."}
        crumbs={[{ label: "Home", to: "/" }, { label: "Shop", to: category || q ? "/shop" : undefined }, ...(category ? [{ label: categoryLabel[category] }] : [])]}
      />

      <div className="container-x grid gap-8 py-8 lg:grid-cols-[17rem_1fr] lg:gap-10 lg:py-12">
        <aside aria-label="Filters" className="hidden lg:block">
          <div className="sticky top-28 rounded-3xl border border-line bg-white p-6 shadow-card">{panel}</div>
        </aside>

        <div className="min-w-0">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <form role="search" onSubmit={submitSearch} className="relative flex-1">
              <label htmlFor="shop-search" className="sr-only">
                Search products
              </label>
              <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" aria-hidden="true" />
              <input
                id="shop-search"
                type="search"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder="Search products"
                className="h-12 w-full rounded-full border border-line bg-white pl-12 pr-4 outline-none focus:border-forest"
              />
            </form>
            <div className="flex gap-3">
              <button type="button" onClick={() => setDrawerOpen(true)} className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full border border-line bg-white px-5 font-semibold lg:hidden">
                <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
                Filters{activeFilters > 0 && <span className="rounded-full bg-gold px-2 text-xs text-forest-dark">{activeFilters}</span>}
              </button>
              <label className="flex flex-1 items-center gap-2 sm:flex-none">
                <span className="sr-only sm:not-sr-only sm:text-sm sm:text-muted">Sort by</span>
                <select value={sort} onChange={(e) => update({ sort: e.target.value === "popular" ? undefined : e.target.value })} className="h-12 w-full rounded-full border border-line bg-white px-4 font-medium outline-none focus:border-forest sm:w-auto">
                  {SORTS.map((s) => (
                    <option key={s.value} value={s.value}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-muted" aria-live="polite">
            {!loading && products && (
              <p>
                Showing <strong className="text-ink">{shown.length}</strong> of <strong className="text-ink">{products.length}</strong> products · prices for {weight}
              </p>
            )}
            <SampleBadge>Sample data until the store is connected</SampleBadge>
          </div>

          <div className="mt-6">
            {error ? (
              <StateMessage icon={AlertCircle} tone="error" title="We couldn't load the products" actions={<Button onClick={retry}>Try again</Button>}>
                Please check your connection and try again.
              </StateMessage>
            ) : loading || !products ? (
              <ProductGridSkeleton count={8} />
            ) : products.length === 0 ? (
              <StateMessage icon={PackageSearch} title="No products match your filters" actions={<Button onClick={clearAll}>Clear filters</Button>}>
                Try a different search or remove a filter.
              </StateMessage>
            ) : (
              <>
                <ProductGrid products={shown} weight={weight} columns={3} />
                {visible < products.length && (
                  <div className="mt-10 text-center">
                    <Button variant="outline" size="lg" onClick={() => setVisible((v) => v + PAGE_SIZE)}>
                      Load more products
                    </Button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      <FilterDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} resultCount={products?.length}>
        {panel}
      </FilterDrawer>
    </>
  );
}
