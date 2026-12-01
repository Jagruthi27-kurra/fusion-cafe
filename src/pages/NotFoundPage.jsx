import { Link } from "react-router-dom";

import Icon from "../components/ui/Icon.jsx";
import { useDocumentTitle } from "../hooks/useDocumentTitle.js";

export default function NotFoundPage() {
  useDocumentTitle("Page Not Found");

  return (
    <section className="hero section--tight" aria-labelledby="page-heading">
      <div className="organic-shape organic-shape--blob-1" aria-hidden="true"></div>
      <div className="container text-center anim-fade-up" style={{ position: "relative", zIndex: 1 }}>
        <span className="icon-badge icon-badge--lg" style={{ marginInline: "auto" }}>
          <Icon name="leaf" className="icon--lg" />
        </span>
        <p className="eyebrow mt-md">404</p>
        <h1 id="page-heading">Page Not Found</h1>
        <p style={{ maxWidth: "50ch", marginInline: "auto" }}>
          The page you&rsquo;re looking for doesn&rsquo;t exist or has moved. Let&rsquo;s get you back to something
          healthy.
        </p>
        <div className="hero__actions" style={{ justifyContent: "center" }}>
          <Link to="/" className="btn btn--primary">
            Go Home
          </Link>
          <Link to="/products" className="btn btn--outline">
            Browse Meals
          </Link>
        </div>
      </div>
    </section>
  );
}
