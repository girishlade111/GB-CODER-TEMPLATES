import express from 'express';
import cors from 'cors';
import itemsRouter from './src/routes/items.js';

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(cors());
app.use(express.json());

app.get('/', (_req, res) => {
  res.type('html').send(`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Express.js REST API</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; margin: 0; padding: 2rem; background: #0f172a; color: #e2e8f0; }
    main { max-width: 720px; margin: 0 auto; }
    h1 { margin: 0 0 0.5rem; font-size: 1.75rem; color: #f8fafc; }
    p { color: #94a3b8; line-height: 1.6; }
    .card { background: #1e293b; border: 1px solid #334155; border-radius: 8px; padding: 1rem 1.25rem; margin: 1rem 0; }
    code { background: #0f172a; padding: 0.15rem 0.4rem; border-radius: 4px; color: #38bdf8; }
    button { background: #2563eb; color: #fff; border: 0; border-radius: 6px; padding: 0.45rem 0.85rem; cursor: pointer; font-weight: 600; margin-right: 0.5rem; }
    button:hover { background: #1d4ed8; }
    pre { background: #020617; border: 1px solid #334155; border-radius: 6px; padding: 1rem; overflow-x: auto; font-size: 0.85rem; }
  </style>
</head>
<body>
  <main>
    <h1>Express.js REST API</h1>
    <p>Running on port ${PORT} with Node ${process.version}. Edit <code>server.js</code> or <code>src/routes/items.js</code> to auto-reload.</p>
    <div class="card">
      <strong>Endpoints</strong>
      <ul>
        <li><code>GET /api/health</code> : Runtime health probe</li>
        <li><code>GET /api/items</code> : List in-memory items</li>
        <li><code>POST /api/items</code> : Create an item (<code>{"title": "..."}</code>)</li>
        <li><code>PATCH /api/items/:id</code> : Update an item</li>
        <li><code>DELETE /api/items/:id</code> : Delete an item</li>
      </ul>
      <div>
        <button onclick="probe('/api/health')">Test /api/health</button>
        <button onclick="probe('/api/items')">Test /api/items</button>
      </div>
    </div>
    <pre id="output">Click a button above to inspect live JSON output.</pre>
  </main>
  <script>
    async function probe(path) {
      const out = document.getElementById('output');
      out.textContent = 'Loading ' + path + '...';
      const res = await fetch(path);
      const data = await res.json();
      out.textContent = JSON.stringify(data, null, 2);
    }
  </script>
</body>
</html>`);
});

app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    framework: 'express',
    language: 'javascript',
    runtime: process.version,
    uptimeSeconds: Math.round(process.uptime()),
  });
});

app.use('/api/items', itemsRouter);

app.use((_req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.listen(PORT, () => {
  console.log(`Express.js server listening on http://localhost:${PORT}`);
});
