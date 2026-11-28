import projects from "../../data/projects";
import { createStaticProjectsSource } from "./staticProjectsSource";
import type { ProjectsSource } from "./types";

// Swap point: replace with an API-backed source once the backend exists.
export const projectsSource: ProjectsSource = createStaticProjectsSource(projects);

export type { ProjectsSource } from "./types";
