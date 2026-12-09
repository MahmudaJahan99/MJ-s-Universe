import type { Project } from "../../types/project.types";
import ProjectPreview from "./ProjectPreview/ProjectPreview";

import styles from "./ProjectCard.module.css";

interface ProjectCardProps {
  project: Project;
}

const ProjectCard = ({ project }: ProjectCardProps) => {
  return (
    <article className={`${styles.card}`} data-size={project.size}>
      {/* Project title and category */}
      <header className={styles.header}>
        <h3 className={styles.title}>{project.title}</h3>

        <span className={styles.category}>{project.category}</span>
      </header>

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
      <div className={styles.details}>
        <p className={styles.description}>{project.description}</p>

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
