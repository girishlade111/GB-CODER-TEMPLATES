import { readFileSync } from 'node:fs';
import express from 'express';
import cors from 'cors';
import { jsonGraphqlExpress } from 'json-graphql-server/node';

const PORT = Number(process.env.PORT) || 3000;
const data = JSON.parse(readFileSync(new URL('./db.json', import.meta.url), 'utf8'));

const app = express();
app.use(cors());

app.get('/', (_req, res) => {
  res.type('html').send(`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>JSON GraphQL Server</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; margin: 0; padding: 2rem; background: #0f172a; color: #e2e8f0; }
    main { max-width: 760px; margin: 0 auto; }
    h1 { margin: 0 0 0.5rem; font-size: 1.75rem; color: #f8fafc; }
    p { color: #94a3b8; line-height: 1.6; }
    .card { background: #1e293b; border: 1px solid #334155; border-radius: 8px; padding: 1rem 1.25rem; margin: 1rem 0; }
    code { background: #0f172a; padding: 0.15rem 0.4rem; border-radius: 4px; color: #a78bfa; }
    textarea { width: 100%; min-height: 110px; background: #020617; color: #f8fafc; border: 1px solid #334155; border-radius: 6px; padding: 0.75rem; font-family: monospace; box-sizing: border-box; }
    button { background: #7c3aed; color: #fff; border: 0; border-radius: 6px; padding: 0.45rem 0.85rem; cursor: pointer; font-weight: 600; margin-top: 0.6rem; margin-right: 0.5rem; }
    pre { background: #020617; border: 1px solid #334155; border-radius: 6px; padding: 1rem; overflow-x: auto; font-size: 0.85rem; }
  </style>
</head>
<body>
  <main>
    <h1>JSON GraphQL Server</h1>
    <p>Auto-generated GraphQL API from <code>db.json</code> on port ${PORT}. GraphQL endpoint: <code>/graphql</code>.</p>
    <div class="card">
      <label for="query"><strong>Sample Query</strong></label>
      <textarea id="query">{
  allPosts {
    id
    title
    views
    User {
      name
    }
  }
}</textarea>
      <div>
        <button onclick="runQuery()">Execute Query</button>
        <button onclick="probeHealth()">Check /api/health</button>
      </div>
    </div>
    <pre id="output">Run the query above to inspect the GraphQL response.</pre>
  </main>
  <script>
    async function runQuery() {
      const out = document.getElementById('output');
      const query = document.getElementById('query').value;
      const res = await fetch('/graphql', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query }),
      });
      out.textContent = JSON.stringify(await res.json(), null, 2);
    }
    async function probeHealth() {
      const out = document.getElementById('output');
      const res = await fetch('/api/health');
      out.textContent = JSON.stringify(await res.json(), null, 2);
    }
  </script>
</body>
</html>`);
});

app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    framework: 'json-graphql-server',
    language: 'javascript',
    runtime: process.version,
    endpoint: '/graphql',
  });
});

app.use('/graphql', jsonGraphqlExpress(data));

app.listen(PORT, () => {
  console.log(`JSON GraphQL Server listening on http://localhost:${PORT}/graphql`);
});
