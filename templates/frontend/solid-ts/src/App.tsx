import { createSignal } from 'solid-js';

export default function App() {
  const [count, setCount] = createSignal<number>(0);

  return (
    <main class="shell">
      <div class="card">
        <span class="pill">SolidJS + TypeScript</span>
        <h1>Typed Fine-Grained Signals</h1>
        <p>Edit <code>src/App.tsx</code> to inspect type-checked TSX signals.</p>
        <button type="button" onClick={() => setCount((c) => c + 1)}>
          Count: {count()}
        </button>
      </div>
    </main>
  );
}
