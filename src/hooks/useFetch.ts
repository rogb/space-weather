import { useState, useEffect, useCallback } from "react";

// ── Return shape of the hook ─────────────────────────────────────────
// T is the same type the caller passes in — it flows through everywhere.
export interface FetchState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
  refetch: () => void; // call this to re-run the fetch manually
}

/**
 * useFetch<T>
 *
 * @param fetchFn  — any async function that returns T
 * @param deps     — re-run whenever these values change (like useEffect deps)
 *
 * @example
 *   const { data, loading, error } = useFetch<SolarFlare[]>(
 *     () => fetchSolarFlares(start, end),
 *     [start, end],
 *   )
 */
export default function useFetch<T>(
  fetchFn: () => Promise<T>,

  deps: React.DependencyList = [],
): FetchState<T> {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [tick, setTick] = useState<number>(0);

  // useCallback prevents refetch from changing identity on every render
  const refetch = useCallback(() => setTick((t) => t + 1), []);

  useEffect(() => {
    // Cleanup flag — if the component unmounts before the request finishes,
    // we must not call setState on the dead component (React will warn you).
    let cancelled = false;

    async function run(): Promise<void> {
      setLoading(true);
      setError(null);
      try {
        const result = await fetchFn();
        if (!cancelled) setData(result); // T is inferred from fetchFn's return type
      } catch (err) {
        if (!cancelled)
          setError(err instanceof Error ? err.message : "Unknown error");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    void run();

    return () => {
      cancelled = true;
    }; // cleanup: cancel on unmount
  }, [...deps, tick]); // eslint-disable-line react-hooks/exhaustive-deps

  return { data, loading, error, refetch };
}
