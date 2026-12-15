import { useState } from 'react';

export default function App() {
  const [count, setCount] = useState<number>(0);

  return (
    <main className="app-shell">
      <div className="card">
        <span className="pill">React + TypeScript</span>
        <h1>Ready for Type-Safe UI</h1>
        <p>Edit <code>src/App.tsx</code> and save to preview changes live.</p>
        <button type="button" onClick={() => setCount((value) => value + 1)}>
          Count is {count}
        </button>
      </div>
    </main>
  );
}
