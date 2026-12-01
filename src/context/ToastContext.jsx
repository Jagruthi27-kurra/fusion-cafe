import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { ToastContext } from "./contextObjects.js";

const VISIBLE_MS = 2200;

/* Same look as the old site's single toast (js/main.js): one pill at the
   bottom centre, replaced by the next message. The live region is always
   mounted so screen readers announce every message. */
const baseStyle = {
  position: "fixed",
  bottom: 24,
  left: "50%",
  background: "var(--gradient-primary)",
  color: "#fff",
  padding: "0.85rem 1.6rem",
  borderRadius: "var(--radius-full)",
  boxShadow: "var(--shadow-lg)",
  zIndex: 2000,
  fontSize: "0.9rem",
  fontWeight: 600,
  transition: "transform 0.4s cubic-bezier(.22,1,.36,1)",
  pointerEvents: "none",
};

export function ToastProvider({ children }) {
  const [toast, setToast] = useState({ message: "", visible: false, id: 0 });
  const timer = useRef(null);

  const showToast = useCallback((message) => {
    setToast((current) => ({ message, visible: true, id: current.id + 1 }));
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast((current) => ({ ...current, visible: false })), VISIBLE_MS);
  }, []);

  useEffect(() => () => clearTimeout(timer.current), []);

  const value = useMemo(() => ({ showToast }), [showToast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        id="fusion-toast"
        role="status"
        aria-live="polite"
        style={{
          ...baseStyle,
          transform: `translateX(-50%) translateY(${toast.visible ? "0" : "calc(100% + 40px)"})`,
        }}
      >
        <span key={toast.id}>{toast.message}</span>
      </div>
    </ToastContext.Provider>
  );
}
