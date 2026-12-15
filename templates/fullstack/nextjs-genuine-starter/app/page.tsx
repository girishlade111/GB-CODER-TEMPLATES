import Counter from './components/Counter';

export const dynamic = 'force-dynamic';

export default function HomePage() {
  const serverTime = new Date().toISOString();

  return (
    <main>
      <header className="header">
        <span className="badge">WebContainer Node.js SSR</span>
        <h1 className="title">Next.js App Router</h1>
        <p className="description">
          Genuine Next.js 16 development server running inside GB Coder WebContainer runtime.
        </p>
      </header>

      <section className="card">
        <h2 className="card-title">
          <span>Server-Side Rendered (RSC)</span>
          <span className="server-tag">RSC</span>
        </h2>
        <p style={{ color: 'var(--muted)', marginBottom: '0.5rem' }}>
          This component rendered on the Next.js server instance:
        </p>
        <div className="code-box">Server Rendered at: {serverTime}</div>
      </section>

      <section className="card">
        <h2 className="card-title">
          <span>Client Component &amp; Route Handler</span>
          <span className="client-tag">use client</span>
        </h2>
        <p style={{ color: 'var(--muted)', marginBottom: '0.5rem' }}>
          Fast Refresh, React hydration, and live Route Handler requests:
        </p>
        <Counter />
      </section>
    </main>
  );
}
