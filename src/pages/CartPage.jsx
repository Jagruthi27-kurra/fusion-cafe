import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { Breadcrumb } from "../components/layout/PageHero.jsx";
import CartLine from "../components/cart/CartLine.jsx";
import EmptyState from "../components/ui/EmptyState.jsx";
import ErrorState from "../components/ui/ErrorState.jsx";
import { useCart } from "../hooks/useCart.js";
import { useDocumentTitle } from "../hooks/useDocumentTitle.js";
import { useProducts } from "../hooks/useProducts.js";
import { useToast } from "../hooks/useToast.js";
import { getCartSummary } from "../utils/cartSummary.js";
import { formatCurrency } from "../utils/format.js";

export default function CartPage() {
  useDocumentTitle("Your Cart");
  const navigate = useNavigate();
  const showToast = useToast();
  const { cart, count, totalQty, clear } = useCart();
  const { data: products, loading, error, retry } = useProducts();

  // The coupon applies when "Apply" is pressed, as on the old site.
  const [couponInput, setCouponInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState("");

  const summary = useMemo(() => getCartSummary(cart, products ?? [], appliedCoupon), [cart, products, appliedCoupon]);

  function checkout() {
    if (count === 0) {
      showToast("Your cart is empty");
      return;
    }
    showToast("Order placed! Redirecting…");
    clear();
    setTimeout(() => navigate("/"), 1200);
  }

  let items;
  if (error) items = <ErrorState error={error} onRetry={retry} />;
  else if (loading || !products) items = <p className="text-center">Loading your cart…</p>;
  else if (!summary.lines.length)
    items = <EmptyState message="Your cart is empty." ctaTo="/products" ctaLabel="Browse Meals" />;
  else items = summary.lines.map((line) => <CartLine key={line.product.id} line={line} />);

  return (
    <section className="section--tight">
      <div className="container">
        <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Cart" }]} />
        <h1>Your Cart</h1>
        <p className="mb-lg">
          <span>{totalQty}</span> healthy meals ready for checkout.
        </p>

        <div className="cart-page-layout">
          <div aria-live="polite">{items}</div>

          <aside className="summary-card anim-fade-up" aria-label="Order summary">
            <h3>Order Summary</h3>
            <form
              className="coupon-box"
              onSubmit={(e) => {
                e.preventDefault();
                setAppliedCoupon(couponInput);
              }}
            >
              <label htmlFor="coupon-code" className="visually-hidden">
                Coupon code
              </label>
              <input
                type="text"
                id="coupon-code"
                name="coupon"
                placeholder="Try WELCOME50"
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value)}
              />
              <button type="submit" className="btn btn--outline btn--sm">
                Apply
              </button>
            </form>
            <div className="summary-row">
              <span>Subtotal</span>
              <span>{formatCurrency(summary.subtotal)}</span>
            </div>
            <div className="summary-row">
              <span>Delivery Charges</span>
              <span>{summary.delivery === 0 ? "Free" : formatCurrency(summary.delivery)}</span>
            </div>
            <div className="summary-row">
              <span>Discount</span>
              <span>−{formatCurrency(summary.discount)}</span>
            </div>
            <div className="summary-row summary-row--total">
              <span>Total</span>
              <span>{formatCurrency(summary.total)}</span>
            </div>
            <button type="button" className="btn btn--primary btn--block btn--lg mt-md" onClick={checkout}>
              Proceed To Checkout
            </button>
            <Link to="/products" className="btn btn--outline btn--block mt-sm">
              Continue Shopping
            </Link>
          </aside>
        </div>
      </div>
    </section>
  );
}
