import type { Project } from "../types";

// TODO: replace placeholder projects with real ones.
const projects: Project[] = [
    {
        slug: "project-one",
        title: "Project one",
        summary: "A short, one or two sentence summary of what the project does and why it's interesting.",
        tags: ["Python", "Machine learning"],
        status: "complete",
        featured: true,
    },
    {
        slug: "project-two",
        title: "Project two",
        summary: "A short, one or two sentence summary of what the project does and why it's interesting.",
        tags: ["LLMs", "FastAPI"],
        status: "in-progress",
        featured: true,
    },
    {
        slug: "project-three",
        title: "Project three",
        summary: "A short, one or two sentence summary of what the project does and why it's interesting.",
        tags: ["Data visualisation", "React"],
        status: "complete",
        featured: true,
    },
    {
        slug: "project-four",
        title: "Project four",
        summary: "A short, one or two sentence summary of what the project does and why it's interesting.",
        tags: ["Physics", "Simulation"],
        status: "archived",
        featured: false,
    },
];

export default projects;
