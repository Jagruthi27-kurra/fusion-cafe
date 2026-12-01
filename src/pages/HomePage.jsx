import { useMemo } from "react";
import { Link } from "react-router-dom";

import { MacroBar } from "../components/product/MacroBars.jsx";
import FlipCard from "../components/product/FlipCard.jsx";
import ProductCard from "../components/product/ProductCard.jsx";
import ProductGrid from "../components/product/ProductGrid.jsx";
import PlanCard from "../components/plans/PlanCard.jsx";
import Icon from "../components/ui/Icon.jsx";
import NewsletterForm from "../components/ui/NewsletterForm.jsx";
import ReviewCard from "../components/ui/ReviewCard.jsx";
import { HOME_PLANS } from "../data/plans.js";
import { useDocumentTitle } from "../hooks/useDocumentTitle.js";
import { useProducts } from "../hooks/useProducts.js";
import { sortProducts } from "../utils/filterSort.js";

const FEATURED_CATEGORIES = [
  {
    slug: "healthy-salads",
    name: "Healthy Salads",
    count: "32 Items",
    desc: "Crisp greens, superfoods & protein.",
    image: "/images/featurescategory/healthysalads.jpg",
  },
  {
    slug: "veg-rice-bowls",
    name: "Veg Rice Bowls",
    count: "28 Items",
    desc: "Wholesome grains & seasonal veggies.",
    image: "/images/featurescategory/vegricebowl.jpg",
  },
  {
    slug: "smoothies",
    name: "Smoothies",
    count: "18 Items",
    desc: "Cold-pressed fruit & greens blends.",
    image: "/images/featurescategory/smoothies.jpg",
  },
  {
    slug: "wraps",
    name: "Wraps",
    count: "21 Items",
    desc: "Whole-wheat wraps, guilt-free filling.",
    image: "/images/featurescategory/wraps.jpg",
  },
];

const REVIEWS = [
  {
    name: "Ananya R.",
    city: "Mumbai",
    quote: "FUSION completely changed how I eat lunch at work. Fresh, fast and genuinely healthy.",
  },
  {
    name: "Rohan K.",
    city: "Bengaluru",
    quote: "The nutrition tracking is so detailed. I finally understand my macros.",
  },
  {
    name: "Meera S.",
    city: "Hyderabad",
    quote: "The monthly subscription is a lifesaver — consistent, tasty, guilt-free.",
  },
];

const TIPS = [
  {
    icon: "droplet",
    badge: "ocean",
    title: "Hydrate First",
    text: "Start your day with a glass of warm water and lemon to kickstart digestion.",
  },
  {
    icon: "rainbow",
    badge: "green",
    title: "Eat The Rainbow",
    text: "A colorful plate usually means a wider range of vitamins and antioxidants.",
  },
  {
    icon: "footprints",
    badge: "citrus",
    title: "Move After Meals",
    text: "A short 10-minute walk after eating helps regulate blood sugar levels.",
  },
];

/** Today's specials: up to 3 `special` meals (the first auto-flips) plus one regular meal that flips on hover. */
function pickSpecials(products) {
  const specials = products.filter((p) => p.special).slice(0, 3);
  const filler = products.find((p) => !p.special);
  return specials
    .map((p, i) => ({ product: p, auto: i === 0 }))
    .concat(filler ? [{ product: filler, auto: false }] : []);
}

