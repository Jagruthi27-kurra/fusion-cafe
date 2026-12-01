import { Link } from "react-router-dom";

import Icon from "../ui/Icon.jsx";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <span className="footer__brand-mark" aria-hidden="true">
            <Icon name="leaf" style={{ color: "#fff" }} />
          </span>
          <h4>FUSION</h4>
          <p>Premium healthy food delivery and nutrition tracking, crafted for a balanced lifestyle.</p>
          <div className="footer__socials">
            <a href="#" aria-label="FUSION Health Cafe on Instagram (@fusionhealthcafe)">
              <Icon name="instagram" className="icon--sm" />
            </a>
            <a href="#" aria-label="FUSION Health Cafe on Facebook (fusion_health_cafe)">
              <Icon name="facebook" className="icon--sm" />
            </a>
          </div>
        </div>
        <div>
          <h4>Quick Links</h4>
          <ul className="footer__links">
            <li>
              <Link to="/about">About Fusion</Link>
            </li>
            <li>
              <Link to="/about#journal">Blog</Link>
            </li>
            <li>
              <Link to="/subscription">Subscription</Link>
            </li>
            <li>
              <Link to="/profile">My Account</Link>
            </li>
          </ul>
        </div>
        <div>
          <h4>Healthy Categories</h4>
          <ul className="footer__links">
            <li>
              <Link to="/categories">Salads</Link>
            </li>
            <li>
              <Link to="/categories">Rice Bowls</Link>
            </li>
            <li>
              <Link to="/categories">Smoothies</Link>
            </li>
            <li>
              <Link to="/categories">Wraps</Link>
            </li>
          </ul>
        </div>
        <div>
          <h4>Customer Support</h4>
          <p>
            <Icon name="clock" className="icon--sm" /> Mon &ndash; Sun, 7am &ndash; 11pm
          </p>
          <p>
            <Icon name="phone" className="icon--sm" /> +91 98765 43210
          </p>
          <p>
            <Icon name="envelope" className="icon--sm" /> support@fusion.health
          </p>
        </div>
      </div>
      <div className="container footer__bottom">
        <p>&copy; 2026 FUSION. All rights reserved.</p>
        <p>
          Designed with <Icon name="leaf" className="icon--xs" style={{ color: "var(--color-secondary)" }} /> for a
          healthier tomorrow.
        </p>
      </div>
    </footer>
  );
}
