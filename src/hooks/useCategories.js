import { getCategories } from "../api/fusionApi.js";
import { useAsync } from "./useAsync.js";

/** All categories, including the weekly/monthly plan entries (isPlan: true). Cached for the session. */
export function useCategories() {
  return useAsync("categories", () => getCategories());
}
