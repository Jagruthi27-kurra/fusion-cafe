/* Subscription plan content, copied from the old index.html (home: shorter
   feature lists) and subscription.html (full feature lists). */

const WEEKLY = {
  id: "weekly",
  name: "Weekly Subscription",
  icon: "calendar",
  badge: "grape",
  tiers: [
    { label: "2 Times a Day", price: "₹2,249", period: "/week" },
    { label: "3 Times a Day", price: "₹3,249", period: "/week" },
  ],
  perMeal: "As low as ₹155 per meal",
};

const MONTHLY = {
  id: "monthly",
  name: "Monthly Subscription",
  icon: "calendar-range",
  featured: true,
  tiers: [
    { label: "2 Times a Day", price: "₹8,369", period: "/month" },
    { label: "3 Times a Day", price: "₹10,499", period: "/month", suggested: true },
  ],
  perMeal: "As low as ₹130 per meal",
};

const DIAMOND = {
  id: "diamond",
  name: "Diamond Subscription",
  icon: "diamond",
  badge: "mint",
  price: "₹13,999",
  period: "/ month",
  perMeal: "Our most complete monthly experience",
};

export const HOME_PLANS = [
  { ...WEEKLY, features: ["Free diet plan", "Customizable time schedule"] },
  { ...MONTHLY, features: ["Free nutritionist consultation + diet plan", "Customizable time schedule"] },
  { ...DIAMOND, features: ["Free nutritionist consultation + diet plan", "Full menu access, all categories"] },
];

export const SUBSCRIPTION_PLANS = [
  {
    ...WEEKLY,
    features: [
      "Free diet plan for your requirements",
      "Fully customizable time schedule",
      "Salads, ricebowls, sandwiches, wraps, pancakes, smoothies & healthy desserts",
    ],
  },
  {
    ...MONTHLY,
    features: [
      "Free nutritionist consultation + diet plan",
      "Fully customizable time schedule",
      "Salads, ricebowls, stuffed parathas, ice creams, sandwiches, wraps, pancakes, smoothies & healthy desserts",
    ],
  },
  {
    ...DIAMOND,
    features: [
      "Free nutritionist consultation + diet plan",
      "Fully customizable time schedule",
      "Full menu access — including stuffed parathas & ice creams",
    ],
  },
];
