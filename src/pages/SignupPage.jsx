import { useState } from "react";
import { Link } from "react-router-dom";

import AuthLayout, { AuthHeader, GoogleButton } from "../components/layout/AuthLayout.jsx";
import { useDocumentTitle } from "../hooks/useDocumentTitle.js";
import { useToast } from "../hooks/useToast.js";

const LEAVES = [
  { top: "10%", left: "8%" },
  { top: "20%", right: "10%" },
  { bottom: "12%", left: "12%" },
];

const EMPTY = { name: "", email: "", phone: "", password: "", confirm: "", terms: false };

/* Demo only: checks that the passwords match, then shows a toast. Nothing is sent anywhere. */
export default function SignupPage() {
  useDocumentTitle("Sign Up");
  const showToast = useToast();
  const [form, setForm] = useState(EMPTY);
  const mismatch = form.confirm !== "" && form.password !== form.confirm;

  const text = (key) => ({ value: form[key], onChange: (e) => setForm({ ...form, [key]: e.target.value }) });

  function handleSubmit(e) {
    e.preventDefault();
    if (form.password !== form.confirm) {
      showToast("Passwords do not match");
      return;
    }
    showToast("Account created (demo)");
  }

  return (
    <AuthLayout
      headingId="signup-heading"
      leaves={LEAVES}
      sectionStyle={{ paddingBlock: "var(--space-xl)" }}
      panelStyle={{ maxWidth: 520 }}
    >
      <AuthHeader
        id="signup-heading"
        title="Create Your Account"
        subtitle="Join 40,000+ members living the FUSION way."
      />

      <form noValidate onSubmit={handleSubmit}>
        <div className="form-field">
          <label htmlFor="signup-name">Full Name</label>
          <input
            type="text"
            id="signup-name"
            name="full-name"
            placeholder="Your full name"
            required
            autoComplete="name"
            {...text("name")}
          />
        </div>
        <div className="form-row">
          <div className="form-field">
            <label htmlFor="signup-email">Email Address</label>
            <input
              type="email"
              id="signup-email"
              name="email"
              placeholder="you@example.com"
              required
              autoComplete="email"
              {...text("email")}
            />
          </div>
          <div className="form-field">
            <label htmlFor="signup-phone">Phone Number</label>
            <input
              type="tel"
              id="signup-phone"
              name="phone"
              placeholder="+91 98765 43210"
              required
              autoComplete="tel"
              pattern="[0-9+ ]{10,15}"
              {...text("phone")}
            />
          </div>
        </div>
        <div className="form-row">
          <div className="form-field">
            <label htmlFor="signup-password">Password</label>
            <input
              type="password"
              id="signup-password"
              name="password"
              placeholder="Create a password"
              required
              minLength={8}
              autoComplete="new-password"
              {...text("password")}
            />
          </div>
          <div className="form-field">
            <label htmlFor="signup-confirm-password">Confirm Password</label>
            <input
              type="password"
              id="signup-confirm-password"
              name="confirm-password"
              placeholder="Re-enter password"
              required
              minLength={8}
              autoComplete="new-password"
              aria-invalid={mismatch || undefined}
              aria-describedby={mismatch ? "signup-password-error" : undefined}
              {...text("confirm")}
            />
            {mismatch && (
              <span id="signup-password-error" style={{ fontSize: "var(--fs-xs)", color: "var(--color-danger)" }}>
                Passwords do not match
              </span>
            )}
          </div>
        </div>
        <label className="form-check mb-md">
          <input
            type="checkbox"
            name="terms"
            required
            checked={form.terms}
            onChange={(e) => setForm({ ...form, terms: e.target.checked })}
          />
          I agree to the{" "}
          <a href="#" style={{ color: "var(--color-secondary-dark)" }} onClick={(e) => e.preventDefault()}>
            Terms &amp; Conditions
          </a>
        </label>
        <button type="submit" className="btn btn--primary btn--block btn--lg">
          Register
        </button>
      </form>

      <GoogleButton onClick={() => showToast("Google sign-in is a UI placeholder in this demo")} />

      <p className="text-center mt-md" style={{ fontSize: "var(--fs-sm)" }}>
        Already have an account?{" "}
        <Link to="/login" className="btn btn--outline btn--sm mt-sm" style={{ display: "inline-flex" }}>
          Login
        </Link>
      </p>
    </AuthLayout>
  );
}
