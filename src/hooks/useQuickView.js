import { useContext } from "react";

import { QuickViewContext } from "../context/contextObjects.js";

/** Returns openQuickView(product). */
export function useQuickView() {
  const ctx = useContext(QuickViewContext);
  if (!ctx) throw new Error("useQuickView must be used inside <QuickViewProvider>");
  return ctx.openQuickView;
}
