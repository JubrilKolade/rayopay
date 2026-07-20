"use client";

import * as React from "react";
import { clientFetch, ApiError } from "@/lib/api";

interface UseFetchResult<T> {
  data: T | null;
  error: string | null;
  loading: boolean;
  refetch: () => void;
}

export function useFetch<T>(path: string, deps: unknown[] = []): UseFetchResult<T> {
  const [state, setState] = React.useState<{
    data: T | null;
    error: string | null;
    loading: boolean;
  }>({ data: null, error: null, loading: true });

  const [tick, setTick] = React.useState(0);

  const refetch = React.useCallback(() => {
    setState((prev) => ({ ...prev, loading: true, error: null }));
    setTick((t) => t + 1);
  }, []);

  React.useEffect(() => {
    let cancelled = false;

    const controller = new AbortController();

    clientFetch<T>(path)
      .then((res) => {
        if (!cancelled) {
          setState({ data: res, error: null, loading: false });
        }
      })
      .catch((e) => {
        if (!cancelled) {
          setState({
            data: null,
            error: e instanceof ApiError ? e.message : "Failed to load",
            loading: false,
          });
        }
      });

    return () => {
      cancelled = true;
      controller.abort();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [path, tick, ...deps]);

  return { ...state, refetch };
}
