import { useState, useEffect, useCallback, useRef } from "react";
import axios from "axios";
import debounce from "lodash/debounce";
import { getTokens } from "@saleor/auth";

type FetchMode = "auto" | "manual";

interface UseApiOptions {
  url?: string;
  skip?: boolean;
  debounceDelay?: number; // 👈 new
}

interface UseApiResult<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
  refetch: (url: string, debounceDelay?: number) => void;
  reset: () => void;
}

export function useRestQuery<T = any>(
  options: UseApiOptions = {}
): UseApiResult<T> {
  const { url, skip = false, debounceDelay } = options;
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const token = getTokens().auth;

  const mode: FetchMode = url ? "auto" : "manual";

  const fetchData = useCallback(
    async (customUrl: string) => {
      if (skip) {
        return;
      } // 👈 prevent fetch if skip is true
      const targetUrl = customUrl;
      if (!targetUrl) {
        return;
      }

      setLoading(true);
      setError(null);
      try {
        const { data } = await axios.get<T>(targetUrl, {
          headers: {
            Authorization: `JWT ${token}`
          }
        });
        setData(data);
      } catch (err) {
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    },
    [token, skip]
  );

  const debouncedFetchRef = useRef<((url: string) => void) | null>(null);

  const getFetcher = (delay?: number) => {
    if (!delay) return fetchData;
    if (!debouncedFetchRef.current) {
      debouncedFetchRef.current = debounce((url: string) => {
        fetchData(url);
      }, delay);
    }
    return debouncedFetchRef.current;
  };

  const refetch = (newUrl: string, overrideDelay?: number) => {
    if (skip) {
      return;
    }
    const effectiveDelay = overrideDelay ?? debounceDelay;
    const fetcher = getFetcher(effectiveDelay);
    fetcher(newUrl);
  };

  const reset = () => {
    setData(null);
    setLoading(false);
    setError(null);
  };

  useEffect(() => {
    if (mode === "auto" && !skip && url) {
      const effectiveDelay = debounceDelay;
      const fetcher = getFetcher(effectiveDelay);
      fetcher(url);
    }
  }, [mode, url, skip, debounceDelay, fetchData]);

  return { data, loading, error, refetch, reset };
}
