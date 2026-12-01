import { useState } from "react";
import { Link } from "react-router-dom";

import AuthLayout, { AuthHeader, GoogleButton } from "../components/layout/AuthLayout.jsx";
import { useDocumentTitle } from "../hooks/useDocumentTitle.js";
import { useToast } from "../hooks/useToast.js";

const LEAVES = [
  { top: "12%", left: "8%" },
  { top: "30%", right: "10%" },
  { bottom: "16%", left: "14%" },
  { bottom: "24%", right: "16%" },
];

/* Demo only: nothing is sent anywhere. */
export default function LoginPage() {
  useDocumentTitle("Login");
  const showToast = useToast();
  const [form, setForm] = useState({ email: "", password: "", remember: false });

  return (
    <AuthLayout headingId="login-heading" leaves={LEAVES}>
      <AuthHeader id="login-heading" title="Welcome Back" subtitle="Log in to continue your healthy journey." />

      <form
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          showToast("Login successful (demo)");
        }}
      >
        <div className="form-field">
          <label htmlFor="login-email">Email Address</label>
          <input
            type="email"
            id="login-email"
            name="email"
            placeholder="you@example.com"
            required
            autoComplete="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
        </div>
        <div className="form-field">
          <label htmlFor="login-password">Password</label>
          <input
            type="password"
            id="login-password"
            name="password"
            placeholder="Enter your password"
            required
            minLength={8}
            autoComplete="current-password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
        </div>
        <div className="flex flex--between mb-md" style={{ flexWrap: "wrap", gap: 8 }}>
          <label className="form-check">
            <input
              type="checkbox"
              name="remember-me"
              checked={form.remember}
              onChange={(e) => setForm({ ...form, remember: e.target.checked })}
            />
            Remember Me
          </label>
          <a
            href="#"
            style={{ fontSize: "var(--fs-sm)", color: "var(--color-secondary-dark)" }}
            onClick={(e) => {
              e.preventDefault();
              showToast("Password reset is a UI placeholder in this demo");
            }}
          >
            Forgot Password?
          </a>
        </div>
        <button type="submit" className="btn btn--primary btn--block btn--lg">
          Login
        </button>
      </form>

      <GoogleButton onClick={() => showToast("Google sign-in is a UI placeholder in this demo")} />

      <p className="text-center mt-md" style={{ fontSize: "var(--fs-sm)" }}>
        Don&rsquo;t have an account?{" "}
        <Link to="/signup" className="btn btn--outline btn--sm mt-sm" style={{ display: "inline-flex" }}>
          Create Account
        </Link>
      </p>
    </AuthLayout>
  );
}
