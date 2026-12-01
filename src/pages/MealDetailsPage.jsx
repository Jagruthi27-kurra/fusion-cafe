import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { Breadcrumb } from "../components/layout/PageHero.jsx";
import MacroBars from "../components/product/MacroBars.jsx";
import ProductCard from "../components/product/ProductCard.jsx";
import ProductGrid from "../components/product/ProductGrid.jsx";
import { Rating } from "../components/product/productParts.jsx";
import EmptyState from "../components/ui/EmptyState.jsx";
import ErrorState from "../components/ui/ErrorState.jsx";
import Icon from "../components/ui/Icon.jsx";
import QuantityStepper from "../components/ui/QuantityStepper.jsx";
import { useCart } from "../hooks/useCart.js";
import { useDocumentTitle } from "../hooks/useDocumentTitle.js";
import { useProduct } from "../hooks/useProduct.js";
import { useRelatedProducts } from "../hooks/useRelatedProducts.js";
import { useToast } from "../hooks/useToast.js";

const CUSTOMIZATIONS = [
  { id: "regular", label: "Regular" },
  { id: "extra-protein", label: "Extra Protein (+₹40)" },
  { id: "no-onion", label: "No Onion" },
  { id: "extra-sauce", label: "Extra Sauce" },
];

const TABS = [
  { id: "ingredients", label: "Ingredients", body: (p) => p.ingredients },
  { id: "preparation", label: "Preparation", body: (p) => p.preparation },
  { id: "benefits", label: "Health Benefits", body: (p) => p.benefits },
  {
    id: "serving",
    label: "Serving & Allergens",
    body: (p) => (
      <>
        <strong>Serving Size:</strong> {p.servingSize} &nbsp; <strong>Allergens:</strong> {p.allergens}
      </>
    ),
  },
  {
    id: "delivery",
    label: "Delivery Info",
    body: (p) =>
      `Delivered in insulated, eco-friendly packaging. Estimated delivery: ${p.deliveryTime} from order confirmation.`,
  },
];

/* Thumbnails come before .gallery__frame in the DOM so the CSS sibling
   selector (~) can swap the main photo on thumbnail hover/focus. A click
   "pins" a photo, which gives touch devices the same interaction. */
function Gallery({ product }) {
  const [pinned, setPinned] = useState(null);
  const hasPhoto = Boolean(product.image1);

  return (
    <div
      className={`gallery anim-fade-up ${hasPhoto ? "" : "gallery--icon-only"}`.trim()}
      style={
        hasPhoto
          ? {
              "--product-img-1": `url('${product.image1}')`,
              "--product-img-2": `url('${product.image2 || product.image1}')`,
            }
          : undefined
      }
    >
      {hasPhoto &&
        [1, 2].map((n) => (
          <button
            key={n}
            type="button"
            className={`gallery__thumb ${pinned === n ? "is-active" : ""}`.trim()}
            id={`gallery-thumb-${n}`}
            aria-label={n === 1 ? "View front photo" : "View back photo"}
            aria-pressed={pinned === n}
            onClick={() => setPinned(n)}
          />
        ))}
      <div
        className={`gallery__frame icon-banner icon-banner--${product.gradient}`}
        role={hasPhoto ? "img" : undefined}
        aria-label={hasPhoto ? product.name : undefined}
      >
        {!hasPhoto && <Icon name={product.icon} className="gallery-icon-use" />}
      </div>
    </div>
  );
}

function InfoTabs({ product }) {
  const [active, setActive] = useState(TABS[0].id);

  return (
    <div className="mt-lg">
      {/* Radio inputs drive the existing CSS (#tab-N:checked ~ …); arrow keys switch tabs. */}
      {TABS.map((tab, i) => (
        <input
          key={tab.id}
          type="radio"
          name="info-tab"
          id={`tab-${i + 1}`}
          className="tabs__input"
          checked={active === tab.id}
          onChange={() => setActive(tab.id)}
        />
      ))}
      <div className="info-tabs" role="group" aria-label="Product information">
        {TABS.map((tab, i) => (
          <label key={tab.id} htmlFor={`tab-${i + 1}`}>
            {tab.label}
          </label>
        ))}
      </div>
      <div className="tabs__panels">
        {TABS.map((tab, i) => (
          <div key={tab.id} className="tabs__panel" data-tab={i + 1} aria-live="polite">
            {tab.body(product)}
          </div>
        ))}
      </div>
    </div>
  );
}

