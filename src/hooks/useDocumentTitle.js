import { useEffect } from "react";

const SUFFIX = "FUSION — A Healthy Lifestyle";

/** Sets document.title to "<title> | FUSION — A Healthy Lifestyle" (matching the old pages).
 *  Pass `{ raw: true }` to use the title exactly as given. */
export function useDocumentTitle(title, { raw = false } = {}) {
  useEffect(() => {
    if (!title) return;
    document.title = raw ? title : `${title} | ${SUFFIX}`;
  }, [title, raw]);
}
