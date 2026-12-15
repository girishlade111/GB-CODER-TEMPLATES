import type { GetServerSideProps } from 'next';
import Link from 'next/link';
import { useState } from 'react';

interface HomeProps {
  serverTime: string;
}

export const getServerSideProps: GetServerSideProps<HomeProps> = async () => {
  return {
    props: {
      serverTime: new Date().toISOString(),
    },
  };
};

export default function HomePage({ serverTime }: HomeProps) {
  const [health, setHealth] = useState<string | null>(null);

  const checkApi = async () => {
    const res = await fetch('/api/health');
    const data = await res.json();
    setHealth(JSON.stringify(data, null, 2));
  };

  return (
    <main>
      <h1>Next.js Pages Router</h1>
      <p>Genuine Next.js 16 Pages Router with Node SSR and API routes.</p>

      <section className="card">
        <h2>getServerSideProps</h2>
        <pre>Server Rendered at: {serverTime}</pre>
      </section>

      <section className="card">
        <h2>API Route &amp; Navigation</h2>
        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', marginTop: '0.75rem' }}>
          <button className="btn" type="button" onClick={() => void checkApi()}>
            Test /api/health
          </button>
          <Link href="/about">About Page</Link>
        </div>
        {health && <pre style={{ marginTop: '0.75rem' }}>{health}</pre>}
      </section>
    </main>
  );
}
