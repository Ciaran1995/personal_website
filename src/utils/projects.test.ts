import { describe, expect, it } from "vitest";
import { collectTags, filterByTag } from "./projects";
import type { Project } from "../types";

const makeProject = (slug: string, tags: string[]): Project => ({
    slug,
    title: slug,
    summary: "",
    tags,
    status: "complete",
    featured: false,
});

const projects = [
    makeProject("a", ["Python", "ml"]),
    makeProject("b", ["React", "Python"]),
    makeProject("c", []),
];

describe("project tag helpers", () => {
    it("collects unique tags sorted case-insensitively", () => {
        expect(collectTags(projects)).toEqual(["ml", "Python", "React"]);
    });

    it("filters projects by tag, or returns all when no tag is selected", () => {
        expect(filterByTag(projects, "Python").map(p => p.slug)).toEqual(["a", "b"]);
        expect(filterByTag(projects, null)).toBe(projects);
    });
});
