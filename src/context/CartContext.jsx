import { useEffect, useMemo, useReducer } from "react";

import { readStorage, writeStorage } from "../hooks/useLocalStorage.js";
import { CartContext } from "./contextObjects.js";

/* Same keys and shapes as the vanilla site (js/cart.js), so existing carts,
   wishlists and themes carry over:
     fusion_cart_v1     → [{ id, qty }]
     fusion_wishlist_v1 → ["product-id", ...] */
const CART_KEY = "fusion_cart_v1";
const WISHLIST_KEY = "fusion_wishlist_v1";

function sanitizeCart(value) {
  if (!Array.isArray(value)) return [];
  return value
    .filter((item) => item && typeof item.id === "string" && Number.isFinite(item.qty) && item.qty > 0)
    .map((item) => ({ id: item.id, qty: Math.floor(item.qty) }));
}

function sanitizeWishlist(value) {
  return Array.isArray(value) ? value.filter((id) => typeof id === "string") : [];
}

function loadState() {
  return {
    cart: sanitizeCart(readStorage(CART_KEY, [])),
    wishlist: sanitizeWishlist(readStorage(WISHLIST_KEY, [])),
  };
}

function setQty(cart, id, qty) {
  if (qty <= 0) return cart.filter((item) => item.id !== id);
  return cart.some((item) => item.id === id)
    ? cart.map((item) => (item.id === id ? { ...item, qty } : item))
    : [...cart, { id, qty }];
}

function reducer(state, action) {
  const qtyOf = (id) => state.cart.find((item) => item.id === id)?.qty ?? 0;

  switch (action.type) {
    case "add":
      return { ...state, cart: setQty(state.cart, action.id, qtyOf(action.id) + (action.qty ?? 1)) };
    case "remove":
      return { ...state, cart: state.cart.filter((item) => item.id !== action.id) };
    case "setQty":
      return { ...state, cart: setQty(state.cart, action.id, action.qty) };
    case "increment":
      return { ...state, cart: setQty(state.cart, action.id, qtyOf(action.id) + 1) };
    case "decrement":
      return qtyOf(action.id) ? { ...state, cart: setQty(state.cart, action.id, qtyOf(action.id) - 1) } : state;
    case "clear":
      return { ...state, cart: [] };
    case "toggleWishlist":
      return {
        ...state,
        wishlist: state.wishlist.includes(action.id)
          ? state.wishlist.filter((id) => id !== action.id)
          : [...state.wishlist, action.id],
      };
    case "sync":
      return action.state;
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, loadState);

  useEffect(() => writeStorage(CART_KEY, state.cart), [state.cart]);
  useEffect(() => writeStorage(WISHLIST_KEY, state.wishlist), [state.wishlist]);

  // Another tab changed the cart or wishlist → pick it up here.
  useEffect(() => {
    function onStorage(e) {
      if (e.key === null || e.key === CART_KEY || e.key === WISHLIST_KEY) {
        dispatch({ type: "sync", state: loadState() });
      }
    }
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const value = useMemo(
    () => ({
      cart: state.cart,
      wishlist: state.wishlist,
      /** Distinct products in the cart (header badge) — adding the same product again only raises its qty. */
      count: state.cart.length,
      /** Total quantity across all lines. */
      totalQty: state.cart.reduce((sum, item) => sum + item.qty, 0),
      isWishlisted: (id) => state.wishlist.includes(id),
      add: (id, qty = 1) => dispatch({ type: "add", id, qty }),
      remove: (id) => dispatch({ type: "remove", id }),
      setQty: (id, qty) => dispatch({ type: "setQty", id, qty }),
      increment: (id) => dispatch({ type: "increment", id }),
      decrement: (id) => dispatch({ type: "decrement", id }),
      clear: () => dispatch({ type: "clear" }),
      /** Returns true when the item is now in the wishlist. */
      toggleWishlist: (id) => {
        dispatch({ type: "toggleWishlist", id });
        return !state.wishlist.includes(id);
      },
    }),
    [state],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
