import { useEffect, useState } from 'react';
import { api } from '../api/client.js';

export function useLoad(path) {
  const [state, set] = useState({ loading: true });
  const [tick, setTick] = useState(0);
  useEffect(() => {
    let live = true;
    set({ loading: true });
    api(path).then((data) => live && set({ data }), (e) => live && set({ error: e.message }));
    return () => { live = false; };
  }, [path, tick]);
  return { ...state, reload: () => setTick((n) => n + 1) };
}

export const Status = ({ loading, error }) =>
  loading ? <p>Loading…</p> : error ? <p className="error" role="alert">{error}</p> : null;
