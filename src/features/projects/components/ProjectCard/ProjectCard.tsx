import type { CSSProperties } from "react";
import type { Project } from "../../types/project.types";
import ProjectPreview from "./ProjectPreview/ProjectPreview";

import styles from "./ProjectCard.module.css";

interface ProjectCardProps {
  project: Project;
}

const ProjectCard = ({ project }: ProjectCardProps) => {
  const cardStyle = project.previewBackground
    ? ({ "--preview-bg": project.previewBackground } as CSSProperties)
    : undefined;

  return (
    <article
      className={`${styles.card}`}
      data-size={project.size}
      style={cardStyle}
    >
      {/* Interactive screenshot showcase */}
      <ProjectPreview
        screenshots={project.screenshots}
        tagline={project.tagline}
        title={project.title}
        liveUrl={project.liveUrl}
        githubUrl={project.githubUrl}
        size={project.size}
      />

      {/* Project details */}
      <div className={styles.info}>
        {/* Project header */}
        <header className={styles.header}>
          <h3 className={styles.title}>{project.title}</h3>
          <span className={styles.category}>{project.category}</span>
        </header>
        
        {/* Technology pills */}
        <ul className={styles.technologies} aria-label="Technologies used">
          {project.technologies.map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
        </ul>
      </div>
    </article>
  );
};

export default ProjectCard;
