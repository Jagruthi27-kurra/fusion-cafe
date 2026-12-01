import { Link } from "react-router-dom";

import { useCart } from "../../hooks/useCart.js";
import { useToast } from "../../hooks/useToast.js";
import { ProductThumb } from "../product/productParts.jsx";
import QuantityStepper from "../ui/QuantityStepper.jsx";

/** One cart row (port of FusionRender.cartItem). Decreasing below 1 removes the item. */
export default function CartLine({ line }) {
  const { product, qty, lineTotal } = line;
  const { increment, decrement, remove } = useCart();
  const showToast = useToast();

  return (
    <article className="cart-item anim-fade-up">
      <ProductThumb product={product} />
      <div>
        <h3 style={{ fontSize: "var(--fs-md)" }}>
          <Link to={`/meals/${product.id}`}>{product.name}</Link>
        </h3>
        <span className="tag">{product.category}</span>
        <QuantityStepper
          className="mt-sm"
          value={qty}
          itemName={product.name}
          onIncrement={() => increment(product.id)}
          onDecrement={() => decrement(product.id)}
        />
      </div>
      <div className="text-center">
        <p className="product-card__price">₹{lineTotal}</p>
        <button
          type="button"
          className="btn btn--ghost btn--sm mt-sm"
          aria-label={`Remove ${product.name} from cart`}
          onClick={() => {
            remove(product.id);
            showToast("Item removed");
          }}
        >
          Remove
        </button>
      </div>
    </article>
  );
}
