import { createSchema } from 'graphql-yoga';

interface BookRecord {
  id: string;
  title: string;
  author: string;
  year: number;
}

const books: BookRecord[] = [
  { id: '1', title: 'Designing Data-Intensive Applications', author: 'Martin Kleppmann', year: 2017 },
  { id: '2', title: 'Building Microservices', author: 'Sam Newman', year: 2021 },
  { id: '3', title: 'GraphQL in Action', author: 'Samer Buna', year: 2021 },
];

export const schema = createSchema({
  typeDefs: /* GraphQL */ `
    type Book {
      id: ID!
      title: String!
      author: String!
      year: Int!
    }

    type Query {
      health: String!
      books: [Book!]!
      book(id: ID!): Book
    }

    type Mutation {
      addBook(title: String!, author: String!, year: Int!): Book!
    }
  `,
  resolvers: {
    Query: {
      health: () => 'ok',
      books: () => books,
      book: (_parent, args: { id: string }) => books.find((b) => b.id === args.id) ?? null,
    },
    Mutation: {
      addBook: (_parent, args: { title: string; author: string; year: number }) => {
        const created: BookRecord = {
          id: String(books.length + 1),
          title: args.title.trim(),
          author: args.author.trim(),
          year: args.year,
        };
        books.push(created);
        return created;
      },
    },
  },
});
