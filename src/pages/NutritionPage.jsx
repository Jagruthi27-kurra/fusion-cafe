import { useMemo, useState } from "react";

import { BannerHero } from "../components/layout/PageHero.jsx";
import FilterToolbar from "../components/product/FilterToolbar.jsx";
import NutritionCard from "../components/product/NutritionCard.jsx";
import ProductGrid from "../components/product/ProductGrid.jsx";
import { useDebouncedValue } from "../hooks/useDebouncedValue.js";
import { useDocumentTitle } from "../hooks/useDocumentTitle.js";
import { useProducts } from "../hooks/useProducts.js";
import { filterProducts } from "../utils/filterSort.js";

const CHIPS = [
  { value: "all", label: "All" },
  { value: "healthy-salads", label: "Salads" },
  { value: "veg-rice-bowls", label: "Bowls" },
  { value: "smoothies", label: "Smoothies" },
];

/* "Sort By" (default) orders by popularity, as on the old page. */
const SORT_OPTIONS = [
  { value: "default", label: "Sort By" },
  { value: "protein", label: "Protein (High to Low)" },
  { value: "calories", label: "Calories (Low to High)" },
  { value: "price-low", label: "Price" },
];

export default function NutritionPage() {
  useDocumentTitle("Nutrition");
  const { data: products, loading, error, retry } = useProducts();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("default");
  const debouncedQuery = useDebouncedValue(query, 250);

  const results = useMemo(
    () => (products ? filterProducts(products, { category, query: debouncedQuery, sort }) : null),
    [products, category, debouncedQuery, sort],
  );

  return (
    <>
      <BannerHero
        image="/images/nutritionbanner.png"
        breadcrumb={[{ label: "Home", to: "/" }, { label: "Nutrition" }]}
        eyebrow="Know Your Macros"
        title="Nutrition Explorer"
        intro="Search, filter and sort every meal by protein, calories, or price to match your exact goals."
      />

      <section aria-label="Nutrition filters and listing">
        <div className="container">
          <FilterToolbar
            idPrefix="nutrition"
            searchLabel="Search by food name"
            placeholder="Search foods…"
            query={query}
            onQueryChange={setQuery}
            chips={CHIPS}
            category={category}
            onCategoryChange={setCategory}
            sortLabel="Sort by"
            sortOptions={SORT_OPTIONS}
            sort={sort}
            onSortChange={setSort}
          />

          <ProductGrid
            items={results}
            loading={loading}
            error={error}
            onRetry={retry}
            skeletonCount={8}
            renderItem={(product) => <NutritionCard key={product.id} product={product} />}
            empty={{
              message: "No meals match your search or filters.",
              children: (
                <button
                  type="button"
                  className="btn btn--primary mt-sm"
                  onClick={() => {
                    setQuery("");
                    setCategory("all");
                    setSort("default");
                  }}
                >
                  Reset
                </button>
              ),
            }}
          />
        </div>
      </section>
    </>
  );
}
