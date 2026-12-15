import Koa from 'koa';
import cors from '@koa/cors';
import bodyParser from 'koa-bodyparser';
import router from './src/router.js';

const app = new Koa();
const PORT = Number(process.env.PORT) || 3000;

app.use(cors());
app.use(bodyParser());
app.use(router.routes());
app.use(router.allowedMethods());

app.listen(PORT, () => {
  console.log(`Koa.js server listening on http://localhost:${PORT}`);
});
