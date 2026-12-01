import { useCart } from "../../hooks/useCart.js";
import { useToast } from "../../hooks/useToast.js";
import { Price, ProductMedia } from "./productParts.jsx";

/** 3D flip card (port of FusionRender.flipProductCard). `auto` flips continuously
 *  and shows the "Special" ribbon; otherwise it flips on hover/focus. */
export default function FlipCard({ product, auto = true }) {
  const { add } = useCart();
  const showToast = useToast();

  return (
    <article
      className={`product-card ${auto ? "product-card--auto-flip" : "product-card--flip-hover"} flip-card anim-fade-up`}
    >
      {auto && <span className="special-ribbon">Special</span>}
      <div className="flip-card__inner">
        <div className="flip-card__face">
          <ProductMedia product={product} />
          <div className="product-card__body">
            <h3 className="product-card__name">{product.name}</h3>
            <Price product={product} />
            <span className="tag">{product.calories} kcal</span>
          </div>
        </div>
        <div className="flip-card__face flip-card__face--back">
          <h4>{product.name}</h4>
          <p>{product.description}</p>
          <ul className="flip-card__macros">
            <li>Protein: {product.protein}g</li>
            <li>Carbs: {product.carbs}g</li>
            <li>Fat: {product.fat}g</li>
          </ul>
          <p>{product.benefits}</p>
          <button
            type="button"
            className="btn btn--accent btn--sm"
            onClick={() => {
              add(product.id, 1);
              showToast("Added to cart");
            }}
          >
            Add To Cart
          </button>
        </div>
      </div>
    </article>
  );
}
