import { useEffect, useState } from 'react';

/**
 * Fetches JSON from a URL and returns { data, loading, error, refetch }.
 * It fetches again when the url changes or when refetch() is called.
 */
export function useFetch(url) {
  const [result, setResult] = useState({ key: null, data: null, error: null });
  const [reloadCount, setReloadCount] = useState(0);

  // One key identifies "this url, this attempt"
  const key = `${url}#${reloadCount}`;

  useEffect(() => {
    const controller = new AbortController(); // lets us cancel the request

    fetch(url, { signal: controller.signal })
      .then((response) => {
        // fetch() does NOT fail on 404 or 500: we must check response.ok ourselves
        if (!response.ok) throw new Error(`Request failed with status ${response.status}`);
        return response.json();
      })
      .then((data) => setResult({ key, data, error: null }))
      .catch((error) => {
        if (error.name === 'AbortError') return; // cancelled on purpose: ignore
        setResult({ key, data: null, error: error.message });
      });

    // Cleanup: runs before the next effect and when the component is removed
    return () => controller.abort();
  }, [url, key]);

  // The result belongs to the current request only if the keys match
  const loading = result.key !== key;

  return {
    data: loading ? null : result.data,
    error: loading ? null : result.error,
    loading,
    refetch: () => setReloadCount((count) => count + 1),
  };
}
