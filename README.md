# Document Vault GraphQL API

A backend GraphQL API for organizing documents into collections, built as a take-home assignment for the Product Engineering Intern — Full Stack role at Burdenoff.

## Tech Stack

- Bun
- TypeScript
- GraphQL Yoga
- PostgreSQL
- Prisma ORM
- Docker Compose
- Bun Test

## Features

- Create and list collections
- Create, update and delete documents
- Move documents between collections
- Fetch a collection with nested documents
- Search documents by title or content
- Filter documents by collection and archived state
- Cursor-based document pagination
- Input validation with GraphQL errors
- PostgreSQL integration testing

## Getting Started

### Prerequisites

- Bun
- Docker Desktop

### Setup

Create a `.env` file using `.env.example`.

Then run:

```bash
docker compose up -d && bun install && bun run gendb && bun run dev
```

The GraphQL API will be available at:

`http://localhost:4000/graphql`

## Database

PostgreSQL runs through Docker Compose.

Database schema changes are managed using Prisma migrations.

```bash
bunx prisma migrate dev
```

## Testing

Run all tests:

```bash
bun test
```

Run TypeScript checks:

```bash
bun run typecheck
```

Run the complete sanity check:

```bash
bun run sanity
```

## Validation

The API returns GraphQL errors for invalid input, including:

- Empty document titles
- Empty document content
- Empty collection names
- Malformed collection slugs
- Missing documents or collections

## Project Structure

```text
prisma/
  migrations/
  schema.prisma

src/
  generated/
  graphql/
    resolvers/
    schema.graphql
  lib/
  utils/
  index.ts

tests/
  integration/
  resolvers/
```

## Design Decisions

- Schema-first GraphQL keeps the API contract separate from resolver implementation.
- Prisma manages database access and schema migrations.
- PostgreSQL performs document search and filtering rather than filtering records in application memory.
- Validation is kept separate from resolvers for reuse and testability.
- Cursor-based pagination avoids offset-based pagination for document queries.
- Database indexes are included for commonly filtered fields such as `collectionId` and `isArchived`.

## Tradeoffs and Future Improvements

The implementation intentionally focuses on the requested scope.

With additional time, the design could be extended with:

- PostgreSQL full-text search for larger datasets
- Encoded compound cursors for more robust pagination
- DataLoader for relation batching
- Structured logging and observability
- Rate limiting
- Additional integration and resolver tests

Authentication, authorization, caching and deployment were intentionally excluded as specified in the assignment.