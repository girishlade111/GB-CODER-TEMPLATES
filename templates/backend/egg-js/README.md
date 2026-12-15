# Egg.js (JavaScript)

Egg.js 3 enterprise MVC framework starter using convention-based `app/router.js`, `app/controller/`, and `config/` directories.

## WebContainer Note

Uses Egg.js official single-process mode (`egg.start({ baseDir: __dirname })`) instead of multi-worker cluster mode (`egg-bin` / `egg-cluster`) so it stays lightweight inside browser WebContainers.

## Scripts

- `npm install` - Install `egg`
- `npm run dev` - Boot single-process Egg.js server on port 3000
- `npm start` - Start server

## Sample Endpoints

- `GET /` - Interactive API explorer
- `GET /api/health` - Service health status
- `GET /api/items` - List items
- `POST /api/items` - Create item

## Attribution & License

Built on Egg.js (MIT License). Template licensed under MIT.
