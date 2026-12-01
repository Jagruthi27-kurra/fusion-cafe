import { Link } from "react-router-dom";

import Icon from "../ui/Icon.jsx";

/** Subscription plan card. Pass `to` for a link CTA (home page) or `onChoose` for a button (subscription page). */
export default function PlanCard({ plan, compact = false, to, onChoose }) {
  const featured = plan.featured;
  const ctaClass = `btn ${featured ? "btn--accent" : "btn--outline"} btn--block`;

  return (
    <div className={`plan-card ${featured ? "plan-card--featured" : ""}`.trim()}>
      {featured && <span className="plan-card__badge">Suggested</span>}
      <div
        className={`icon-badge ${featured ? "icon-badge--glass" : `icon-badge--${plan.badge}`} ${compact ? "icon-badge--sm" : ""} mb-sm`}
        style={featured ? { background: "rgba(255,255,255,0.2)", color: "#fff" } : undefined}
      >
        <Icon name={plan.icon} />
      </div>
      <h3>{plan.name}</h3>
      {plan.tiers ? (
        <div className="plan-card__tiers">
          {plan.tiers.map((tier) => (
            <div
              key={tier.label}
              className={`plan-card__tier ${tier.suggested ? "plan-card__tier--suggested" : ""}`.trim()}
            >
              <span>{tier.label}</span>
              <strong>
                {tier.price}
                <small>{tier.period}</small>
              </strong>
            </div>
          ))}
        </div>
      ) : (
        <p className="plan-card__price">
          {plan.price} <span>{plan.period}</span>
        </p>
      )}
      <p className="plan-card__permeal">{plan.perMeal}</p>
      <ul className="plan-card__features">
        {plan.features.map((feature) => (
          <li key={feature}>
            <Icon name="check" className="icon--sm" /> {feature}
          </li>
        ))}
      </ul>
      {to ? (
        <Link to={to} className={ctaClass}>
          Choose Plan
        </Link>
      ) : (
        <button type="button" className={ctaClass} onClick={() => onChoose?.(plan)}>
          Choose Plan
        </button>
      )}
    </div>
  );
}
