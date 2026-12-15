# GraphQL API (TypeScript)

Type-safe GraphQL API server powered by GraphQL Yoga 5, `graphql`, and TypeScript with an interactive root query runner and `/graphql` endpoint.

## Scripts

- `npm install` - Install `graphql`, `graphql-yoga`, TypeScript, and `tsx`
- `npm run dev` - Run `tsx watch src/server.ts` on port 3000
- `npm run build` - Compile TypeScript to `dist/`
- `npm start` - Run compiled `dist/server.js`

## Sample Endpoints

- `GET /` - Self-contained GraphQL query explorer
- `POST /graphql` - GraphQL execution endpoint (`health`, `books`, `book(id)`, `addBook`)
- `GET /graphql` - GraphiQL IDE
- `GET /api/health` - Service health status

## Attribution & License

Built on GraphQL Yoga and GraphQL.js (MIT License). Template licensed under MIT.
