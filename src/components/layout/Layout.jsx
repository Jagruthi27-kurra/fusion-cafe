import { Suspense, useEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";

import { QuickViewProvider } from "../../context/QuickViewContext.jsx";
import { useReveal } from "../../hooks/useReveal.js";
import Footer from "./Footer.jsx";
import Navbar from "./Navbar.jsx";
import PromoBar from "./PromoBar.jsx";

const HASH_WAIT_MS = 3000;

/* Scroll to top on route change — but not when only the query string changes
   (products filters) — and honour #hash links like /about#journal. Pages are
   lazy-loaded, so the hash target may appear a little after navigation. */
function useScrollOnNavigate() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return undefined;
    }

    const id = decodeURIComponent(hash.slice(1));
    const started = Date.now();
    let timer;
    function tryScroll() {
      const target = document.getElementById(id);
      if (target) target.scrollIntoView();
      else if (Date.now() - started < HASH_WAIT_MS) timer = setTimeout(tryScroll, 100);
    }
    tryScroll();
    return () => clearTimeout(timer);
  }, [pathname, hash]);
}

function PageFallback() {
  return (
    <section className="container" role="status" aria-live="polite">
      <p className="text-center">Loading…</p>
    </section>
  );
}

export default function Layout() {
  const mainRef = useRef(null);
  useScrollOnNavigate();
  useReveal(mainRef);

  return (
    <QuickViewProvider>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>
      <PromoBar />
      <Navbar />
      <main id="main" ref={mainRef}>
        <Suspense fallback={<PageFallback />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <a href="#main" className="back-to-top" aria-label="Back to top">
        ↑
      </a>
    </QuickViewProvider>
  );
}
