import { GraphQLError } from "graphql";

export function validateTitle(title: string): void {
  if (!title.trim()) {
    throw new GraphQLError("Title cannot be empty", {
      extensions: { code: "BAD_USER_INPUT" },
    });
  }
}

export function validateContent(content: string): void {
  if (!content.trim()) {
    throw new GraphQLError("Content cannot be empty", {
      extensions: { code: "BAD_USER_INPUT" },
    });
  }
}

export function validateSlug(slug: string): void {
  const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

  if (!slugPattern.test(slug)) {
    throw new GraphQLError("Invalid slug format", {
      extensions: { code: "BAD_USER_INPUT" },
    });
  }
}

export function validateName(name: string): void {
  if (!name.trim()) {
    throw new GraphQLError("Collection name cannot be empty", {
      extensions: { code: "BAD_USER_INPUT" },
    });
  }
}