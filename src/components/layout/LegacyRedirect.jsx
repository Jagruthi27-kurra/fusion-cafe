import { Navigate, useLocation } from "react-router-dom";

/** Redirects an old *.html URL to its new route, keeping the query string
 *  (e.g. products.html?category=wraps → /products?category=wraps).
 *  singlepage.html?id=X becomes /meals/X. */
export default function LegacyRedirect({ to }) {
  const { search, hash } = useLocation();

  if (to === "/meals") {
    const id = new URLSearchParams(search).get("id");
    return <Navigate to={id ? `/meals/${encodeURIComponent(id)}` : "/products"} replace />;
  }

  return <Navigate to={`${to}${search}${hash}`} replace />;
}
