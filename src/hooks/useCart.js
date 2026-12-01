import { useContext } from "react";

import { CartContext } from "../context/contextObjects.js";

/** Cart + wishlist state and actions (add, remove, setQty, increment, decrement, clear, toggleWishlist). */
export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}
