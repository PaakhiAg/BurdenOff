import { describe, expect, test } from "bun:test";
import {
  validateContent,
  validateName,
  validateSlug,
  validateTitle,
} from "../../src/utils/validation";

describe("validation", () => {
  test("accepts a valid title", () => {
    expect(() => validateTitle("GraphQL Guide")).not.toThrow();
  });

  test("rejects an empty title", () => {
    expect(() => validateTitle("   ")).toThrow("Title cannot be empty");
  });

  test("rejects empty content", () => {
    expect(() => validateContent("   ")).toThrow("Content cannot be empty");
  });

  test("accepts a valid slug", () => {
    expect(() => validateSlug("project-docs")).not.toThrow();
  });

  test("rejects a malformed slug", () => {
    expect(() => validateSlug("Project Docs!")).toThrow(
      "Invalid slug format",
    );
  });

  test("rejects an empty collection name", () => {
    expect(() => validateName("   ")).toThrow(
      "Collection name cannot be empty",
    );
  });
});