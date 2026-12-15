'use client';

import { useState } from 'react';

export default function Counter() {
  const [count, setCount] = useState(0);
  const [apiResult, setApiResult] = useState<string | null>(null);

  const testHealth = async () => {
    setApiResult('Loading...');
    try {
      const res = await fetch('/api/health');
      const data = await res.json();
      setApiResult(JSON.stringify(data, null, 2));
    } catch (err) {
      setApiResult(String(err));
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginTop: '0.75rem', flexWrap: 'wrap' }}>
        <button className="counter-btn" type="button" onClick={() => setCount((c) => c + 1)}>
          Clicks: {count}
        </button>
        <button className="counter-btn" type="button" onClick={() => void testHealth()}>
          Test /api/health
        </button>
      </div>
      {apiResult && (
        <pre className="code-box" id="api-output" style={{ marginTop: '0.75rem' }}>
          {apiResult}
        </pre>
      )}
    </div>
  );
}
