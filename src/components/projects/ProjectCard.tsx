import Card from "../ui/Card";
import Tag from "../ui/Tag";
import ExternalLink from "../ui/ExternalLink";
import type { Project, ProjectStatus } from "../../types";
import styles from "./ProjectCard.module.css";

const statusLabels: Record<ProjectStatus, string> = {
    "in-progress": "In progress",
    complete: "Complete",
    archived: "Archived",
};

type ProjectCardProps = {
    project: Project;
    headingLevel?: "h2" | "h3";
};

const ProjectCard = ({ project, headingLevel: Heading = "h3" }: ProjectCardProps) => (
    <Card as="article" interactive className={styles.card}>
        {project.image && <img src={project.image} alt="" className={styles.image} />}
        <p className={`${styles.status} ${styles[project.status]}`}>{statusLabels[project.status]}</p>
        <Heading className={styles.title}>{project.title}</Heading>
        <p className={styles.summary}>{project.summary}</p>
        {project.tags.length > 0 && (
            <ul className={styles.tags} aria-label="Tags">
                {project.tags.map(tag => <li key={tag}><Tag>{tag}</Tag></li>)}
            </ul>
        )}
        {(project.repoUrl || project.demoUrl) && (
            <div className={styles.links}>
                {project.repoUrl && <ExternalLink href={project.repoUrl}>Code</ExternalLink>}
                {project.demoUrl && <ExternalLink href={project.demoUrl}>Live demo</ExternalLink>}
            </div>
        )}
    </Card>
);

export default ProjectCard;
