import { useEffect, useState } from "react";
import { projectsSource, type ProjectsSource } from "../services/projects";
import type { Project } from "../types";

type ProjectsState =
    | { status: "loading"; projects: Project[] }
    | { status: "ready"; projects: Project[] }
    | { status: "error"; projects: Project[] };

const useProjects = (source: ProjectsSource = projectsSource): ProjectsState => {
    const [state, setState] = useState<ProjectsState>({ status: "loading", projects: [] });

    useEffect(() => {
        let cancelled = false;
        source.list().then(
            projects => {
                if (!cancelled) setState({ status: "ready", projects });
            },
            () => {
                if (!cancelled) setState({ status: "error", projects: [] });
            },
        );
        return () => {
            cancelled = true;
        };
    }, [source]);

    return state;
};

export default useProjects;
