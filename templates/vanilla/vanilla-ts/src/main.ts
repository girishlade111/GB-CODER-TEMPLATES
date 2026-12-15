import './style.css';

interface CounterState {
  count: number;
}

const state: CounterState = { count: 0 };
const root = document.querySelector<HTMLDivElement>('#app');

function render(): void {
  if (!root) return;
  root.innerHTML = `
    <main class="shell">
      <div class="card">
        <span class="pill">Vanilla TypeScript</span>
        <h1>Strict DOM Tooling</h1>
        <p>Edit <code>src/main.ts</code> with zero framework dependencies.</p>
        <button id="counterBtn" type="button">Count: ${state.count}</button>
      </div>
    </main>
  `;
  document.querySelector<HTMLButtonElement>('#counterBtn')?.addEventListener('click', () => {
    state.count += 1;
    render();
  });
}

render();
