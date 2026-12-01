import Icon from "../ui/Icon.jsx";

const BADGE_LABELS = { healthy: "Healthy", new: "New", sale: "Sale" };

export function Badges({ badges }) {
  return (badges ?? []).map((badge) => (
    <span key={badge} className={`badge badge--${badge}`}>
      {BADGE_LABELS[badge] ?? badge}
    </span>
  ));
}

/** ₹price, with the old price struck through and a "Save x%" tag when oldPrice is set. */
export function Price({ product, style }) {
  return (
    <span className="product-card__price" style={style}>
      ₹{product.price}
      {product.oldPrice ? (
        <>
          {" "}
          <small aria-label={`was ₹${product.oldPrice}`}>₹{product.oldPrice}</small>
          <span className="product-card__save">Save {Math.round((1 - product.price / product.oldPrice) * 100)}%</span>
        </>
      ) : null}
    </span>
  );
}

/** Card media: the photo (image1, cross-fading to image2 on hover/focus via CSS) or,
 *  for products without photos, the gradient icon banner. */
export function ProductMedia({ product }) {
  if (product.image1) {
    return (
      <div
        className="product-card__photo"
        role="img"
        aria-label={product.name}
        style={{
          "--product-img-1": `url('${product.image1}')`,
          "--product-img-2": `url('${product.image2 || product.image1}')`,
        }}
      />
    );
  }
  return <IconBanner product={product} />;
}

export function IconBanner({ product, className = "", style }) {
  return (
    <div className={`icon-banner icon-banner--${product.gradient} ${className}`.trim()} style={style}>
      <Icon name={product.icon} className="icon--xl" />
    </div>
  );
}

/** Small thumbnail for cart lines — photo when available, icon badge otherwise. */
export function ProductThumb({ product }) {
  if (product.image1) {
    return (
      <div
        className="icon-badge icon-badge--photo"
        style={{ backgroundImage: `url('${product.image1}')` }}
        role="img"
        aria-label={product.name}
      />
    );
  }
  return (
    <div className={`icon-badge icon-badge--${product.gradient}`}>
      <Icon name={product.icon} className="icon--lg" />
    </div>
  );
}

/** ★ 4.7 (96) — pass `suffix` to change the count text, e.g. " reviews". */
export function Rating({ rating, count, suffix = "" }) {
  return (
    <span className="rating">
      <Icon name="star" className="icon--xs icon--filled" /> {rating}{" "}
      <span className="rating__count">
        ({count}
        {suffix})
      </span>
    </span>
  );
}
