import { json } from '@remix-run/node';
import { useLoaderData } from '@remix-run/react';
import { useState } from 'react';

export async function loader() {
  return json({
    framework: 'Remix',
    serverTime: new Date().toISOString(),
  });
}

export default function Index() {
  const data = useLoaderData<typeof loader>();
  const [apiJson, setApiJson] = useState<string | null>(null);

  const checkHealth = async () => {
    const res = await fetch('/api/health');
    setApiJson(JSON.stringify(await res.json(), null, 2));
  };

  return (
    <main className="container">
      <h1>Remix Fullstack (Vite + SSR)</h1>
      <p>Server loaders and React hydration running in WebContainer.</p>

      <section className="card">
        <h2>Server Loader Data</h2>
        <pre>{JSON.stringify(data, null, 2)}</pre>
      </section>

      <section className="card">
        <h2>Resource Route</h2>
        <button type="button" className="btn" onClick={() => void checkHealth()}>
          Fetch /api/health
        </button>
        {apiJson && <pre>{apiJson}</pre>}
      </section>
    </main>
  );
}
