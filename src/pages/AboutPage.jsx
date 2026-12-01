import { useState } from "react";
import { Link } from "react-router-dom";

import { BannerHero } from "../components/layout/PageHero.jsx";
import Icon from "../components/ui/Icon.jsx";
import ReviewCard from "../components/ui/ReviewCard.jsx";
import StatCounter from "../components/ui/StatCounter.jsx";
import { useDocumentTitle } from "../hooks/useDocumentTitle.js";
import { useToast } from "../hooks/useToast.js";

const VALUES = [
  {
    icon: "check",
    badge: "green",
    title: "Our Mission",
    text: "To make truly healthy eating accessible, convenient and delicious for every household.",
  },
  {
    icon: "eye",
    badge: "ocean",
    title: "Our Vision",
    text: "A future where nutrition tracking and clean eating are effortless parts of everyday life.",
  },
  {
    icon: "leaf",
    badge: "primary",
    title: "Healthy Lifestyle Philosophy",
    text: "Food is fuel and joy — we design meals that support both your body and your happiness.",
  },
];

const PROMISES = [
  {
    icon: "wheat",
    badge: "warm",
    title: "Whole Wheat Promise",
    text: "Every grain-based meal uses 100% whole wheat or ancient grains — never refined flour.",
  },
  {
    icon: "droplet",
    badge: "berry",
    title: "Sugar Free Promise",
    text: "No added refined sugar in any FUSION meal — naturally sweetened, always.",
  },
  {
    icon: "user",
    badge: "mint",
    title: "Nutritionist Support",
    text: "Every subscriber gets access to certified nutritionists for personalized guidance.",
  },
];

const STATS = [
  { target: 40, suffix: "k+", label: "Happy Customers" },
  { target: 250, suffix: "+", label: "Healthy Meals" },
  { target: 18, label: "Cities Served" },
  { target: 4.9, decimals: 1, suffix: "★", label: "Average Rating" },
];

const TIMELINE = [
  {
    year: "2019",
    title: "The First Kitchen",
    text: "FUSION launches from a single home kitchen in Bengaluru with 12 meals on the menu.",
  },
  {
    year: "2021",
    title: "Nutrition Tracking Launches",
    text: "We introduce full macro breakdowns on every meal, a first for the category.",
  },
  {
    year: "2023",
    title: "Subscription Plans",
    text: "Weekly, monthly and Diamond plans launch with dedicated nutritionist support.",
  },
  {
    year: "2026",
    title: "18 Cities & Counting",
    text: "FUSION now serves 40,000+ customers across 18 cities nationwide.",
  },
];

const REVIEWS = [
  { name: "Kavya N.", city: "Chennai", quote: "I've lost 6kg in 3 months without ever feeling like I was on a diet." },
  { name: "Aditya M.", city: "Pune", quote: "The nutritionist consultation alone is worth the subscription." },
  {
    name: "Sneha P.",
    city: "Delhi",
    quote: "Finally a food brand that treats sugar-free as a standard, not a gimmick.",
  },
];

const TEAM = [
  { name: "Aarav Shah", role: "Founder & CEO", badge: "primary" },
  { name: "Dr. Priya Menon", role: "Head Nutritionist", badge: "green" },
  { name: "Chef Karan Verma", role: "Executive Chef", badge: "warm" },
  { name: "Ritu Kapoor", role: "Head of Operations", badge: "ocean" },
];

