import { useCart } from "../../hooks/useCart.js";
import { useToast } from "../../hooks/useToast.js";
import Icon from "../ui/Icon.jsx";

/** Heart toggle on product cards. */
export default function WishlistButton({ product }) {
  const { isWishlisted, toggleWishlist } = useCart();
  const showToast = useToast();
  const active = isWishlisted(product.id);

  function handleClick() {
    const nowActive = toggleWishlist(product.id);
    showToast(nowActive ? "Added to wishlist" : "Removed from wishlist");
  }

  return (
    <button
      type="button"
      className={`product-card__fav ${active ? "is-active" : ""}`.trim()}
      aria-label={`${active ? "Remove" : "Add"} ${product.name} ${active ? "from" : "to"} wishlist`}
      aria-pressed={active}
      onClick={handleClick}
    >
      <Icon name="heart" className={`icon--sm ${active ? "icon--filled" : ""}`} />
    </button>
  );
}
