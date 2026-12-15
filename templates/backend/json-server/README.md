# JSON Server

Instant full-fake REST API generated from `db.json` using stable `json-server@0.17.4` with live watch mode.

## Scripts

- `npm install` - Install `json-server`
- `npm run dev` - Start watching `db.json` on port 3000
- `npm start` - Start without file watch

## Sample Endpoints

- `GET /` - Built-in JSON Server resource directory
- `GET /posts` - List posts (`POST`, `PATCH`, `DELETE` supported)
- `GET /comments` - List comments
- `GET /profile` - Singleton profile resource

## Attribution & License

Built on JSON Server (MIT License). Template licensed under MIT.
