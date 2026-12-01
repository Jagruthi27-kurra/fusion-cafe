import { useState } from "react";

import { useToast } from "../../hooks/useToast.js";

/** Demo newsletter signup: shows a toast and sends nothing. */
export default function NewsletterForm() {
  const showToast = useToast();
  const [email, setEmail] = useState("");

  return (
    <form
      className="newsletter-form"
      onSubmit={(e) => {
        e.preventDefault();
        showToast("Subscribed! Check your inbox for healthy recipes.");
        setEmail("");
      }}
    >
      <label htmlFor="newsletter-email" className="visually-hidden">
        Email address
      </label>
      <input
        type="email"
        id="newsletter-email"
        name="newsletter-email"
        placeholder="Enter your email"
        required
        autoComplete="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <button type="submit" className="btn btn--accent">
        Subscribe
      </button>
    </form>
  );
}
