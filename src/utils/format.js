/** "₹1,299" — same format as the old site's FusionCart.formatCurrency. */
export function formatCurrency(amount) {
  return `₹${Number(amount).toLocaleString("en-IN")}`;
}
