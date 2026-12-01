/* ==========================================================================
   FUSION — PRODUCT API CLIENT (port of js/api.js)
   Talks to the FUSION REST API over fetch(). No product data lives in the
   frontend — everything is fetched from the API.

   Base URL comes from VITE_FUSION_API_BASE (see .env.example), defaulting to
   the deployed API. For a local server (see /server) use
   VITE_FUSION_API_BASE=http://localhost:3000/api.
   ========================================================================== */

const DEFAULT_API_BASE = "https://fusion-api-mu.vercel.app/api";

export const API_BASE = (import.meta.env?.VITE_FUSION_API_BASE || DEFAULT_API_BASE).replace(/\/+$/, "");

/** Error carrying the HTTP status, so callers can tell "not found" (404) from "API unreachable" (no status). */
export class ApiError extends Error {
  constructor(message, status = null) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

async function request(path, { signal } = {}) {
  let res;
  try {
    res = await fetch(API_BASE + path, { signal });
  } catch (err) {
    if (err.name === "AbortError") throw err;
    console.error("[FusionAPI]", err.message);
    throw new ApiError(`Couldn't reach the FUSION API at ${API_BASE}`);
  }
  if (!res.ok) {
    throw new ApiError(`FUSION API ${path} failed with status ${res.status}`, res.status);
  }
  return res.json();
}

function query(params) {
  const qs = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") qs.set(key, value);
  });
  const str = qs.toString();
  return str ? `?${str}` : "";
}

/* In-memory cache of the full product and category lists for the session —
   several sections (home specials + bestsellers, categories, cart totals…)
   all need them. These shared requests deliberately ignore AbortSignals:
   one component unmounting must not cancel the fetch for everyone else.
   A failed request is evicted so Retry fetches again. */
const listCache = new Map();

function cachedList(path) {
  if (!listCache.has(path)) {
    const promise = request(path).catch((err) => {
      listCache.delete(path);
      throw err;
    });
    listCache.set(path, promise);
  }
  return listCache.get(path);
}

/** GET /products — the whole menu, cached for the session. */
export function getProducts() {
  return cachedList("/products");
}

/** GET /categories — cached for the session. */
export function getCategories() {
  return cachedList("/categories");
}

/** GET /products/:id — rejects with ApiError status 404 for unknown ids. */
export function getProductById(id, options) {
  return request(`/products/${encodeURIComponent(id)}`, options);
}

/** GET /products/:id/related?limit= */
export function getRelatedProducts(id, limit = 4, options) {
  return request(`/products/${encodeURIComponent(id)}/related${query({ limit })}`, options);
}

/** GET /categories/:slug */
export function getCategory(slug, options) {
  return request(`/categories/${encodeURIComponent(slug)}`, options);
}

/** GET /categories/:slug/products?q=&sort= — filtered/sorted server-side. */
export function getProductsByCategory(slug, { q, sort } = {}, options) {
  return request(`/categories/${encodeURIComponent(slug)}/products${query({ q, sort })}`, options);
}

/** GET /customizations — base / bread options. */
export function getCustomizations() {
  return cachedList("/customizations");
}

/** GET /health */
export function getHealth(options) {
  return request("/health", options);
}
