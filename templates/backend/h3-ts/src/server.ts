import { createServer } from 'node:http';
import {
  createApp,
  createRouter,
  defineEventHandler,
  readBody,
  setResponseHeader,
  setResponseStatus,
  toNodeListener,
} from 'h3';

interface ServiceItem {
  id: number;
  title: string;
  runtime: string;
}

const PORT = Number(process.env.PORT) || 3000;
const items: ServiceItem[] = [
  { id: 1, title: 'Initialize UnJS H3 Router', runtime: 'h3' },
  { id: 2, title: 'Attach Typed Event Handlers', runtime: 'node' },
];
let nextId = items.length + 1;

const app = createApp();
const router = createRouter();

router.get(
  '/',
  defineEventHandler((event) => {
    setResponseHeader(event, 'content-type', 'text/html; charset=utf-8');
    return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>UnJS H3 API Server</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; margin: 0; padding: 2rem; background: #0f172a; color: #e2e8f0; }
    main { max-width: 720px; margin: 0 auto; }
    h1 { margin: 0 0 0.5rem; font-size: 1.75rem; color: #f8fafc; }
    p { color: #94a3b8; line-height: 1.6; }
    .card { background: #1e293b; border: 1px solid #334155; border-radius: 8px; padding: 1rem 1.25rem; margin: 1rem 0; }
    code { background: #0f172a; padding: 0.15rem 0.4rem; border-radius: 4px; color: #facc15; }
    button { background: #ca8a04; color: #fff; border: 0; border-radius: 6px; padding: 0.45rem 0.85rem; cursor: pointer; font-weight: 600; margin-right: 0.5rem; }
    pre { background: #020617; border: 1px solid #334155; border-radius: 6px; padding: 1rem; overflow-x: auto; font-size: 0.85rem; }
  </style>
</head>
<body>
  <main>
    <h1>UnJS H3 TypeScript Server</h1>
    <p>Running on port ${PORT} with Node ${process.version}. Edit <code>src/server.ts</code> to reload via tsx.</p>
    <div class="card">
      <strong>Endpoints</strong>
      <ul>
        <li><code>GET /api/health</code> : Runtime health check</li>
        <li><code>GET /api/items</code> : List items</li>
        <li><code>POST /api/items</code> : Create an item</li>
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
  }),
);

router.get(
  '/api/health',
  defineEventHandler(() => ({
    status: 'ok',
    framework: 'h3',
    language: 'typescript',
    runtime: process.version,
    uptimeSeconds: Math.round(process.uptime()),
  })),
);

router.get(
  '/api/items',
  defineEventHandler(() => ({
    count: items.length,
    items,
  })),
);

router.post(
  '/api/items',
  defineEventHandler(async (event) => {
    const body = (await readBody<{ title?: string; runtime?: string }>(event)) || {};
    const title = typeof body.title === 'string' ? body.title.trim() : '';
    if (!title) {
      setResponseStatus(event, 400);
      return { error: 'Field "title" is required' };
    }
    const created: ServiceItem = {
      id: nextId++,
      title,
      runtime: typeof body.runtime === 'string' && body.runtime.trim() ? body.runtime.trim() : 'h3',
    };
    items.push(created);
    setResponseStatus(event, 201);
    return created;
  }),
);

app.use(router);

const server = createServer(toNodeListener(app));
server.listen(PORT, () => {
  console.log(`H3 server listening on http://localhost:${PORT}`);
});
