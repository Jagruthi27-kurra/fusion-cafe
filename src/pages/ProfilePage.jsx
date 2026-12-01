import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { Breadcrumb } from "../components/layout/PageHero.jsx";
import ProductCard from "../components/product/ProductCard.jsx";
import ProductGrid from "../components/product/ProductGrid.jsx";
import Icon from "../components/ui/Icon.jsx";
import { useCart } from "../hooks/useCart.js";
import { useDocumentTitle } from "../hooks/useDocumentTitle.js";
import { useProducts } from "../hooks/useProducts.js";
import { useToast } from "../hooks/useToast.js";

/* Static demo profile — only "Favorite Meals" is live (from the wishlist). */
const PROFILE_NAV = [
  { href: "#order-history-section", icon: "truck", label: "Order History" },
  { href: "#saved-address-section", icon: "map-pin", label: "Saved Address" },
  { href: "#subscription-status-section", icon: "diamond", label: "Subscription Status" },
  { href: "#favorite-meals-section", icon: "heart", label: "Favorite Meals" },
  { href: "#account-settings-section", icon: "user", label: "Account Settings" },
];

const ORDERS = [
  {
    id: "FN10234",
    status: "Delivered",
    badge: "healthy",
    items: "Mediterranean Bowl, Berry Oats Smoothie",
    meta: "Jul 20, 2026 · ₹518",
  },
  { id: "FN10201", status: "In Transit", badge: "new", items: "Quinoa Buddha Bowl", meta: "Jul 25, 2026 · ₹329" },
];

const headingStyle = { fontSize: "var(--fs-lg)" };

function AccountSettingsForm() {
  const showToast = useToast();
  const [form, setForm] = useState({ name: "Ananya Rao", email: "ananya.rao@example.com", phone: "+91 98765 43210" });
  const field = (key) => ({ value: form[key], onChange: (e) => setForm({ ...form, [key]: e.target.value }) });

  return (
    <form
      className="mt-sm"
      onSubmit={(e) => {
        e.preventDefault();
        showToast("Profile updated");
      }}
    >
      <div className="form-row">
        <div className="form-field">
          <label htmlFor="profile-name">Full Name</label>
          <input type="text" id="profile-name" name="full-name" autoComplete="name" {...field("name")} />
        </div>
        <div className="form-field">
          <label htmlFor="profile-email">Email Address</label>
          <input type="email" id="profile-email" name="email" autoComplete="email" {...field("email")} />
        </div>
      </div>
      <div className="form-field">
        <label htmlFor="profile-phone">Phone Number</label>
        <input type="tel" id="profile-phone" name="phone" autoComplete="tel" {...field("phone")} />
      </div>
      <button type="submit" className="btn btn--primary mt-sm">
        Save Changes
      </button>
    </form>
  );
}

export default function ProfilePage() {
  useDocumentTitle("My Profile");
  const navigate = useNavigate();
  const { wishlist } = useCart();
  const { data: products, loading, error, retry } = useProducts();

  const favorites = useMemo(
    () => (products ? products.filter((p) => wishlist.includes(p.id)) : null),
    [products, wishlist],
  );

  return (
    <section className="section--tight">
      <div className="container">
        <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "My Profile" }]} />
        <h1 className="visually-hidden">My Profile</h1>

        <div className="profile-layout">
          <aside>
            <div className="profile-card anim-fade-up">
              <div className="icon-badge icon-badge--lg" style={{ background: "rgba(255,255,255,0.2)" }}>
                <Icon name="user" className="icon--lg" />
              </div>
              <div>
                <h3>Ananya Rao</h3>
                <p>ananya.rao@example.com</p>
                <span className="badge" style={{ background: "rgba(255,255,255,0.2)" }}>
                  <Icon name="diamond" className="icon--xs" /> Diamond Member
                </span>
              </div>
            </div>

            <nav className="settings-list mt-md" aria-label="Profile navigation">
              {PROFILE_NAV.map((item) => (
                <a key={item.href} href={item.href}>
                  <Icon name={item.icon} className="icon--sm" /> {item.label}
                </a>
              ))}
              <button type="button" onClick={() => navigate("/login")}>
                <Icon name="close" className="icon--sm" /> Logout
              </button>
            </nav>
          </aside>

          <div>
            <section id="order-history-section" aria-labelledby="order-history-heading" className="mb-lg">
              <h2 id="order-history-heading" style={headingStyle}>
                Order History
              </h2>
              <div className="grid grid--2 mt-sm">
                {ORDERS.map((order) => (
                  <article key={order.id} className="card" style={{ padding: "var(--space-sm)" }}>
                    <div className="flex flex--between">
                      <strong>Order #{order.id}</strong>
                      <span className={`badge badge--${order.badge}`}>{order.status}</span>
                    </div>
                    <p className="mt-sm">{order.items}</p>
                    <p style={{ fontSize: "var(--fs-xs)", color: "var(--color-text-soft)" }}>{order.meta}</p>
                  </article>
                ))}
              </div>
            </section>

            <section id="saved-address-section" aria-labelledby="address-heading" className="mb-lg">
              <h2 id="address-heading" style={headingStyle}>
                Saved Address
              </h2>
              <div className="card mt-sm" style={{ padding: "var(--space-sm)" }}>
                <strong>Home</strong>
                <p>221B, Green Valley Apartments, Indiranagar, Bengaluru, KA 560038</p>
                <button type="button" className="btn btn--outline btn--sm mt-sm">
                  Edit Address
                </button>
              </div>
            </section>

            <section id="subscription-status-section" aria-labelledby="sub-status-heading" className="mb-lg">
              <h2 id="sub-status-heading" style={headingStyle}>
                Subscription Status
              </h2>
              <div className="plan-card plan-card--featured mt-sm">
                <h3>Diamond Plan — Active</h3>
                <p>Renews Aug 15, 2026</p>
                <Link to="/subscription" className="btn btn--ghost btn--sm mt-sm" style={{ display: "inline-flex" }}>
                  Manage Subscription
                </Link>
              </div>
            </section>

            <section id="favorite-meals-section" aria-labelledby="favorites-heading" className="mb-lg">
              <h2 id="favorites-heading" style={headingStyle}>
                Favorite Meals
              </h2>
              <ProductGrid
                className="grid grid--3 mt-sm"
                items={favorites}
                loading={loading}
                error={error}
                onRetry={retry}
                skeletonCount={3}
                renderItem={(product) => <ProductCard key={product.id} product={product} />}
                empty={{
                  message: "No favorite meals yet — tap the heart on any meal to save it here.",
                  ctaTo: "/products",
                  ctaLabel: "Browse Meals",
                }}
              />
            </section>

            <section id="account-settings-section" aria-labelledby="settings-heading">
              <h2 id="settings-heading" style={headingStyle}>
                Account Settings
              </h2>
              <AccountSettingsForm />
            </section>
          </div>
        </div>
      </div>
    </section>
  );
}
