import { Link } from "react-router-dom";

/* Below 768px the dropdown panels are hidden by CSS (responsive.css), so the
   trigger link should just navigate there. Above it, a click toggles the panel
   (tap-to-open fallback for touch devices — hover/focus-within open it via CSS). */
const DESKTOP_QUERY = "(min-width: 768px)";

/** Extra props (id, aria-label, aria-current…) go on the trigger link. */
export default function NavDropdown({
  to,
  className = "",
  triggerClassName,
  isOpen,
  onToggle,
  trigger,
  children,
  ...linkProps
}) {
  function handleClick(e) {
    if (!window.matchMedia(DESKTOP_QUERY).matches) return;
    e.preventDefault();
    onToggle();
  }

  return (
    <div className={`navbar__dropdown ${className} ${isOpen ? "is-open" : ""}`.trim()}>
      <Link
        to={to}
        className={triggerClassName}
        aria-haspopup="true"
        aria-expanded={isOpen}
        onClick={handleClick}
        {...linkProps}
      >
        {trigger}
      </Link>
      {children}
    </div>
  );
}
