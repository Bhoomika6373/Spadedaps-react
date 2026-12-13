import { useCallback, useEffect, useState } from 'react';
import { api } from '../api/client.js';

export function useFetch(path) {
  const [state, setState] = useState({ data: [], loading: true, error: '' });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setState((s) => ({ ...s, loading: true, error: '' }));
    api(path, { signal: controller.signal })
      .then((data) => setState({ data, loading: false, error: '' }))
      .catch((e) => {
        if (e.name !== 'AbortError') setState({ data: [], loading: false, error: e.message });
      });
    return () => controller.abort();
  }, [path, attempt]);

  const retry = useCallback(() => setAttempt((n) => n + 1), []);
  const setData = useCallback((fn) => setState((s) => ({ ...s, data: fn(s.data) })), []);

  return { ...state, retry, setData };
}
