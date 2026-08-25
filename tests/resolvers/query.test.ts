import { describe, expect, mock, test } from "bun:test";
import { queryResolvers } from "../../src/graphql/resolvers/query";
import { prisma } from "../../src/lib/prisma";

describe("Query resolvers", () => {
  test("collections resolver returns collections", async () => {
    const findMany = mock(() =>
      Promise.resolve([
        {
          id: "1",
          name: "Engineering",
          slug: "engineering",
          createdAt: new Date(),
        },
      ]),
    );

    const original = prisma.collection.findMany;
    prisma.collection.findMany = findMany as typeof prisma.collection.findMany;

    try {
      const result = await queryResolvers.collections();

      expect(result).toHaveLength(1);
      expect(result[0]?.name).toBe("Engineering");
      expect(findMany).toHaveBeenCalledTimes(1);
    } finally {
      prisma.collection.findMany = original;
    }
  });
});