import { Link } from "react-router-dom";

import Icon from "../ui/Icon.jsx";

/** Category listing card (port of FusionRender.categoryCard). Plans link to /subscription. */
export default function CategoryCard({ category, countLabel }) {
  const to = category.isPlan ? "/subscription" : `/products?category=${category.slug}`;
  return (
    <Link className={`category-card anim-fade-up bg-gradient-${category.gradient}`} to={to}>
      <Icon name={category.icon} className="category-card__icon" />
      <span className="category-card__count">{countLabel}</span>
      <h2 className="category-card__name">{category.name}</h2>
      <p className="category-card__desc">{category.desc}</p>
    </Link>
  );
}
