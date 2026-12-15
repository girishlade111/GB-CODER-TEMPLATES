import './style.css';

let count = 0;
const root = document.getElementById('app');

function render() {
  if (!root) return;
  root.innerHTML = `
    <main class="shell">
      <div class="card">
        <span class="pill">Vanilla JS + Vite</span>
        <h1>Modern ES Modules</h1>
        <p>Zero framework overhead with fast Vite module reload.</p>
        <button id="counterBtn" type="button">Count: ${count}</button>
      </div>
    </main>
  `;
  document.getElementById('counterBtn')?.addEventListener('click', () => {
    count += 1;
    render();
  });
}

render();
