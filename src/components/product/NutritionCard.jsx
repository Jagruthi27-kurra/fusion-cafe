import Icon from "../ui/Icon.jsx";
import MacroBars from "./MacroBars.jsx";
import { Badges } from "./productParts.jsx";

/** Nutrition explorer card (port of FusionRender.nutritionCard). */
export default function NutritionCard({ product }) {
  return (
    <article className="nutrition-card anim-fade-up">
      <div className="flex flex--between">
        <div className={`icon-badge icon-badge--sm icon-badge--${product.gradient}`}>
          <Icon name={product.icon} />
        </div>
        <Badges badges={product.badges} />
      </div>
      <h3 style={{ fontSize: "var(--fs-md)" }}>{product.name}</h3>
      <span className="tag">{product.category}</span>
      <MacroBars product={product} />
      <div className="product-card__meta">
        <span>{product.calories} kcal</span>
        <span>Sugar: {product.sugar}g</span>
      </div>
    </article>
  );
}
