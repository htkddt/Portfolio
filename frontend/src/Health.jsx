import { useEffect, useState } from 'react';

export default function Health() {
  const [attempt, setAttempt] = useState(0);
  const [state, setState] = useState('loading');

  useEffect(() => {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);
    let active = true;

    async function checkHealth() {
      try {
        const response = await fetch('/api/health', { signal: controller.signal });
        if (!response.ok) throw new Error('Health request failed');
        const health = await response.json();
        if (health.status !== 'ok') throw new Error('Unexpected health response');
        if (active) setState('connected');
      } catch {
        if (active) setState('error');
      } finally {
        clearTimeout(timeout);
      }
    }

    checkHealth();
    return () => {
      active = false;
      clearTimeout(timeout);
      controller.abort();
    };
  }, [attempt]);

  function retry() {
    setState('loading');
    setAttempt((value) => value + 1);
  }

  return (
    <main className="health">
      <h1>Portfolio</h1>
      <p>Local application setup.</p>
      <p role="status">
        {state === 'loading' && 'Checking backend connection…'}
        {state === 'connected' && 'Backend connected.'}
        {state === 'error' && 'Unable to connect to the backend. Please try again.'}
      </p>
      <button type="button" onClick={retry} disabled={state === 'loading'}>
        Retry
      </button>
    </main>
  );
}
