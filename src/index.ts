import { createSchema, createYoga } from "graphql-yoga";
import { readFileSync } from "node:fs";
import { resolvers } from "./graphql/resolvers";

const typeDefs = readFileSync(
  new URL("./graphql/schema.graphql", import.meta.url),
  "utf8",
);

const yoga = createYoga({
  graphqlEndpoint: "/graphql",
  schema: createSchema({
    typeDefs,
    resolvers,
  }),
});

const server = Bun.serve({
  port: 4000,
  fetch: yoga.fetch,
});

console.log(`Document Vault API running at http://localhost:${server.port}/graphql`);