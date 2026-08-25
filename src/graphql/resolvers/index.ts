import { queryResolvers } from "./query";
import { mutationResolvers } from "./mutation";
import { prisma } from "../../lib/prisma";

export const resolvers = {
  Query: queryResolvers,
  Mutation: mutationResolvers,

  Collection: {
    documents: async (parent: { id: string }) => {
      return prisma.document.findMany({
        where: { collectionId: parent.id },
        orderBy: [{ createdAt: "desc" }, { id: "desc" }],
      });
    },
  },

  Document: {
    collection: async (parent: { collectionId: string }) => {
      return prisma.collection.findUnique({
        where: { id: parent.collectionId },
      });
    },
  },
};