import { createServer } from 'node:http';
import { createYoga } from 'graphql-yoga';
import { schema } from './schema.js';

const PORT = Number(process.env.PORT) || 3000;

const yoga = createYoga({
  schema,
  graphqlEndpoint: '/graphql',
  cors: true,
});

const server = createServer((req, res) => {
  const url = req.url || '/';

  if (req.method === 'GET' && url === '/api/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(
      JSON.stringify({
        status: 'ok',
        framework: 'graphql-yoga',
        language: 'typescript',
        runtime: process.version,
        endpoint: '/graphql',
      }),
    );
    return;
  }

  if (req.method === 'GET' && url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>GraphQL Yoga API</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; margin: 0; padding: 2rem; background: #0f172a; color: #e2e8f0; }
    main { max-width: 760px; margin: 0 auto; }
    h1 { margin: 0 0 0.5rem; font-size: 1.75rem; color: #f8fafc; }
    p { color: #94a3b8; line-height: 1.6; }
    .card { background: #1e293b; border: 1px solid #334155; border-radius: 8px; padding: 1rem 1.25rem; margin: 1rem 0; }
    code { background: #0f172a; padding: 0.15rem 0.4rem; border-radius: 4px; color: #f472b6; }
    textarea { width: 100%; min-height: 110px; background: #020617; color: #f8fafc; border: 1px solid #334155; border-radius: 6px; padding: 0.75rem; font-family: monospace; box-sizing: border-box; }
    button { background: #db2777; color: #fff; border: 0; border-radius: 6px; padding: 0.45rem 0.85rem; cursor: pointer; font-weight: 600; margin-top: 0.6rem; margin-right: 0.5rem; }
    pre { background: #020617; border: 1px solid #334155; border-radius: 6px; padding: 1rem; overflow-x: auto; font-size: 0.85rem; }
    a { color: #f472b6; }
  </style>
</head>
<body>
  <main>
    <h1>GraphQL Yoga API Server</h1>
    <p>Running on port ${PORT} with Node ${process.version}. GraphQL endpoint: <a href="/graphql"><code>/graphql</code></a>, Health: <code>GET /api/health</code>.</p>
    <div class="card">
      <label for="query"><strong>Sample Query</strong></label>
      <textarea id="query">{
  health
  books {
    id
    title
    author
    year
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
    return;
  }

  void yoga(req, res);
});

server.listen(PORT, () => {
  console.log(`GraphQL Yoga server listening on http://localhost:${PORT}/graphql`);
});
