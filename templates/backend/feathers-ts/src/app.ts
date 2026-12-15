import { feathers } from '@feathersjs/feathers';
import { bodyParser, cors, errorHandler, koa, rest, type Application } from '@feathersjs/koa';
import { createTasksService } from './services/tasks.js';

type ServiceTypes = {
  tasks: ReturnType<typeof createTasksService>;
};

const app: Application<ServiceTypes> = koa(feathers());
const PORT = Number(process.env.PORT) || 3000;

app.use(cors());
app.use(errorHandler());
app.use(bodyParser());

app.use(async (ctx, next) => {
  if (ctx.method === 'GET' && ctx.path === '/') {
    ctx.type = 'text/html; charset=utf-8';
    ctx.body = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>FeathersJS v5 API</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; margin: 0; padding: 2rem; background: #0f172a; color: #e2e8f0; }
    main { max-width: 720px; margin: 0 auto; }
    h1 { margin: 0 0 0.5rem; font-size: 1.75rem; color: #f8fafc; }
    p { color: #94a3b8; line-height: 1.6; }
    .card { background: #1e293b; border: 1px solid #334155; border-radius: 8px; padding: 1rem 1.25rem; margin: 1rem 0; }
    code { background: #0f172a; padding: 0.15rem 0.4rem; border-radius: 4px; color: #c084fc; }
    button { background: #9333ea; color: #fff; border: 0; border-radius: 6px; padding: 0.45rem 0.85rem; cursor: pointer; font-weight: 600; margin-right: 0.5rem; }
    pre { background: #020617; border: 1px solid #334155; border-radius: 6px; padding: 1rem; overflow-x: auto; font-size: 0.85rem; }
  </style>
</head>
<body>
  <main>
    <h1>FeathersJS v5 Service API</h1>
    <p>Running on port ${PORT} with Node ${process.version}. Powered by <code>@feathersjs/koa</code> and <code>@feathersjs/memory</code>.</p>
    <div class="card">
      <strong>Endpoints</strong>
      <ul>
        <li><code>GET /api/health</code> : Runtime health check</li>
        <li><code>GET /tasks</code> : List paginated tasks</li>
        <li><code>POST /tasks</code> : Create a task (<code>{"title": "..."}</code>)</li>
        <li><code>PATCH /tasks/:id</code> : Update task</li>
      </ul>
      <button onclick="probe('/api/health')">Test /api/health</button>
      <button onclick="probe('/tasks')">Test /tasks</button>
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
    return;
  }

  if (ctx.method === 'GET' && ctx.path === '/api/health') {
    ctx.body = {
      status: 'ok',
      framework: 'feathers',
      language: 'typescript',
      runtime: process.version,
      uptimeSeconds: Math.round(process.uptime()),
    };
    return;
  }

  await next();
});

app.configure(rest());
app.use('tasks', createTasksService());

app.listen(PORT).then(() => {
  console.log(`FeathersJS server listening on http://localhost:${PORT}`);
});
