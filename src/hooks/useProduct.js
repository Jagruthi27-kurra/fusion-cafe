import { getProductById } from "../api/fusionApi.js";
import { useAsync } from "./useAsync.js";

/** One product by id. For an unknown id, `error.status` is 404. */
export function useProduct(id) {
  return useAsync(id ? `product:${id}` : null, (signal) => getProductById(id, { signal }));
}