function MealDetails({ product }) {
  const navigate = useNavigate();
  const showToast = useToast();
  const { add, isWishlisted, toggleWishlist } = useCart();
  const [qty, setQty] = useState(1);
  const [option, setOption] = useState("regular");
  const related = useRelatedProducts(product.id, 4);
  const wished = isWishlisted(product.id);

  useDocumentTitle(product.name);

  return (
    <section className="section--tight">
      <div className="container">
        <Breadcrumb
          items={[{ label: "Home", to: "/" }, { label: "Meals", to: "/products" }, { label: product.name }]}
        />

        <div className="singlepage-layout">
          <Gallery product={product} />

          <div className="anim-fade-up delay-1">
            <span className="product-card__category">{product.category}</span>
            <h1 style={{ marginTop: 6 }}>{product.name}</h1>
            <div className="flex flex--gap-md mt-sm" style={{ flexWrap: "wrap" }}>
              <Rating rating={product.rating} count={product.ratingCount} suffix=" reviews" />
              <span className="badge badge--healthy">Healthy Choice</span>
            </div>
            <p className="mt-sm">{product.description}</p>

            <div className="flex flex--between mt-md" style={{ gap: "var(--space-md)", flexWrap: "wrap" }}>
              <span className="product-card__price" style={{ fontSize: "var(--fs-2xl)" }}>
                ₹{product.price}
              </span>
              <span className="tag">
                <Icon name="truck" className="icon--xs" /> Delivery in {product.deliveryTime}
              </span>
            </div>

            <div className="nutrition-card mt-md">
              <h3 style={{ fontSize: "var(--fs-md)" }}>Nutrition Summary</h3>
              <MacroBars product={product} fields={["protein", "carbs", "fat", "calories"]} />
            </div>

            <div className="mt-md">
              <h3 style={{ fontSize: "var(--fs-md)" }}>Customization Options</h3>
              <div className="filter-group mt-sm" role="group" aria-label="Customization options">
                {CUSTOMIZATIONS.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    className="filter-chip"
                    aria-pressed={option === c.id}
                    onClick={() => setOption(c.id)}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="quantity-selector mt-md">
              <QuantityStepper
                value={qty}
                onDecrement={() => setQty((n) => Math.max(1, n - 1))}
                onIncrement={() => setQty((n) => n + 1)}
              />
              <button
                type="button"
                className="btn btn--primary btn--lg"
                onClick={() => {
                  add(product.id, qty);
                  showToast("Added to cart");
                }}
              >
                Add To Cart
              </button>
            </div>
            <div className="flex flex--gap-md mt-sm" style={{ flexWrap: "wrap" }}>
              <button
                type="button"
                className="btn btn--accent"
                onClick={() => {
                  add(product.id, qty);
                  navigate("/cart");
                }}
              >
                Buy Now
              </button>
              <button
                type="button"
                className={`btn btn--outline product-card__fav ${wished ? "is-active" : ""}`.trim()}
                aria-pressed={wished}
                onClick={() => showToast(toggleWishlist(product.id) ? "Added to wishlist" : "Removed from wishlist")}
              >
                <Icon name="heart" className={`icon--sm ${wished ? "icon--filled" : ""}`} /> Wishlist
              </button>
            </div>
          </div>
        </div>

        <InfoTabs product={product} />

        <div className="section-heading mt-lg reveal">
          <p className="eyebrow">You Might Also Like</p>
          <h2>Related Healthy Meals</h2>
        </div>
        <ProductGrid
          items={related.data}
          loading={related.loading}
          error={related.error}
          onRetry={related.retry}
          renderItem={(p) => <ProductCard key={p.id} product={p} />}
          empty={{ message: "No related meals right now.", ctaTo: "/products", ctaLabel: "Browse Meals" }}
        />
      </div>
    </section>
  );
}

export default function MealDetailsPage() {
  const { id } = useParams();
  const { data: product, loading, error, retry } = useProduct(id);
  useDocumentTitle(error?.status === 404 ? "Meal Not Found" : "Meal Details");

  if (error?.status === 404) {
    return (
      <section className="container">
        <h1 className="visually-hidden">Meal not found</h1>
        <EmptyState
          icon="search"
          message="We couldn't find that meal. It may have been removed from the menu."
          ctaTo="/products"
          ctaLabel="Browse Meals"
        />
      </section>
    );
  }
  if (error) {
    return (
      <section className="container">
        <h1 className="visually-hidden">Meal details</h1>
        <ErrorState error={error} onRetry={retry} />
      </section>
    );
  }
  if (loading || !product) {
    return (
      <section className="container" role="status">
        <p className="text-center">Loading meal…</p>
      </section>
    );
  }

  // key: a new meal starts with fresh quantity / option / tab / gallery state.
  return <MealDetails key={product.id} product={product} />;
}
