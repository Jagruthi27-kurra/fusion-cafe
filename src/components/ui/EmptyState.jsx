import { Link } from "react-router-dom";

import Icon from "./Icon.jsx";

/** Empty-state block for a cart / grid with nothing to show (port of FusionRender.emptyState). */
export default function EmptyState({ message, ctaTo, ctaLabel = "Continue", icon = "cart", children }) {
  return (
    <div className="text-center" style={{ padding: "var(--space-2xl) var(--space-md)", gridColumn: "1 / -1" }}>
      <div className="icon-badge icon-badge--glass icon-badge--lg" style={{ marginInline: "auto" }}>
        <Icon name={icon} className="icon--lg" />
      </div>
      <p className="mt-md">{message}</p>
      {ctaTo && (
        <Link to={ctaTo} className="btn btn--primary mt-sm">
          {ctaLabel}
        </Link>
      )}
      {children}
    </div>
  );
}
