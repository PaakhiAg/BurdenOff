import { prisma } from "../../lib/prisma";

interface DocumentsArgs {
  collectionId?: string;
  search?: string;
  isArchived?: boolean;
  take?: number;
  cursor?: string;
}

export const queryResolvers = {
      health: () => "ok",
  collections: async () => {
    return prisma.collection.findMany({
      orderBy: { createdAt: "desc" },
    });
  },

  collection: async (_parent: unknown, args: { id: string }) => {
    return prisma.collection.findUnique({
      where: { id: args.id },
    });
  },

  documents: async (_parent: unknown, args: DocumentsArgs) => {
    const take = args.take ?? 10;

    return prisma.document.findMany({
      where: {
        collectionId: args.collectionId,
        isArchived: args.isArchived,
        OR: args.search
          ? [
              {
                title: {
                  contains: args.search,
                  mode: "insensitive",
                },
              },
              {
                content: {
                  contains: args.search,
                  mode: "insensitive",
                },
              },
            ]
          : undefined,
      },
      take,
      skip: args.cursor ? 1 : 0,
      cursor: args.cursor ? { id: args.cursor } : undefined,
      orderBy: [{ createdAt: "desc" }, { id: "desc" }],
    });
  },
};