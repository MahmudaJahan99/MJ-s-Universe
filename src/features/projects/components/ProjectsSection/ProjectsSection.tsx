import { projects } from "../../data/projects.data";
import ProjectCard from "../ProjectCard/ProjectCard";

import styles from "./ProjectsSection.module.css";

const ProjectsSection = () => {
  return (
    <section
      id="projects"
      className={styles.projects}
      aria-labelledby="projects-title"
    >
      <div className={styles.container}>
        <h2 id="projects-title" className={styles.sectionTitle}>
          IDEAS BROUGHT INTO EXISTENCE
        </h2>

        {/* Projects Display */}
        <div className={styles.projectsGrid}>
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
