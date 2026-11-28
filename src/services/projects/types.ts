import type { Project } from "../../types";

// The UI only depends on this interface. Today it's backed by projects.ts;
// later an API-backed source (FastAPI + GitHub) can replace it.
export interface ProjectsSource {
    list(): Promise<Project[]>;
}
