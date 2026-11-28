import ProjectCard from "../projects/ProjectCard";
import { LinkButton } from "../ui/Button";
import type { Project } from "../../types";
import styles from "./FeaturedProjects.module.css";

type FeaturedProjectsProps = {
    projects: Project[];
    limit?: number;
};

const FeaturedProjects = ({ projects, limit = 3 }: FeaturedProjectsProps) => {
    const featured = projects.filter(project => project.featured).slice(0, limit);
    if (featured.length === 0) return null;

    return (
        <div>
            <ul className={styles.grid}>
                {featured.map(project => (
                    <li key={project.slug}>
                        <ProjectCard project={project} />
                    </li>
                ))}
            </ul>
            <div className={styles.more}>
                <LinkButton to="/projects" variant="ghost">All projects →</LinkButton>
            </div>
        </div>
    );
};

export default FeaturedProjects;
