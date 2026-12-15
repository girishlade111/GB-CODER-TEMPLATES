# JSON GraphQL Server

Instant GraphQL API generated automatically from `db.json` via `json-graphql-server` with relations, filtering, and CRUD mutations.

## Scripts

- `npm install` - Install `json-graphql-server`, `express`, and `cors`
- `npm run dev` - Run `node --watch server.js` on port 3000
- `npm start` - Start server

## Sample Endpoints

- `GET /` - Self-contained GraphQL query explorer
- `POST /graphql` - Auto-generated GraphQL endpoint (`allPosts`, `allUsers`, `allComments`)
- `GET /api/health` - Service health status

## Attribution & License

Built on json-graphql-server (MIT License). Template licensed under MIT.