export default function HomePage() {
  useDocumentTitle("FUSION | A Healthy Lifestyle — Healthy Food Delivery & Nutrition Tracking", { raw: true });
  const { data: products, loading, error, retry } = useProducts();

  const specials = useMemo(() => (products ? pickSpecials(products) : null), [products]);
  const bestSellers = useMemo(() => (products ? sortProducts(products, "popular").slice(0, 4) : null), [products]);

  return (
    <>
      <section
        className="hero hero--banner hero--home"
        aria-labelledby="hero-heading"
        style={{ backgroundImage: "url('/images/bannerImg.png')" }}
      >
        <h1 id="hero-heading" className="visually-hidden">
          FUSION — A Healthy Lifestyle. Nutritious meals, balanced nutrition, better you.
        </h1>
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <div className="hero__textcard text-center anim-fade-up">
            <div className="hero__actions" style={{ justifyContent: "center", marginTop: 0 }}>
              <Link to="/products" className="btn btn--primary btn--lg">
                Shop Now <Icon name="arrow-right" className="icon--sm" />
              </Link>
              <Link to="/categories" className="btn btn--ghost btn--lg">
                Explore Menu
              </Link>
            </div>
            <div className="hero__stats" style={{ justifyContent: "center" }}>
              <div className="hero__stat">
                <strong>250+</strong>
                <span>Healthy Meals</span>
              </div>
              <div className="hero__stat">
                <strong>40k+</strong>
                <span>Happy Customers</span>
              </div>
              <div className="hero__stat">
                <strong>4.9★</strong>
                <span>Average Rating</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section--alt" aria-labelledby="categories-heading">
        <div className="container">
          <div className="section-heading reveal">
            <p className="eyebrow">Browse</p>
            <h2 id="categories-heading">Featured Categories</h2>
            <p>Curated healthy collections for every craving and every goal.</p>
          </div>
          <div className="grid grid--4 reveal-stagger">
            {FEATURED_CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                className="category-card"
                to={`/products?category=${cat.slug}`}
                style={{ backgroundImage: `url('${cat.image}')` }}
              >
                <span className="category-card__arrow">
                  <Icon name="arrow-right" className="icon--sm" />
                </span>
                <span className="category-card__count">{cat.count}</span>
                <h3 className="category-card__name">{cat.name}</h3>
                <p className="category-card__desc">{cat.desc}</p>
              </Link>
            ))}
          </div>
          <div className="text-center mt-lg">
            <Link to="/categories" className="btn btn--outline">
              View All Categories
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="special-heading">
        <div className="container">
          <div className="section-heading reveal">
            <p className="eyebrow">Chef&rsquo;s Pick</p>
            <h2 id="special-heading">Today&rsquo;s Special</h2>
            <p>Hand-picked meals that flip to reveal their full nutrition story.</p>
          </div>
          <ProductGrid
            items={specials}
            loading={loading}
            error={error}
            onRetry={retry}
            renderItem={({ product, auto }) => <FlipCard key={product.id} product={product} auto={auto} />}
            empty={{
              message: "No specials today — check back tomorrow.",
              ctaTo: "/products",
              ctaLabel: "Browse Meals",
            }}
          />
        </div>
      </section>

      <section className="section--alt" aria-labelledby="bestsellers-heading">
        <div className="container">
          <div className="flex flex--between mb-lg reveal" style={{ flexWrap: "wrap", gap: "var(--space-sm)" }}>
            <div className="section-heading" style={{ margin: 0, textAlign: "left" }}>
              <p className="eyebrow">Loved By Many</p>
              <h2 id="bestsellers-heading">Best Sellers</h2>
            </div>
            <Link to="/products" className="btn btn--outline btn--sm">
              View All Meals
            </Link>
          </div>
          <ProductGrid
            items={bestSellers}
            loading={loading}
            error={error}
            onRetry={retry}
            renderItem={(product) => <ProductCard key={product.id} product={product} />}
            empty={{ message: "No meals available right now." }}
          />
        </div>
      </section>

      <section
        aria-labelledby="nutrition-banner-heading"
        className="parallax-band"
        style={{ backgroundImage: "var(--gradient-hero)" }}
      >
        <div className="container">
          <div
            className="card card--gradient-border glass reveal"
            style={{
              padding: "var(--space-lg)",
              display: "grid",
              gap: "var(--space-lg)",
              gridTemplateColumns: "1fr",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div className="pattern-overlay" aria-hidden="true"></div>
            <div style={{ position: "relative", zIndex: 1 }} className="hero__grid">
              <div>
                <p className="eyebrow">Know What You Eat</p>
                <h2 id="nutrition-banner-heading">Track Every Macro, Effortlessly</h2>
                <p>
                  Every FUSION meal comes with a full nutrition breakdown &mdash; protein, carbs, fat, fiber and
                  calories &mdash; so your goals stay on track.
                </p>
                <Link to="/nutrition" className="btn btn--primary mt-md">
                  Explore Nutrition Data
                </Link>
              </div>
              <div className="nutrition-card">
                <div className="nutrition-card__macros">
                  <MacroBar label="Protein" value="65%" pct={65} cls="macro__bar--protein" />
                  <MacroBar label="Carbs" value="48%" pct={48} cls="macro__bar--carbs" />
                  <MacroBar label="Fat" value="30%" pct={30} cls="macro__bar--fat" />
                  <MacroBar label="Fiber" value="72%" pct={72} cls="macro__bar--fiber" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section--alt" aria-labelledby="plans-heading">
        <div className="container">
          <div className="section-heading reveal">
            <p className="eyebrow">Save More</p>
            <h2 id="plans-heading">Subscription Plans</h2>
            <p>Consistent healthy eating, delivered on autopilot.</p>
          </div>
          <div className="grid grid--3 reveal-stagger">
            {HOME_PLANS.map((plan) => (
              <PlanCard key={plan.id} plan={plan} compact to="/subscription" />
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="reviews-heading">
        <div className="container">
          <div className="section-heading reveal">
            <p className="eyebrow">Testimonials</p>
            <h2 id="reviews-heading">Customer Reviews</h2>
          </div>
          <div className="grid grid--3 reveal-stagger">
            {REVIEWS.map((review) => (
              <ReviewCard key={review.name} {...review} stars="icons" />
            ))}
          </div>
        </div>
      </section>

      <section className="section--alt" aria-labelledby="tips-heading">
        <div className="container">
          <div className="section-heading reveal">
            <p className="eyebrow">Wellness</p>
            <h2 id="tips-heading">Healthy Tips</h2>
          </div>
          <div className="grid grid--3 reveal-stagger">
            {TIPS.map((tip) => (
              <article key={tip.title} className="card hover-lift" style={{ padding: "var(--space-md)" }}>
                <div className={`icon-badge icon-badge--${tip.badge}`}>
                  <Icon name={tip.icon} />
                </div>
                <h3 className="mt-sm">{tip.title}</h3>
                <p>{tip.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="newsletter-heading">
        <div className="container">
          <div className="newsletter bg-gradient-animated reveal--zoom reveal">
            <div className="organic-shape organic-shape--blob-1" aria-hidden="true"></div>
            <h2 id="newsletter-heading">Get Healthy Recipes In Your Inbox</h2>
            <p>Join 40,000+ subscribers receiving weekly nutrition tips &amp; exclusive offers.</p>
            <NewsletterForm />
          </div>
        </div>
      </section>
    </>
  );
}
