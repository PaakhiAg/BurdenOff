import { GraphQLError } from "graphql";
import { prisma } from "../../lib/prisma";
import {
  validateContent,
  validateName,
  validateSlug,
  validateTitle,
} from "../../utils/validation";

interface CreateDocumentInput {
  title: string;
  content: string;
  tags?: string[];
  collectionId: string;
}

interface UpdateDocumentInput {
  title?: string;
  content?: string;
  tags?: string[];
  isArchived?: boolean;
}

export const mutationResolvers = {
  createCollection: async (
    _parent: unknown,
    args: { name: string; slug: string },
  ) => {
    validateName(args.name);
    validateSlug(args.slug);

    return prisma.collection.create({
      data: {
        name: args.name.trim(),
        slug: args.slug,
      },
    });
  },

  createDocument: async (
    _parent: unknown,
    args: { input: CreateDocumentInput },
  ) => {
    validateTitle(args.input.title);
    validateContent(args.input.content);

    const collection = await prisma.collection.findUnique({
      where: { id: args.input.collectionId },
    });

    if (!collection) {
      throw new GraphQLError("Collection not found", {
        extensions: { code: "NOT_FOUND" },
      });
    }

    return prisma.document.create({
      data: {
        title: args.input.title.trim(),
        content: args.input.content.trim(),
        tags: args.input.tags ?? [],
        collectionId: args.input.collectionId,
      },
    });
  },

  updateDocument: async (
    _parent: unknown,
    args: { id: string; input: UpdateDocumentInput },
  ) => {
    const document = await prisma.document.findUnique({
      where: { id: args.id },
    });

    if (!document) {
      throw new GraphQLError("Document not found", {
        extensions: { code: "NOT_FOUND" },
      });
    }

    if (args.input.title !== undefined) {
      validateTitle(args.input.title);
    }

    if (args.input.content !== undefined) {
      validateContent(args.input.content);
    }

    return prisma.document.update({
      where: { id: args.id },
      data: {
        ...args.input,
        title:
          args.input.title !== undefined
            ? args.input.title.trim()
            : undefined,
        content:
          args.input.content !== undefined
            ? args.input.content.trim()
            : undefined,
      },
    });
  },

  deleteDocument: async (_parent: unknown, args: { id: string }) => {
    const document = await prisma.document.findUnique({
      where: { id: args.id },
    });

    if (!document) {
      throw new GraphQLError("Document not found", {
        extensions: { code: "NOT_FOUND" },
      });
    }

    return prisma.document.delete({
      where: { id: args.id },
    });
  },

  moveDocument: async (
    _parent: unknown,
    args: { id: string; collectionId: string },
  ) => {
    const document = await prisma.document.findUnique({
      where: { id: args.id },
    });

    if (!document) {
      throw new GraphQLError("Document not found", {
        extensions: { code: "NOT_FOUND" },
      });
    }

    const collection = await prisma.collection.findUnique({
      where: { id: args.collectionId },
    });

    if (!collection) {
      throw new GraphQLError("Collection not found", {
        extensions: { code: "NOT_FOUND" },
      });
    }

    return prisma.document.update({
      where: { id: args.id },
      data: { collectionId: args.collectionId },
    });
  },
};