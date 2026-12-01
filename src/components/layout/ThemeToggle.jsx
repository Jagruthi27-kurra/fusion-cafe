import { useTheme } from "../../hooks/useTheme.js";
import Icon from "../ui/Icon.jsx";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      className="navbar__icon-btn theme-toggle"
      aria-pressed={isDark}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={toggleTheme}
    >
      <Icon name="moon" className="icon--moon" />
      <Icon name="sun" className="icon--sun" />
    </button>
  );
}
