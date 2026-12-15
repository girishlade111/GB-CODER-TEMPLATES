'use strict';

const egg = require('egg');

const PORT = Number(process.env.PORT) || 3000;

async function main() {
  const app = await egg.start({
    baseDir: __dirname,
  });

  app.listen(PORT, () => {
    console.log(`Egg.js server listening on http://localhost:${PORT}`);
  });
}

main().catch((err) => {
  console.error('Failed to start Egg.js server:', err);
  process.exit(1);
});
