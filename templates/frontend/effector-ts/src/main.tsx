import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { useUnit } from 'effector-react';
import { $counter, incremented, reset } from './model';
import './index.css';

function App() {
  const [count, handleIncrement, handleReset] = useUnit([$counter, incremented, reset]);

  return (
    <main className="shell">
      <div className="card">
        <span className="pill">Effector + TypeScript</span>
        <h1>Reactive Business Logic Stores</h1>
        <p>Count stored outside React components in <code>src/model.ts</code>.</p>
        <div className="actions">
          <button type="button" onClick={handleIncrement}>Count: {count}</button>
          <button type="button" className="secondary" onClick={handleReset}>Reset</button>
        </div>
      </div>
    </main>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
