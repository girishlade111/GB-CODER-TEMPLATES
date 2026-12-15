import { defineEventHandler, setResponseHeader } from 'h3';

export default defineEventHandler((event) => {
  setResponseHeader(event, 'content-type', 'text/html; charset=utf-8');
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>UnJS Nitro Server</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; margin: 0; padding: 2rem; background: #0f172a; color: #e2e8f0; }
    main { max-width: 720px; margin: 0 auto; }
    h1 { margin: 0 0 0.5rem; font-size: 1.75rem; color: #f8fafc; }
    p { color: #94a3b8; line-height: 1.6; }
    .card { background: #1e293b; border: 1px solid #334155; border-radius: 8px; padding: 1rem 1.25rem; margin: 1rem 0; }
    code { background: #0f172a; padding: 0.15rem 0.4rem; border-radius: 4px; color: #38bdf8; }
    button { background: #0284c7; color: #fff; border: 0; border-radius: 6px; padding: 0.45rem 0.85rem; cursor: pointer; font-weight: 600; margin-right: 0.5rem; }
    pre { background: #020617; border: 1px solid #334155; border-radius: 6px; padding: 1rem; overflow-x: auto; font-size: 0.85rem; }
  </style>
</head>
<body>
  <main>
    <h1>UnJS Nitro Server</h1>
    <p>File-based server routes powered by <code>nitropack</code> and H3 on Node ${process.version}.</p>
    <div class="card">
      <strong>Endpoints</strong>
      <ul>
        <li><code>GET /api/health</code> : Nitro server health</li>
        <li><code>GET /api/items</code> : File-routed items handler</li>
      </ul>
      <button onclick="probe('/api/health')">Test /api/health</button>
      <button onclick="probe('/api/items')">Test /api/items</button>
    </div>
    <pre id="output">Click a button above to inspect live JSON output.</pre>
  </main>
  <script>
    async function probe(path) {
      const out = document.getElementById('output');
      const res = await fetch(path);
      out.textContent = JSON.stringify(await res.json(), null, 2);
    }
  </script>
</body>
</html>`;
});
