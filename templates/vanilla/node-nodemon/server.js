import http from 'node:http';

const PORT = Number(process.env.PORT) || 3000;

const server = http.createServer((req, res) => {
  if (req.url === '/api/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'ok', runtime: process.version }));
    return;
  }

  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(`<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><title>Node + Nodemon</title></head>
<body style="font-family: system-ui, sans-serif; padding: 2rem; background: #0b1120; color: #f8fafc;">
  <h1>Node.js + Nodemon Web Server</h1>
  <p>Listening on port ${PORT}. Edit <code>server.js</code> to reload automatically.</p>
  <p><a href="/api/health" style="color: #60a5fa;">GET /api/health</a></p>
</body>
</html>`);
});

server.listen(PORT, () => {
  console.log(`Node server listening on http://localhost:${PORT}`);
});
