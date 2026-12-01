import { useEffect } from "react";

const SELECTOR = ".reveal, .reveal-stagger";
const BOTTOM_OFFSET = 60; // matches the observer's rootMargin

/**
 * Scroll-reveal for everything inside `rootRef` (port of initScrollReveal):
 * adds `is-visible` to .reveal / .reveal-stagger elements as they scroll
 * into view. A MutationObserver picks up elements rendered later (new
 * routes, data that arrives after loading).
 *
 * The IntersectionObserver only fires when an element crosses into view, so
 * a jump past it (End key, back-to-top, #hash link) would leave it hidden
 * for good; a throttled scroll check reveals anything already scrolled past.
 * With reduced motion, or without IntersectionObserver, everything is shown
 * immediately.
 */
export function useReveal(rootRef) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const supported = !reduceMotion && "IntersectionObserver" in window;
    const pending = new Set();
    const seen = new WeakSet();

    function reveal(el) {
      el.classList.add("is-visible");
      pending.delete(el);
      io?.unobserve(el);
    }

    const io = supported
      ? new IntersectionObserver(
          (entries) => entries.forEach((entry) => entry.isIntersecting && reveal(entry.target)),
          { threshold: 0.15, rootMargin: `0px 0px -${BOTTOM_OFFSET}px 0px` },
        )
      : null;

    function scan() {
      root.querySelectorAll(SELECTOR).forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        if (!io) {
          el.classList.add("is-visible");
          return;
        }
        pending.add(el);
        io.observe(el);
      });
    }

    let frame = 0;
    function onScroll() {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const limit = window.innerHeight - BOTTOM_OFFSET;
        pending.forEach((el) => {
          if (!el.isConnected) pending.delete(el);
          else if (el.getBoundingClientRect().top < limit) reveal(el);
        });
      });
    }

    scan();
    const mo = new MutationObserver(scan);
    mo.observe(root, { childList: true, subtree: true });
    if (io) window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      mo.disconnect();
      io?.disconnect();
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [rootRef]);
}
