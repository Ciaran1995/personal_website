import ProjectCard from "./ProjectCard";
import CardSkeleton from "../ui/CardSkeleton";
import type { Project } from "../../types";
import styles from "./ProjectGrid.module.css";

type ProjectGridProps = {
    projects: Project[];
    headingLevel?: "h2" | "h3";
};

const ProjectGrid = ({ projects, headingLevel }: ProjectGridProps) => (
    <ul className={styles.grid}>
        {projects.map(project => (
            <li key={project.slug}>
                <ProjectCard project={project} headingLevel={headingLevel} />
            </li>
        ))}
    </ul>
);

type ProjectGridSkeletonProps = {
    count?: number;
};

export const ProjectGridSkeleton = ({ count = 3 }: ProjectGridSkeletonProps) => (
    <ul className={styles.grid} aria-busy="true" aria-label="Loading projects">
        {Array.from({ length: count }, (_, index) => (
            <li key={index}>
                <CardSkeleton />
            </li>
        ))}
    </ul>
);

export default ProjectGrid;
