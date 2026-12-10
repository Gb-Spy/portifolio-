import { useEffect, useState } from 'react';
import { fetchPopulation } from '../services/api';

const loading = { status: 'loading' };

export function usePopulation() {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState(loading);

  useEffect(() => {
    const request = new AbortController();
    let active = true;

    const timeout = window.setTimeout(() => request.abort(), 10000);

    fetchPopulation(request.signal)
      .then(population => {
        if (active) setResult({ status: 'success', population });
      })
      .catch(() => {
        if (active) setResult({ status: 'error' });
      })
      .finally(() => window.clearTimeout(timeout));

    return () => {
      active = false;
      window.clearTimeout(timeout);
      request.abort();
    };
  }, [attempt]);

  function retry() {
    setResult(loading);
    setAttempt(value => value + 1);
  }

  return { ...result, retry };
}
