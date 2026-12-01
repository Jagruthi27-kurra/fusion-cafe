import { useEffect, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";

import { useCart } from "../../hooks/useCart.js";
import Icon from "../ui/Icon.jsx";
import NavDropdown from "./NavDropdown.jsx";
import ThemeToggle from "./ThemeToggle.jsx";

const CATEGORY_GROUPS = [
  {
    title: "Fresh & Light",
    links: [
      { label: "Healthy Salads", to: "/products?category=healthy-salads" },
      { label: "Veg Rice Bowls", to: "/products?category=veg-rice-bowls" },
      { label: "Non-Veg Rice Bowls", to: "/products?category=non-veg-rice-bowls" },
    ],
  },
  {
    title: "Bread & Wraps",
    links: [
      { label: "Sandwiches", to: "/products?category=sandwiches" },
      { label: "Wraps", to: "/products?category=wraps" },
    ],
  },
  {
    title: "Sweet & Drinks",
    links: [
      { label: "Pancakes", to: "/products?category=pancakes" },
      { label: "Smoothies", to: "/products?category=smoothies" },
      { label: "Healthy Cakes", to: "/products?category=healthy-cakes" },
    ],
  },
  {
    title: "Meal Plans",
    links: [
      { label: "Weekly Plans", to: "/subscription" },
      { label: "Monthly Plans", to: "/subscription" },
    ],
  },
];

const MENU_LINKS = [
  { label: "Meals", to: "/products" },
  { label: "Nutrition", to: "/nutrition" },
  { label: "About", to: "/about" },
  { label: "Subscription", to: "/subscription" },
];

function HeaderSearch() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const q = query.trim();
    navigate(q ? `/products?q=${encodeURIComponent(q)}` : "/products");
  }

  return (
    <form className="navbar__searchrow container" role="search" onSubmit={handleSubmit}>
      <div className="navbar__location">
        <Icon name="map-pin" className="icon--pin" />
        <span>
          Deliver to <strong>Koramangala, Bengaluru</strong>
        </span>
        <Icon name="chevron-down" className="icon--chev" />
      </div>
      <div className="search-box" style={{ flex: 1 }}>
        <Icon name="search" className="icon--sm" />
        <label htmlFor="header-search-input" className="visually-hidden">
          Search meals
        </label>
        <input
          type="search"
          id="header-search-input"
          name="q"
          placeholder="Search for salads, ricebowls, wraps…"
          autoComplete="off"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      <button type="submit" className="btn btn--primary">
        Search
      </button>
    </form>
  );
}

export default function Navbar() {
  const { pathname, search } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const { count: cartCount } = useCart();

  // Close the mobile menu and any dropdown on every navigation (reset during
  // render when the location changes, rather than in an effect).
  const locationKey = pathname + search;
  const [lastLocationKey, setLastLocationKey] = useState(locationKey);
  if (lastLocationKey !== locationKey) {
    setLastLocationKey(locationKey);
    setMenuOpen(false);
    setOpenDropdown(null);
  }

  // Outside click closes dropdowns; Esc closes dropdowns and the mobile menu.
  useEffect(() => {
    function onClick(e) {
      if (!e.target.closest(".navbar__dropdown")) setOpenDropdown(null);
    }
    function onKey(e) {
      if (e.key === "Escape") {
        setOpenDropdown(null);
        setMenuOpen(false);
      }
    }
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const toggleDropdown = (id) => setOpenDropdown((current) => (current === id ? null : id));

  return (
    <header>
      <nav className="navbar" aria-label="Primary navigation">
        <div className="container navbar__inner">
          <Link to="/" className="navbar__brand">
            <span className="navbar__brand-mark" aria-hidden="true">
              <Icon name="leaf" style={{ width: 19, height: 19 }} />
            </span>
            <span>
              FUSION<span className="navbar__brand-tagline">A Healthy Lifestyle</span>
            </span>
          </Link>

          {/* The checkbox drives the existing CSS (:checked ~ .navbar__menu); the
              button is the real, keyboard-operable control. */}
          <input
            type="checkbox"
            id="nav-toggle"
            className="navbar__toggle-input visually-hidden"
            aria-hidden="true"
            tabIndex={-1}
            checked={menuOpen}
            readOnly
          />
          <button
            type="button"
            className="navbar__toggle"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            aria-controls="primary-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          <ul className="navbar__menu" id="primary-menu">
            <li>
              <NavLink to="/" end>
                Home
              </NavLink>
            </li>
            <li>
              <NavDropdown
                to="/categories"
                isOpen={openDropdown === "categories"}
                onToggle={() => toggleDropdown("categories")}
                aria-current={pathname === "/categories" ? "page" : undefined}
                trigger={
                  <>
                    Categories <Icon name="chevron-down" className="navbar__dropdown__chevron" />
                  </>
                }
              >
                <div className="navbar__dropdown__panel navbar__mega-menu">
                  <div className="navbar__mega-menu__inner">
                    {CATEGORY_GROUPS.map((group) => (
                      <div className="navbar__dropdown__col" key={group.title}>
                        <h4>{group.title}</h4>
                        {group.links.map((link) => (
                          <Link key={link.label} to={link.to}>
                            {link.label}
                          </Link>
                        ))}
                      </div>
                    ))}
                    <Link to="/categories" className="navbar__dropdown__viewall">
                      View All Categories &rarr;
                    </Link>
                  </div>
                </div>
              </NavDropdown>
            </li>
            {MENU_LINKS.map((link) => (
              <li key={link.to}>
                <NavLink to={link.to}>{link.label}</NavLink>
              </li>
            ))}
          </ul>

          <div className="navbar__actions">
            <ThemeToggle />
            <NavLink to="/cart" className="navbar__icon-btn" id="cart-icon" aria-label="View cart">
              <Icon name="cart" />
              {cartCount > 0 && (
                <span
                  className="navbar__badge"
                  aria-label={`${cartCount} ${cartCount === 1 ? "product" : "products"} in cart`}
                >
                  {cartCount}
                </span>
              )}
            </NavLink>
            <NavDropdown
              to="/login"
              className="navbar__dropdown--account"
              triggerClassName="navbar__icon-btn"
              isOpen={openDropdown === "account"}
              onToggle={() => toggleDropdown("account")}
              id="account-icon"
              aria-label="Account / Login"
              aria-current={pathname === "/login" ? "page" : undefined}
              trigger={<Icon name="user" />}
            >
              <div className="navbar__dropdown__panel">
                <Link to="/login">
                  <Icon name="user" className="icon--sm" /> Login
                </Link>
                <Link to="/signup">
                  <Icon name="user" className="icon--sm" /> Sign Up
                </Link>
              </div>
            </NavDropdown>
          </div>
        </div>
        {pathname === "/" && <HeaderSearch />}
      </nav>
    </header>
  );
}
