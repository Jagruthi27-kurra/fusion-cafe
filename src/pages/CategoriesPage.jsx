import CategoryCard from "../components/category/CategoryCard.jsx";
import { Breadcrumb } from "../components/layout/PageHero.jsx";
import ErrorState from "../components/ui/ErrorState.jsx";
import { useCategories } from "../hooks/useCategories.js";
import { useDocumentTitle } from "../hooks/useDocumentTitle.js";
import { useProducts } from "../hooks/useProducts.js";

function countLabel(category, products) {
  if (category.isPlan) return category.slug === "weekly-plans" ? "7 Meals" : "30 Meals";
  return `${products.filter((p) => p.categorySlug === category.slug).length} Items`;
}

export default function CategoriesPage() {
  useDocumentTitle("Categories");
  const products = useProducts();
  const categories = useCategories();

  const error = products.error || categories.error;
  const ready = products.data && categories.data;

  function retry() {
    if (products.error) products.retry();
    if (categories.error) categories.retry();
  }

  return (
    <>
      <section className="hero section--tight" aria-labelledby="page-heading">
        <div className="organic-shape organic-shape--blob-1" aria-hidden="true"></div>
        <div className="container text-center anim-fade-up" style={{ position: "relative", zIndex: 1 }}>
          <Breadcrumb
            items={[{ label: "Home", to: "/" }, { label: "Categories" }]}
            style={{ justifyContent: "center" }}
          />
          <p className="eyebrow">Explore</p>
          <h1 id="page-heading">All Healthy Categories</h1>
          <p style={{ maxWidth: "60ch", marginInline: "auto" }}>
            Every FUSION category is built around real nutrition goals — pick a lane and let us handle the rest.
          </p>
        </div>
      </section>

      <section aria-label="Category listing">
        <div className="container">
          <div className="grid grid--4 reveal-stagger" aria-live="polite" aria-busy={!ready && !error}>
            {error && <ErrorState error={error} onRetry={retry} />}
            {!error && !ready && (
              <p className="text-center" style={{ gridColumn: "1 / -1" }} role="status">
                Loading categories…
              </p>
            )}
            {!error &&
              ready &&
              categories.data.map((category) => (
                <CategoryCard
                  key={category.slug}
                  category={category}
                  countLabel={countLabel(category, products.data)}
                />
              ))}
          </div>
        </div>
      </section>
    </>
  );
}
