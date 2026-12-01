import { Link } from "react-router-dom";

/** Breadcrumb trail: items = [{ label, to? }]; the last item is the current page. */
export function Breadcrumb({ items, style }) {
  return (
    <nav className="breadcrumb" aria-label="Breadcrumb" style={style}>
      {items.map((item, i) => {
        const last = i === items.length - 1;
        return (
          <span key={item.label} style={{ display: "contents" }}>
            {last ? <span aria-current="page">{item.label}</span> : <Link to={item.to}>{item.label}</Link>}
            {!last && <span>/</span>}
          </span>
        );
      })}
    </nav>
  );
}

/** Banner hero used by Meals, Nutrition, Subscription and About: background image + glass text card. */
export function BannerHero({
  image,
  eyebrow,
  title,
  intro,
  breadcrumb,
  align = "center",
  tight = true,
  introWidth = "60ch",
}) {
  const centered = align === "center";
  return (
    <section
      className={`hero hero--banner ${tight ? "section--tight" : ""}`.trim()}
      aria-labelledby="page-heading"
      style={{ backgroundImage: `url('${image}')` }}
    >
      <div className="container anim-fade-up" style={{ position: "relative", zIndex: 1 }}>
        <div className={`hero__textcard ${centered ? "text-center" : "hero__textcard--left"}`}>
          {breadcrumb && <Breadcrumb items={breadcrumb} style={centered ? { justifyContent: "center" } : undefined} />}
          <p className="eyebrow">{eyebrow}</p>
          <h1 id="page-heading">{title}</h1>
          <p style={centered ? { maxWidth: introWidth, marginInline: "auto" } : { maxWidth: introWidth }}>{intro}</p>
        </div>
      </div>
    </section>
  );
}
