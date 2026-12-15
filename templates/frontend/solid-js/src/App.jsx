import { createSignal } from 'solid-js';

export default function App() {
  const [count, setCount] = createSignal(0);

  return (
    <main class="shell">
      <div class="card">
        <span class="pill">SolidJS + JavaScript</span>
        <h1>Fine-Grained Signals</h1>
        <p>Edit <code>src/App.jsx</code> to build reactive UI without a virtual DOM.</p>
        <button type="button" onClick={() => setCount((c) => c + 1)}>
          Count: {count()}
        </button>
      </div>
    </main>
  );
}
