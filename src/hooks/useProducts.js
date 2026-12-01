import { getProducts } from "../api/fusionApi.js";
import { useAsync } from "./useAsync.js";

/** The full menu (cached for the session). Filter/sort it client-side with utils/filterSort.js. */
export function useProducts() {
  return useAsync("products", () => getProducts());
}
