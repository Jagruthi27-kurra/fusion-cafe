/* ==========================================================================
   FUSION API — Express server
   Serves the FUSION Health Cafe product catalogue over HTTP so the frontend
   (js/api.js) has a real backend to call instead of an in-memory mock array.
   ========================================================================== */

"use strict";

const express = require("express");
const cors = require("cors");
const { PRODUCTS, CATEGORIES, DEFAULT_CUSTOMIZATIONS, sortProducts } = require("./data/products");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

function filterProducts(products, { category, q } = {}) {
  let result = products;
  if (category && category !== "all") {
    result = result.filter((item) => item.categorySlug === category);
  }
  if (q) {
    const query = q.trim().toLowerCase();
    if (query) {
      result = result.filter((item) =>
        item.name.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query)
      );
    }
  }
  return result;
}

/* GET /api/products?category=&q=&sort= */
app.get("/api/products", (req, res) => {
  const { category, q, sort } = req.query;
  let result = filterProducts(PRODUCTS, { category, q });
  if (sort) result = sortProducts(result, sort);
  res.json(result);
});

/* GET /api/products/:id */
app.get("/api/products/:id", (req, res) => {
  const product = PRODUCTS.find((item) => item.id === req.params.id);
  if (!product) return res.status(404).json({ error: "Product not found" });
  res.json(product);
});

/* GET /api/products/:id/related?limit=4 */
app.get("/api/products/:id/related", (req, res) => {
  const { id } = req.params;
  const limit = parseInt(req.query.limit, 10) || 4;
  const current = PRODUCTS.find((item) => item.id === id);

  let pool = PRODUCTS.filter((item) => item.id !== id && (!current || item.categorySlug === current.categorySlug));
  if (pool.length < limit) {
    const rest = PRODUCTS.filter((item) => item.id !== id && !pool.includes(item));
    pool = pool.concat(rest);
  }
  res.json(pool.slice(0, limit));
});

/* GET /api/categories */
app.get("/api/categories", (req, res) => {
  res.json(CATEGORIES);
});

/* GET /api/categories/:slug — single category's own metadata */
app.get("/api/categories/:slug", (req, res) => {
  const category = CATEGORIES.find((item) => item.slug === req.params.slug);
  if (!category) return res.status(404).json({ error: "Category not found" });
  res.json(category);
});

/* GET /api/categories/:slug/products?q=&sort= — category-scoped product list */
app.get("/api/categories/:slug/products", (req, res) => {
  const category = CATEGORIES.find((item) => item.slug === req.params.slug);
  if (!category) return res.status(404).json({ error: "Category not found" });

  const { q, sort } = req.query;
  let result = filterProducts(PRODUCTS, { category: req.params.slug, q });
  if (sort) result = sortProducts(result, sort);
  res.json(result);
});

/* GET /api/customizations */
app.get("/api/customizations", (req, res) => {
  res.json(DEFAULT_CUSTOMIZATIONS);
});

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", products: PRODUCTS.length, categories: CATEGORIES.length });
});

app.use((req, res) => {
  res.status(404).json({ error: "Not found" });
});

app.listen(PORT, () => {
  console.log(`FUSION API listening on port ${PORT}`);
});

module.exports = app;
