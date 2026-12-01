import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

import { BannerHero } from "../components/layout/PageHero.jsx";
import PlanCard from "../components/plans/PlanCard.jsx";
import { SUBSCRIPTION_PLANS } from "../data/plans.js";
import { useDocumentTitle } from "../hooks/useDocumentTitle.js";
import { useToast } from "../hooks/useToast.js";

export default function SubscriptionPage() {
  useDocumentTitle("Subscription Plans");
  const navigate = useNavigate();
  const showToast = useToast();
  const redirectTimer = useRef(null);

  useEffect(() => () => clearTimeout(redirectTimer.current), []);

  function choosePlan() {
    showToast("Plan selected — redirecting to signup");
    clearTimeout(redirectTimer.current);
    redirectTimer.current = setTimeout(() => navigate("/signup"), 900);
  }

  return (
    <>
      <BannerHero
        image="/images/subscriptionbanner.png"
        align="left"
        introWidth="42ch"
        breadcrumb={[{ label: "Home", to: "/" }, { label: "Subscription" }]}
        eyebrow="Consistency Made Easy"
        title="Subscription Plans"
        intro="Healthy eating on autopilot — pick the plan that fits your lifestyle and goals."
      />

      <section aria-label="Subscription plan options">
        <div className="container">
          <div className="grid grid--3 reveal-stagger">
            {SUBSCRIPTION_PLANS.map((plan) => (
              <PlanCard key={plan.id} plan={plan} onChoose={choosePlan} />
            ))}
          </div>
        </div>
      </section>

      <section className="section--alt" aria-labelledby="compare-heading">
        <div className="container">
          <div className="section-heading reveal">
            <p className="eyebrow">Compare</p>
            <h2 id="compare-heading">Plan Comparison</h2>
          </div>
          <div style={{ overflowX: "auto" }}>
            <table className="compare-table">
              <caption className="visually-hidden">
                Comparison of Weekly, Monthly and Diamond subscription plans
              </caption>
              <thead>
                <tr>
                  <th scope="col">Feature</th>
                  <th scope="col">Weekly</th>
                  <th scope="col">Monthly</th>
                  <th scope="col">Diamond</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>2 Times a Day</td>
                  <td>₹2,249/week (₹160/meal)</td>
                  <td>₹8,369/month (₹150/meal)</td>
                  <td rowSpan={2}>₹13,999/month flat</td>
                </tr>
                <tr>
                  <td>3 Times a Day</td>
                  <td>₹3,249/week (₹155/meal)</td>
                  <td>₹10,499/month (₹130/meal) — Suggested</td>
                </tr>
                <tr>
                  <td>Diet Plan</td>
                  <td>Free, per your requirements</td>
                  <td>Free nutritionist consultation + diet plan</td>
                  <td>Free nutritionist consultation + diet plan</td>
                </tr>
                <tr>
                  <td>Time Schedule</td>
                  <td>Fully customizable</td>
                  <td>Fully customizable</td>
                  <td>Fully customizable</td>
                </tr>
                <tr>
                  <td>Menu Access</td>
                  <td>Salads, ricebowls, sandwiches, wraps, pancakes, smoothies, healthy desserts</td>
                  <td>+ Stuffed parathas &amp; ice creams</td>
                  <td>Full menu, all categories</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