const POPULAR = [
  {
    id: "chicken-quinoa-salad",
    name: "Chicken and Quinoa Salad",
    text: "Grilled chicken, protein-rich quinoa & fresh veg.",
    image: "ChickenandQuinoaSalad1.jpg",
  },
  {
    id: "kadai-chicken-brown-ricebowl",
    name: "Kadai Chicken Brown Ricebowl",
    text: "Comfort food, reimagined healthy.",
    image: "KadaiChickenBrownRicebowl1.jpg",
  },
  {
    id: "paneer-masala-curry-ricebowl",
    name: "Paneer Masala Curry Ricebowl",
    text: "Rich home-style masala over brown rice.",
    image: "PaneerMasalaCurryRicebowl1.jpg",
  },
  {
    id: "fusion-maharaja-wrap",
    name: "Fusion's Maharaja Wrap",
    text: "Our best-selling signature loaded wrap.",
    image: "FusionsMaharajaWrap1.jpg",
  },
  {
    id: "post-workout-smoothie",
    name: "Post Workout Smoothie",
    text: "Whey, banana & peanut butter recovery blend.",
    image: "PostWorkoutSmoothie1.jpg",
  },
  {
    id: "choco-truffle-cake",
    name: "Choco Truffle Cake",
    text: "Rich chocolate truffle, whole wheat & sugar-free.",
    image: "ChocoTruffleCake1.jpg",
  },
];

const BLOG_FILTERS = [
  { value: "all", label: "All" },
  { value: "recipes", label: "Healthy Recipes" },
  { value: "nutrition", label: "Nutrition Tips" },
  { value: "fitness", label: "Fitness Tips" },
  { value: "meal-prep", label: "Meal Prep Guides" },
];

const ARTICLES = [
  {
    category: "recipes",
    banner: "berry",
    icon: "bowl",
    date: "Jul 12, 2026",
    author: "Chef Karan Verma",
    title: "5 Overnight Oats Recipes For Busy Mornings",
    text: "Prep once, eat all week — five protein-packed overnight oats combos.",
  },
  {
    category: "nutrition",
    banner: "green",
    icon: "wheat",
    date: "Jul 8, 2026",
    author: "Dr. Priya Menon",
    title: "Understanding Macros: A Beginner's Guide",
    text: "Protein, carbs and fat — what they do and how to balance them daily.",
  },
  {
    category: "fitness",
    banner: "ocean",
    icon: "dumbbell",
    date: "Jul 4, 2026",
    author: "Aarav Shah",
    title: "What To Eat Within 30 Minutes Of A Workout",
    text: "The post-workout window matters more than you think — here's what to eat.",
  },
  {
    category: "meal-prep",
    banner: "citrus",
    icon: "bowl",
    date: "Jun 29, 2026",
    author: "Chef Karan Verma",
    title: "Your Complete Sunday Meal Prep Guide",
    text: "Batch-cook a full week of healthy lunches in under 2 hours.",
  },
  {
    category: "recipes",
    banner: "grape",
    icon: "cake",
    date: "Jun 22, 2026",
    author: "Chef Karan Verma",
    title: "4 Sugar-Free Desserts That Actually Satisfy",
    text: "Date-sweetened, naturally delicious desserts for guilt-free indulgence.",
  },
  {
    category: "nutrition",
    banner: "mint",
    icon: "wheat",
    date: "Jun 15, 2026",
    author: "Dr. Priya Menon",
    title: "Fiber & Gut Health: The Missing Link",
    text: "Why most diets fall short on fiber, and how to close the gap.",
  },
  {
    category: "fitness",
    banner: "primary",
    icon: "droplet",
    date: "Jun 10, 2026",
    author: "Aarav Shah",
    title: "Hydration & Performance: More Connected Than You Think",
    text: "Even mild dehydration can measurably impact strength and endurance.",
  },
  {
    category: "meal-prep",
    banner: "cocoa",
    icon: "bowl",
    date: "Jun 3, 2026",
    author: "Chef Karan Verma",
    title: "10 Freezer-Friendly Healthy Meals",
    text: "Stock your freezer with these nutrient-dense make-ahead options.",
  },
];

const CATEGORY_LABELS = Object.fromEntries(BLOG_FILTERS.map((f) => [f.value, f.label]));

function SectionHeading({ id, eyebrow, title, intro }) {
  return (
    <div className="section-heading reveal">
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id}>{title}</h2>
      {intro && <p>{intro}</p>}
    </div>
  );
}

