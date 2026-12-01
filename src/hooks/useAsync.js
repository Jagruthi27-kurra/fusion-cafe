import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Runs `fetcher(signal)` whenever `key` changes and returns { data, loading, error, retry }.
 *
 * - `key` identifies the request (e.g. "product:abc"); pass null to skip fetching.
 * - The previous request is aborted when the key changes or the component
 *   unmounts, and a stale response can never overwrite a newer one.
 * - `retry()` re-runs the same request (the API client evicts failed cache entries).
 */
export function useAsync(key, fetcher) {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState({ requestKey: null, data: undefined, error: null });

  const fetcherRef = useRef(fetcher);
  useEffect(() => {
    fetcherRef.current = fetcher;
  });

  const requestKey = key == null ? null : `${key}#${attempt}`;

  useEffect(() => {
    if (requestKey == null) return undefined;
    const controller = new AbortController();

    Promise.resolve()
      .then(() => fetcherRef.current(controller.signal))
      .then(
        (data) => {
          if (!controller.signal.aborted) setResult({ requestKey, data, error: null });
        },
        (error) => {
          if (controller.signal.aborted || error?.name === "AbortError") return;
          setResult({ requestKey, data: undefined, error });
        },
      );

    return () => controller.abort();
  }, [requestKey]);

  const retry = useCallback(() => setAttempt((n) => n + 1), []);

  // Loading is derived: the latest settled result belongs to an older request.
  const settled = result.requestKey === requestKey;
  return {
    data: settled ? result.data : undefined,
    loading: requestKey != null && !settled,
    error: settled ? result.error : null,
    retry,
  };
}
