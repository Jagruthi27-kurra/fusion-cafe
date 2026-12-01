import Icon from "../ui/Icon.jsx";

/** Shared backdrop for the login and signup pages: organic blobs + floating leaves around a form panel. */
export default function AuthLayout({ headingId, leaves, sectionStyle, panelStyle, children }) {
  return (
    <section
      className="hero"
      style={{
        minHeight: "calc(100vh - var(--header-height))",
        display: "flex",
        alignItems: "center",
        ...sectionStyle,
      }}
      aria-labelledby={headingId}
    >
      <div className="organic-shape organic-shape--blob-1" aria-hidden="true"></div>
      <div className="organic-shape organic-shape--blob-2" aria-hidden="true"></div>
      {leaves.map((position, i) => (
        <span
          key={i}
          className="floating-icon anim-float"
          style={{
            ...position,
            color: i % 2 === 0 ? "var(--color-secondary)" : "var(--color-secondary-dark)",
          }}
          aria-hidden="true"
        >
          <Icon name="leaf-small" className="icon--lg" />
        </span>
      ))}

      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <div className="form-panel anim-zoom-in" style={panelStyle}>
          {children}
        </div>
      </div>
    </section>
  );
}

export function AuthHeader({ id, title, subtitle }) {
  return (
    <div className="text-center mb-md">
      <span className="icon-badge" style={{ marginInline: "auto" }}>
        <Icon name="leaf" />
      </span>
      <h1 id={id} className="mt-sm" style={{ fontSize: "var(--fs-xl)" }}>
        {title}
      </h1>
      <p>{subtitle}</p>
    </div>
  );
}

export function GoogleButton({ onClick }) {
  return (
    <>
      <div className="form-divider">or continue with</div>
      <button type="button" className="social-btn" onClick={onClick}>
        <Icon name="google" className="icon--sm" /> Continue with Google
      </button>
    </>
  );
}
