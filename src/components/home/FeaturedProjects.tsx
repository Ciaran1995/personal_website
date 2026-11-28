import ProjectGrid, { ProjectGridSkeleton } from "../projects/ProjectGrid";
import { LinkButton } from "../ui/Button";
import type { Project } from "../../types";
import styles from "./FeaturedProjects.module.css";

type FeaturedProjectsProps = {
    projects: Project[];
    limit?: number;
    loading?: boolean;
};

const FeaturedProjects = ({ projects, limit = 3, loading = false }: FeaturedProjectsProps) => {
    if (loading) return <ProjectGridSkeleton count={limit} />;

    const featured = projects.filter(project => project.featured).slice(0, limit);
    if (featured.length === 0) return null;

    return (
        <div>
            <ProjectGrid projects={featured} />
            <div className={styles.more}>
                <LinkButton to="/projects" variant="ghost">All projects →</LinkButton>
            </div>
        </div>
    );
};

export default FeaturedProjects;
