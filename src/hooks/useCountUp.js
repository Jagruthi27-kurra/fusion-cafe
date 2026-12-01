import { useEffect, useRef, useState } from "react";

const DURATION = 1500;

function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Counts from 0 to `target` (ease-out cubic, 1.5s) once the element is 40%
 * visible — port of initStatCounters. Returns [ref, currentValue].
 * With reduced motion the final value is shown straight away.
 */
export function useCountUp(target) {
  const ref = useRef(null);
  const [value, setValue] = useState(() => (prefersReducedMotion() ? target : 0));

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return undefined;

    let frame;
    function animate() {
      let start = null;
      function step(timestamp) {
        if (start === null) start = timestamp;
        const progress = Math.min((timestamp - start) / DURATION, 1);
        setValue(target * (1 - Math.pow(1 - progress, 3)));
        if (progress < 1) frame = requestAnimationFrame(step);
      }
      frame = requestAnimationFrame(step);
    }

    if (!("IntersectionObserver" in window)) {
      animate();
      return () => cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          observer.disconnect();
          animate();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [target]);

  return [ref, value];
}
