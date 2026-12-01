import { Link } from "react-router-dom";

import { useCart } from "../../hooks/useCart.js";
import { useQuickView } from "../../hooks/useQuickView.js";
import { useToast } from "../../hooks/useToast.js";
import Icon from "../ui/Icon.jsx";
import { Badges, Price, ProductMedia, Rating } from "./productParts.jsx";
import WishlistButton from "./WishlistButton.jsx";

/** Standard product card (port of FusionRender.productCard). The wishlist
 *  button sits beside the link rather than inside it, so no interactive
 *  element is nested in another. */
export default function ProductCard({ product }) {
  const { add } = useCart();
  const showToast = useToast();
  const openQuickView = useQuickView();
  const to = `/meals/${product.id}`;

  function addToCart() {
    add(product.id, 1);
    showToast("Added to cart");
  }

  return (
    <article className="product-card anim-fade-up">
      <div className="product-card__media">
        <div className="product-card__badges">
          <Badges badges={product.badges} />
        </div>
        <WishlistButton product={product} />
        <Link
          className="product-card__link"
          to={to}
          aria-label={`View details for ${product.name}`}
          style={{ display: "block" }}
        >
          <ProductMedia product={product} />
        </Link>
      </div>
      <div className="product-card__body">
        <span className="product-card__category">{product.category}</span>
        <h3 className="product-card__name">
          <Link to={to}>{product.name}</Link>
        </h3>
        <p className="product-card__desc">{product.description}</p>
        <div className="product-card__tags">
          <span className="tag">Protein {product.protein}g</span>
          <span className="tag">{product.calories} kcal</span>
        </div>
        <div className="product-card__meta">
          <Rating rating={product.rating} count={product.ratingCount} />
          <span>
            <Icon name="clock" className="icon--xs" /> {product.deliveryTime}
          </span>
        </div>
        <div className="product-card__footer">
          <Price product={product} />
        </div>
      </div>
      <div className="product-card__actions">
        <button type="button" className="btn btn--cart btn--sm btn--block" onClick={addToCart}>
          <Icon name="cart" className="icon--sm" /> Add To Cart
        </button>
        <button
          type="button"
          className="btn btn--quickview btn--sm"
          aria-label={`Quick view ${product.name}`}
          onClick={() => openQuickView(product)}
        >
          <Icon name="eye" className="icon--sm" />
        </button>
      </div>
    </article>
  );
}
