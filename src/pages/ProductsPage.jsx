import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";

import { BannerHero } from "../components/layout/PageHero.jsx";
import FilterToolbar from "../components/product/FilterToolbar.jsx";
import ProductCard from "../components/product/ProductCard.jsx";
import ProductGrid from "../components/product/ProductGrid.jsx";
import { useDocumentTitle } from "../hooks/useDocumentTitle.js";
import { useProducts } from "../hooks/useProducts.js";
import { filterProducts } from "../utils/filterSort.js";

const CHIPS = [
  { value: "all", label: "All" },
  { value: "healthy-salads", label: "Salads" },
  { value: "veg-rice-bowls", label: "Veg Bowls" },
  { value: "non-veg-rice-bowls", label: "Non-Veg Bowls" },
  { value: "sandwiches", label: "Sandwiches" },
  { value: "wraps", label: "Wraps" },
  { value: "pancakes", label: "Pancakes" },
  { value: "smoothies", label: "Smoothies" },
  { value: "healthy-cakes", label: "Cakes" },
];

const SORT_OPTIONS = [
  { value: "popular", label: "Sort: Popular" },
  { value: "price-low", label: "Price: Low to High" },
  { value: "price-high", label: "Price: High to Low" },
  { value: "rating", label: "Rating" },
  { value: "protein", label: "Protein (High to Low)" },
  { value: "calories", label: "Calories (Low to High)" },
];

const SEARCH_DEBOUNCE_MS = 250;

/* Search, category and sort live in the URL (/products?category=smoothies&q=mango&sort=protein),
   so results are shareable and back/forward works. Defaults are left out of the URL. */
export default function ProductsPage() {
  useDocumentTitle("Meals");
  const { data: products, loading, error, retry } = useProducts();
  const [searchParams, setSearchParams] = useSearchParams();

  const category = searchParams.get("category") || "all";
  const sort = searchParams.get("sort") || "popular";
  const urlQuery = searchParams.get("q") ?? "";

  // The input updates instantly; the URL (and results) follow after a short pause.
  const [draft, setDraft] = useState(urlQuery);
  const [syncedQuery, setSyncedQuery] = useState(urlQuery);
  const debounceTimer = useRef(null);

  // URL changed from outside (back/forward, header search) → reflect it in the input.
  if (urlQuery !== syncedQuery) {
    setSyncedQuery(urlQuery);
    setDraft(urlQuery);
  }

  useEffect(() => () => clearTimeout(debounceTimer.current), []);

  function updateParam(key, value, defaultValue, { replace = false } = {}) {
    setSearchParams(
      (current) => {
        const next = new URLSearchParams(current);
        if (!value || value === defaultValue) next.delete(key);
        else next.set(key, value);
        return next;
      },
      { replace },
    );
  }

  function handleQueryChange(value) {
    setDraft(value);
    clearTimeout(debounceTimer.current);
    debounceTimer.current = setTimeout(() => {
      const trimmed = value.trim();
      setSyncedQuery(trimmed); // our own update: don't overwrite what the user is still typing
      updateParam("q", trimmed, "", { replace: true });
    }, SEARCH_DEBOUNCE_MS);
  }

  const results = useMemo(
    () => (products ? filterProducts(products, { category, query: urlQuery, sort }) : null),
    [products, category, urlQuery, sort],
  );

  return (
    <>
      <BannerHero
        image="/images/productsbanner.png"
        breadcrumb={[{ label: "Home", to: "/" }, { label: "Meals" }]}
        eyebrow="Full Menu"
        title="All Healthy Meals"
        intro="Every dish is prepared fresh, tagged with real macros, and ready in under 35 minutes."
      />

      <section aria-label="Product filters and listing">
        <div className="container">
          <FilterToolbar
            idPrefix="product"
            searchLabel="Search products"
            placeholder="Search healthy meals…"
            query={draft}
            onQueryChange={handleQueryChange}
            chips={CHIPS}
            category={category}
            onCategoryChange={(value) => updateParam("category", value, "all")}
            sortLabel="Sort products"
            sortOptions={SORT_OPTIONS}
            sort={sort}
            onSortChange={(value) => updateParam("sort", value, "popular")}
          />

          <ProductGrid
            id="product-grid"
            items={results}
            loading={loading}
            error={error}
            onRetry={retry}
            skeletonCount={8}
            renderItem={(product) => <ProductCard key={product.id} product={product} />}
            empty={{ message: "No meals match your search or filters.", ctaTo: "/products", ctaLabel: "Reset" }}
          />
        </div>
      </section>
    </>
  );
}
