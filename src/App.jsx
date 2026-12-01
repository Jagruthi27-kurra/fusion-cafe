import { lazy } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Layout from "./components/layout/Layout.jsx";
import LegacyRedirect from "./components/layout/LegacyRedirect.jsx";
import { CartProvider } from "./context/CartContext.jsx";
import { ThemeProvider } from "./context/ThemeContext.jsx";
import { ToastProvider } from "./context/ToastContext.jsx";

const HomePage = lazy(() => import("./pages/HomePage.jsx"));
const AboutPage = lazy(() => import("./pages/AboutPage.jsx"));
const CategoriesPage = lazy(() => import("./pages/CategoriesPage.jsx"));
const ProductsPage = lazy(() => import("./pages/ProductsPage.jsx"));
const MealDetailsPage = lazy(() => import("./pages/MealDetailsPage.jsx"));
const NutritionPage = lazy(() => import("./pages/NutritionPage.jsx"));
const SubscriptionPage = lazy(() => import("./pages/SubscriptionPage.jsx"));
const CartPage = lazy(() => import("./pages/CartPage.jsx"));
const ProfilePage = lazy(() => import("./pages/ProfilePage.jsx"));
const LoginPage = lazy(() => import("./pages/LoginPage.jsx"));
const SignupPage = lazy(() => import("./pages/SignupPage.jsx"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage.jsx"));

/* Old vanilla-site URLs → new routes, so existing links and bookmarks keep working.
   singlepage.html?id=X is special-cased in LegacyRedirect (→ /meals/X). */
const LEGACY_PATHS = {
  "/index.html": "/",
  "/about.html": "/about",
  "/categories.html": "/categories",
  "/products.html": "/products",
  "/singlepage.html": "/meals",
  "/nutrition.html": "/nutrition",
  "/subscription.html": "/subscription",
  "/cart.html": "/cart",
  "/profile.html": "/profile",
  "/login.html": "/login",
  "/signup.html": "/signup",
};

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: "/", element: <HomePage /> },
      { path: "/about", element: <AboutPage /> },
      { path: "/categories", element: <CategoriesPage /> },
      { path: "/products", element: <ProductsPage /> },
      { path: "/meals/:id", element: <MealDetailsPage /> },
      { path: "/nutrition", element: <NutritionPage /> },
      { path: "/subscription", element: <SubscriptionPage /> },
      { path: "/cart", element: <CartPage /> },
      { path: "/profile", element: <ProfilePage /> },
      { path: "/login", element: <LoginPage /> },
      { path: "/signup", element: <SignupPage /> },
      ...Object.entries(LEGACY_PATHS).map(([from, to]) => ({
        path: from,
        element: <LegacyRedirect to={to} />,
      })),
      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);

export default function App() {
  return (
    <ThemeProvider>
      <CartProvider>
        <ToastProvider>
          <RouterProvider router={router} />
        </ToastProvider>
      </CartProvider>
    </ThemeProvider>
  );
}
