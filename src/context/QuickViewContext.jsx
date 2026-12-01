import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";

import { IconBanner } from "../components/product/productParts.jsx";
import Icon from "../components/ui/Icon.jsx";
import { useCart } from "../hooks/useCart.js";
import { useToast } from "../hooks/useToast.js";
import { QuickViewContext } from "./contextObjects.js";

/* Quick view modal (port of openQuickView in js/main.js). Native <dialog>:
   showModal() traps focus, Esc closes; a backdrop click closes too, and focus
   returns to whatever opened it. */
function QuickViewDialog({ product, onClose }) {
  const dialogRef = useRef(null);
  const { add } = useCart();
  const showToast = useToast();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (product && dialog && !dialog.open) dialog.showModal();
  }, [product]);

  function handleBackdropClick(e) {
    const rect = dialogRef.current.getBoundingClientRect();
    const inside =
      e.clientX >= rect.left && e.clientX <= rect.right && e.clientY >= rect.top && e.clientY <= rect.bottom;
    if (!inside) dialogRef.current.close();
  }

  return (
    <dialog
      ref={dialogRef}
      className="quick-view-dialog"
      aria-label={product ? `Quick view: ${product.name}` : "Quick view"}
      onClose={onClose}
      onClick={handleBackdropClick}
    >
      <form method="dialog" className="quick-view-dialog__close">
        <button type="submit" className="btn btn--icon btn--ghost" aria-label="Close quick view">
          <Icon name="close" className="icon--sm" />
        </button>
      </form>
      {product && (
        <div className="quick-view-dialog__body">
          {product.image1 ? (
            <div
              className="quick-view-dialog__media quick-view-dialog__photo"
              role="img"
              aria-label={product.name}
              style={{ backgroundImage: `url('${product.image1}')` }}
            />
          ) : (
            <IconBanner product={product} className="quick-view-dialog__media" />
          )}
          <div className="mt-md">
            <span className="product-card__category">{product.category}</span>
            <h3 className="quick-view-dialog__title">{product.name}</h3>
            <p className="mt-sm">{product.description}</p>
            <div className="product-card__tags mt-sm">
              <span className="tag">Protein {product.protein}g</span>
              <span className="tag">{product.calories} kcal</span>
              <span className="tag">{product.deliveryTime}</span>
            </div>
            <div className="flex flex--between mt-md">
              <span className="product-card__price" style={{ fontSize: "var(--fs-xl)" }}>
                ₹{product.price}
              </span>
              <Link
                to={`/meals/${product.id}`}
                className="btn btn--outline btn--sm"
                onClick={() => dialogRef.current.close()}
              >
                Full Details
              </Link>
            </div>
            <button
              type="button"
              className="btn btn--primary btn--block mt-sm"
              onClick={() => {
                add(product.id, 1);
                showToast("Added to cart");
              }}
            >
              Add To Cart
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}

export function QuickViewProvider({ children }) {
  const [product, setProduct] = useState(null);
  const returnFocusTo = useRef(null);

  const openQuickView = useCallback((next) => {
    returnFocusTo.current = document.activeElement;
    setProduct(next);
  }, []);

  const handleClose = useCallback(() => {
    setProduct(null);
    const target = returnFocusTo.current;
    if (target && document.contains(target)) target.focus();
  }, []);

  const value = useMemo(() => ({ openQuickView }), [openQuickView]);

  return (
    <QuickViewContext.Provider value={value}>
      {children}
      <QuickViewDialog product={product} onClose={handleClose} />
    </QuickViewContext.Provider>
  );
}
