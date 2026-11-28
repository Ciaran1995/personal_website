import type { Project } from "../types";

// Unique tags across all projects, sorted alphabetically (case-insensitive).
export const collectTags = (projects: Project[]): string[] =>
    [...new Set(projects.flatMap(project => project.tags))].sort((a, b) =>
        a.localeCompare(b, undefined, { sensitivity: "base" }),
    );

export const filterByTag = (projects: Project[], tag: string | null): Project[] =>
    tag ? projects.filter(project => project.tags.includes(tag)) : projects;
