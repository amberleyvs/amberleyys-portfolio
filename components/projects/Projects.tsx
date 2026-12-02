import { ProjectCard } from "@/components/projects/ProjectCard";
import { projects } from "@/lib/content";
import styles from "./Projects.module.css";

export function Projects() {
  return (
    <section id="projects" className="container" aria-labelledby="work-heading">
      <div className={`reveal ${styles.header}`}>
        <h2 id="work-heading" className={styles.heading}>
          Projects
        </h2>
      </div>

      <ul id="project-list" role="list" className={`reveal-group ${styles.grid}`}>
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </ul>
    </section>
  );
}
