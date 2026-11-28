import { useState } from "react";
import PageHeader from "../components/ui/PageHeader";
import Section from "../components/ui/Section";
import EmptyState from "../components/ui/EmptyState";
import { Button } from "../components/ui/Button";
import TagFilter from "../components/projects/TagFilter";
import ProjectGrid, { ProjectGridSkeleton } from "../components/projects/ProjectGrid";
import useProjects from "../hooks/useProjects";
import { collectTags, filterByTag } from "../utils/projects";
import styles from "./ProjectsPage.module.css";

const ProjectsPage = () => {
  const { status, projects } = useProjects();
  const [tag, setTag] = useState<string | null>(null);

  const tags = collectTags(projects);
  const visible = filterByTag(projects, tag);

  const renderContent = () => {
    if (status === "loading") return <ProjectGridSkeleton />;
    if (status === "error") {
      return <EmptyState title="Couldn't load projects">Please try again later.</EmptyState>;
    }
    if (projects.length === 0) return <EmptyState title="Projects coming soon" />;
    if (visible.length === 0) {
      return (
        <EmptyState
          title={`No projects tagged “${tag}”`}
          action={<Button variant="secondary" onClick={() => setTag(null)}>Show all projects</Button>}
        />
      );
    }
    return <ProjectGrid projects={visible} headingLevel="h2" />;
  };

  return (
    <>
      <PageHeader
        eyebrow="Projects"
        title="Projects"
        intro="Things I've built, explored and experimented with."
      />
      <Section>
        {status === "ready" && tags.length > 0 && (
          <div className={styles.toolbar}>
            <TagFilter tags={tags} selected={tag} onChange={setTag} />
            <p className={styles.count} role="status">
              Showing {visible.length} of {projects.length} projects
            </p>
          </div>
        )}
        {renderContent()}
      </Section>
    </>
  );
};

export default ProjectsPage;
