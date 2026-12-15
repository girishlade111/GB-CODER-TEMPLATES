import './style.css';

let count = 0;
const root = document.getElementById('app');

function render() {
  if (!root) return;
  root.innerHTML = `
    <main class="card">
      <h1>Webpack 5 Starter</h1>
      <p>Bundled via webpack-dev-server and Hot Module Replacement.</p>
      <button id="wpBtn" type="button">Clicks: ${count}</button>
    </main>
  `;
  document.getElementById('wpBtn')?.addEventListener('click', () => {
    count += 1;
    render();
  });
}

render();
