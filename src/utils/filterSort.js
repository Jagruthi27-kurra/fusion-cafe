/* Client-side filter/sort helpers (ported from js/api.js). Synchronous and
   pure — they operate on the already-fetched product list so the products
   and nutrition pages can filter instantly without refetching. The logic
   mirrors the API's own filterProducts/sortProducts in server/server.js. */

const COMPARATORS = {
  "price-low": (a, b) => a.price - b.price,
  "price-high": (a, b) => b.price - a.price,
  rating: (a, b) => b.rating - a.rating,
  protein: (a, b) => b.protein - a.protein,
  calories: (a, b) => a.calories - b.calories,
};

/** Any unknown key (including "popular" / none) sorts by popularity: ratingCount, highest first. */
export function sortProducts(products, sortKey) {
  const compare = COMPARATORS[sortKey] ?? ((a, b) => b.ratingCount - a.ratingCount);
  return products.slice().sort(compare);
}

export function matchesQuery(product, query) {
  const q = (query ?? "").trim().toLowerCase();
  if (!q) return true;
  return (
    product.name.toLowerCase().includes(q) ||
    product.category.toLowerCase().includes(q) ||
    product.description.toLowerCase().includes(q)
  );
}

/** filterProducts(products, { category, query, sort }) — category "all" or empty means no category filter. */
export function filterProducts(products, { category, query, sort } = {}) {
  let result = products;
  if (category && category !== "all") {
    result = result.filter((p) => p.categorySlug === category);
  }
  if (query) {
    result = result.filter((p) => matchesQuery(p, query));
  }
  return sort ? sortProducts(result, sort) : result.slice();
}
