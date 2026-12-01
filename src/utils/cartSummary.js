/* Cart totals (ported from FusionCart.getCartSummary in js/cart.js).
   Totals always come from live product data, never from stored prices. */

const COUPONS = { WELCOME50: 0.5, HEALTHY10: 0.1, FUSION20: 0.2 };
const DELIVERY_FEE = 40;
const FREE_DELIVERY_THRESHOLD = 999;

export function couponRate(code) {
  return COUPONS[(code ?? "").toUpperCase().trim()] ?? 0;
}

/** cart: [{ id, qty }], products: full menu → { lines, subtotal, delivery, discount, total, isValidCoupon } */
export function getCartSummary(cart, products, couponCode) {
  const byId = new Map(products.map((p) => [p.id, p]));
  const lines = cart
    .map((item) => {
      const product = byId.get(item.id);
      return product ? { product, qty: item.qty, lineTotal: product.price * item.qty } : null;
    })
    .filter(Boolean);

  const subtotal = lines.reduce((sum, line) => sum + line.lineTotal, 0);
  const delivery = subtotal === 0 || subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
  const rate = couponRate(couponCode);
  const discount = Math.round(subtotal * rate);
  const total = Math.max(subtotal + delivery - discount, 0);

  return { lines, subtotal, delivery, discount, total, isValidCoupon: rate > 0 };
}
