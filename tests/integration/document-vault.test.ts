import { afterAll, beforeAll, describe, expect, test } from "bun:test";
import { prisma } from "../../src/lib/prisma";

describe("Document Vault PostgreSQL integration", () => {
  beforeAll(async () => {
    await prisma.document.deleteMany();
    await prisma.collection.deleteMany();
  });

  afterAll(async () => {
    await prisma.document.deleteMany();
    await prisma.collection.deleteMany();
    await prisma.$disconnect();
  });

  test("creates a collection and document in PostgreSQL", async () => {
    const collection = await prisma.collection.create({
      data: {
        name: "Integration Test",
        slug: "integration-test",
      },
    });

    const document = await prisma.document.create({
      data: {
        title: "Test Document",
        content: "Integration test content",
        tags: ["test"],
        collectionId: collection.id,
      },
    });

    const savedDocument = await prisma.document.findUnique({
      where: { id: document.id },
      include: { collection: true },
    });

    expect(savedDocument).not.toBeNull();
    expect(savedDocument?.title).toBe("Test Document");
    expect(savedDocument?.collection.id).toBe(collection.id);
    expect(savedDocument?.collection.name).toBe("Integration Test");
  });
});