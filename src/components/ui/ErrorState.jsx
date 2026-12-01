import { API_BASE } from "../../api/fusionApi.js";
import Icon from "./Icon.jsx";

const UNREACHABLE_MESSAGE =
  "Couldn't reach the FUSION API. Make sure the server is running (cd server && npm start) " +
  "and reachable at the address set in VITE_FUSION_API_BASE, then try again.";

/** Shown instead of an empty grid when a request fails. Always offers Retry when given `onRetry`. */
export default function ErrorState({ error, message, onRetry }) {
  const text = message ?? UNREACHABLE_MESSAGE;

  return (
    <div
      className="text-center"
      role="alert"
      style={{ padding: "var(--space-2xl) var(--space-md)", gridColumn: "1 / -1" }}
    >
      <div className="icon-badge icon-badge--glass icon-badge--lg" style={{ marginInline: "auto" }}>
        <Icon name="close" className="icon--lg" />
      </div>
      <p className="mt-md">{text}</p>
      {error && !message && (
        <p className="mt-sm" style={{ fontSize: "var(--fs-sm)", color: "var(--color-text-muted)" }}>
          {error.message} ({API_BASE})
        </p>
      )}
      {onRetry && (
        <button type="button" className="btn btn--primary mt-sm" onClick={onRetry}>
          Retry
        </button>
      )}
    </div>
  );
}
