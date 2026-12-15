import Router from '@koa/router';

const router = new Router();

const items = [
  { id: 1, title: 'Compose Koa Middleware', layer: 'core', done: true },
  { id: 2, title: 'Attach @koa/router Routes', layer: 'routing', done: true },
  { id: 3, title: 'Handle JSON Request Bodies', layer: 'api', done: false },
];
let nextId = items.length + 1;

router.get('/', (ctx) => {
  const port = Number(process.env.PORT) || 3000;
  ctx.type = 'text/html; charset=utf-8';
  ctx.body = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Koa.js API Server</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; margin: 0; padding: 2rem; background: #0f172a; color: #e2e8f0; }
    main { max-width: 720px; margin: 0 auto; }
    h1 { margin: 0 0 0.5rem; font-size: 1.75rem; color: #f8fafc; }
    p { color: #94a3b8; line-height: 1.6; }
    .card { background: #1e293b; border: 1px solid #334155; border-radius: 8px; padding: 1rem 1.25rem; margin: 1rem 0; }
    code { background: #0f172a; padding: 0.15rem 0.4rem; border-radius: 4px; color: #34d399; }
    button { background: #059669; color: #fff; border: 0; border-radius: 6px; padding: 0.45rem 0.85rem; cursor: pointer; font-weight: 600; margin-right: 0.5rem; }
    pre { background: #020617; border: 1px solid #334155; border-radius: 6px; padding: 1rem; overflow-x: auto; font-size: 0.85rem; }
  </style>
</head>
<body>
  <main>
    <h1>Koa.js API Server</h1>
    <p>Running on port ${port} with Node ${process.version}. Edit <code>src/router.js</code> to reload.</p>
    <div class="card">
      <strong>Endpoints</strong>
      <ul>
        <li><code>GET /api/health</code> : Runtime health check</li>
        <li><code>GET /api/items</code> : List in-memory items</li>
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
});

router.get('/api/health', (ctx) => {
  ctx.body = {
    status: 'ok',
    framework: 'koa',
    language: 'javascript',
    runtime: process.version,
    uptimeSeconds: Math.round(process.uptime()),
  };
});

router.get('/api/items', (ctx) => {
  ctx.body = { count: items.length, items };
});

router.post('/api/items', (ctx) => {
  const body = ctx.request.body || {};
  const title = typeof body.title === 'string' ? body.title.trim() : '';
  if (!title) {
    ctx.status = 400;
    ctx.body = { error: 'Field "title" is required' };
    return;
  }
  const created = {
    id: nextId++,
    title,
    layer: typeof body.layer === 'string' && body.layer.trim() ? body.layer.trim() : 'general',
    done: Boolean(body.done),
  };
  items.push(created);
  ctx.status = 201;
  ctx.body = created;
});

export default router;
