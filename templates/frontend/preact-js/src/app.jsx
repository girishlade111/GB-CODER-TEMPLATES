import { useState } from 'preact/hooks';

export function App() {
  const [count, setCount] = useState(0);

  return (
    <main class="container">
      <div class="card">
        <span class="badge">Preact + JavaScript</span>
        <h1>Fast 3 kB Component Runtime</h1>
        <p>Edit <code>src/app.jsx</code> and save to reload.</p>
        <button type="button" onClick={() => setCount((c) => c + 1)}>
          Clicks: {count}
        </button>
      </div>
    </main>
  );
}
