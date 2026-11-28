import type { Project } from "../../types";
import type { ProjectsSource } from "./types";

export const createStaticProjectsSource = (projects: Project[]): ProjectsSource => ({
    list: async () => projects,
});
