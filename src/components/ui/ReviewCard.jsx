import Icon from "./Icon.jsx";

/** Customer testimonial card. `stars="icons"` shows sprite stars + quote mark (home page);
 *  otherwise the plain ★★★★★ text used on the about page. */
export default function ReviewCard({ quote, name, city, stars = "text" }) {
  return (
    <article className="review-card">
      {stars === "icons" && <Icon name="quote" className="icon--lg" style={{ color: "var(--color-border-strong)" }} />}
      <span className="rating" aria-label="Rated 5 out of 5">
        {stars === "icons"
          ? Array.from({ length: 5 }, (_, i) => <Icon key={i} name="star" className="icon--xs icon--filled" />)
          : "★★★★★"}
      </span>
      <p className="review-card__quote">&ldquo;{quote}&rdquo;</p>
      <div className="review-card__person">
        <div className="icon-badge icon-badge--sm icon-badge--glass">
          <Icon name="user" />
        </div>
        <div>
          <strong>{name}</strong>
          <span>{city}</span>
        </div>
      </div>
    </article>
  );
}
