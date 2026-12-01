import { createContext } from "react";

/* Context objects live apart from their providers so each provider file only
   exports components (keeps React Fast Refresh working). */
export const ThemeContext = createContext(null);
export const CartContext = createContext(null);
export const ToastContext = createContext(null);
export const QuickViewContext = createContext(null);
