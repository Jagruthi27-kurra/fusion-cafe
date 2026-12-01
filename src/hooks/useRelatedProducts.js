import { getRelatedProducts } from "../api/fusionApi.js";
import { useAsync } from "./useAsync.js";

/** Up to `limit` meals related to product `id` (same category first). */
export function useRelatedProducts(id, limit = 4) {
  return useAsync(id ? `related:${id}:${limit}` : null, (signal) => getRelatedProducts(id, limit, { signal }));
}