function Journal() {
  const showToast = useToast();
  const [filter, setFilter] = useState("all");
  const readArticle = (e) => {
    e.preventDefault();
    showToast("Full article view coming soon");
  };
  const visible = ARTICLES.filter((a) => filter === "all" || a.category === filter);

  return (
    <section id="journal" aria-labelledby="journal-heading">
      <div className="container">
        <SectionHeading
          id="journal-heading"
          eyebrow="Journal"
          title="The Fusion Journal"
          intro="Recipes, nutrition science and meal prep wisdom from our in-house nutritionists and chefs."
        />

        <article className="card reveal" style={{ display: "grid", gridTemplateColumns: "1fr", overflow: "hidden" }}>
          <div
            className="icon-banner icon-banner--wide icon-banner--photo"
            style={{ backgroundImage: "url('/images/about-cover.png')" }}
            role="img"
            aria-label="Fusion team preparing a healthy meal"
          ></div>
          <div style={{ padding: "var(--space-lg)" }}>
            <div className="blog-card__meta">
              <span className="badge badge--healthy">Nutrition Tips</span>
              <span>Jul 18, 2026</span>
              <span>By Dr. Priya Menon</span>
            </div>
            <h3 className="mt-sm">The Truth About Protein: How Much Do You Really Need?</h3>
            <p className="mt-sm">
              Protein myths are everywhere — from &ldquo;more is always better&rdquo; to fears of &ldquo;too much
              protein hurting your kidneys.&rdquo; We break down the actual science behind daily protein requirements
              for active, everyday lives.
            </p>
            <a href="#" className="btn btn--outline mt-md" onClick={readArticle}>
              Read More
            </a>
          </div>
        </article>

        <div className="flex flex--between mb-lg mt-lg reveal" style={{ flexWrap: "wrap", gap: "var(--space-sm)" }}>
          <div className="section-heading" style={{ margin: 0, textAlign: "left" }}>
            <p className="eyebrow">Fresh Reads</p>
            <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "var(--fs-xl)" }}>Latest Articles</h3>
          </div>
          <div className="filter-group" role="group" aria-label="Filter articles by category">
            {BLOG_FILTERS.map((f) => (
              <button
                key={f.value}
                type="button"
                className="filter-chip"
                aria-pressed={filter === f.value}
                onClick={() => setFilter(f.value)}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid--4 reveal-stagger" aria-live="polite">
          {visible.map((article) => (
            <article key={article.title} className="blog-card">
              <div className={`icon-banner icon-banner--${article.banner}`}>
                <Icon name={article.icon} className="icon--xl" />
              </div>
              <div className="blog-card__body">
                <div className="blog-card__meta">
                  <span>{article.date}</span>
                  <span>By {article.author}</span>
                </div>
                <span className="tag">{CATEGORY_LABELS[article.category]}</span>
                <h3 className="blog-card__title">{article.title}</h3>
                <p>{article.text}</p>
                <a href="#" className="btn btn--outline btn--sm" onClick={readArticle}>
                  Read More
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center mt-lg">
          <button type="button" className="btn btn--outline" onClick={() => showToast("You're all caught up for now")}>
            Load More Articles
          </button>
        </div>
      </div>
    </section>
  );
}

export default function AboutPage() {
  useDocumentTitle("About Us");

  return (
    <>
      <BannerHero
        image="/images/aboutnabanner.png"
        tight={false}
        eyebrow="Our Story"
        title="Building A Healthier Way To Eat"
        intro="FUSION began with a simple belief: healthy food should never feel like a compromise. Today we deliver nutrition-first meals to thousands of homes every day."
      />

      <section aria-labelledby="story-heading" className="reveal-clip">
        <div
          className="container about-grid-2"
          style={{ display: "grid", gap: "var(--space-lg)", alignItems: "center" }}
        >
          <div className="reveal--left reveal">
            <p className="eyebrow">Since 2019</p>
            <h2 id="story-heading">The Fusion Story</h2>
            <p>
              What started as a single home kitchen experimenting with macro-balanced meals has grown into a full
              healthy-living platform — combining meal delivery, nutrition tracking, and expert diet guidance in one
              place.
            </p>
            <p className="mt-sm">
              We work directly with nutritionists and local farms to make sure every ingredient earns its place on your
              plate.
            </p>
          </div>
          <div className="reveal--right reveal delay-1">
            <div
              className="icon-banner icon-banner--wide bg-gradient-animated"
              style={{ borderRadius: "var(--radius-xl)", backgroundImage: "var(--gradient-primary)" }}
            >
              <Icon name="salad" className="icon--xl" />
            </div>
          </div>
        </div>
      </section>

      <section className="section--alt" aria-labelledby="mvp-heading">
        <div className="container">
          <SectionHeading id="mvp-heading" eyebrow="What Drives Us" title="Mission, Vision & Philosophy" />
          <div className="grid grid--3 reveal-stagger">
            {VALUES.map((v) => (
              <article key={v.title} className="card hover-lift" style={{ padding: "var(--space-md)" }}>
                <div className={`icon-badge icon-badge--${v.badge}`}>
                  <Icon name={v.icon} />
                </div>
                <h3 className="mt-sm">{v.title}</h3>
                <p>{v.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="why-heading">
        <div className="container">
          <SectionHeading id="why-heading" eyebrow="Our Promises" title="Why Choose Fusion" />
          <div className="grid grid--3 reveal-stagger">
            {PROMISES.map((p) => (
              <article key={p.title} className="card card--gradient-border" style={{ padding: "var(--space-md)" }}>
                <div className={`icon-badge icon-badge--${p.badge} icon-badge--sm mb-sm`}>
                  <Icon name={p.icon} />
                </div>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section--alt" aria-labelledby="stats-heading">
        <div className="container">
          <SectionHeading id="stats-heading" eyebrow="By The Numbers" title="Customer Statistics" />
          <div className="stats-grid grid--4 reveal-stagger">
            {STATS.map((s) => (
              <StatCounter key={s.label} {...s} />
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="timeline-heading">
        <div className="container container--narrow">
          <SectionHeading id="timeline-heading" eyebrow="Milestones" title="Our Healthy Journey" />
          <ol className="timeline reveal">
            {TIMELINE.map((item) => (
              <li key={item.year} className="timeline__item">
                <span className="timeline__year">{item.year}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section--alt" aria-labelledby="about-reviews-heading">
        <div className="container">
          <SectionHeading id="about-reviews-heading" eyebrow="Testimonials" title="What Our Customers Say" />
          <div className="grid grid--3 reveal-stagger">
            {REVIEWS.map((review) => (
              <ReviewCard key={review.name} {...review} />
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="team-heading">
        <div className="container">
          <SectionHeading id="team-heading" eyebrow="The People Behind Fusion" title="Meet Our Team" />
          <div className="grid grid--4 reveal-stagger">
            {TEAM.map((member) => (
              <article key={member.name} className="team-card">
                <div
                  className={`icon-badge icon-badge--lg icon-badge--${member.badge}`}
                  style={{ marginInline: "auto" }}
                >
                  <Icon name="user" className="icon--lg" />
                </div>
                <h4 className="mt-sm">{member.name}</h4>
                <span>{member.role}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section--alt" aria-labelledby="popular-heading" style={{ overflow: "hidden" }}>
        <div className="container">
          <SectionHeading
            id="popular-heading"
            eyebrow="Fan Favorites"
            title="Popular Meals"
            intro="A living showcase of the meals our community reorders the most."
          />
          <div className="carousel-3d" role="group" aria-label="Rotating showcase of popular healthy meals">
            <div className="carousel-3d__stage">
              {POPULAR.map((meal) => (
                <Link key={meal.id} className="carousel-3d__card" to={`/meals/${meal.id}`}>
                  <div
                    className="carousel-3d__photo"
                    style={{ backgroundImage: `url('/images/fusionassets/${meal.image}')` }}
                  ></div>
                  <h4>{meal.name}</h4>
                  <p>{meal.text}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Journal />
    </>
  );
}
