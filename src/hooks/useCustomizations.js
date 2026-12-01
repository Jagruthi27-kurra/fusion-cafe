import { getCustomizations } from "../api/fusionApi.js";
import { useAsync } from "./useAsync.js";

/** Base / bread customisation options (Regular, Brown Rice, Millets…). Cached for the session. */
export function useCustomizations() {
  return useAsync("customizations", () => getCustomizations());
}
