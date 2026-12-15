import { useState } from 'preact/hooks';

export function App() {
  const [count, setCount] = useState<number>(0);

  return (
    <main class="container">
      <div class="card">
        <span class="badge">Preact + TypeScript</span>
        <h1>Typed Lightweight Components</h1>
        <p>Edit <code>src/app.tsx</code> and save to reload.</p>
        <button type="button" onClick={() => setCount((c) => c + 1)}>
          Clicks: {count}
        </button>
      </div>
    </main>
  );
}
