import { projects } from "../data/resumeData";
import SectionWrapper from "../components/layout/SectionWrapper";
import ProjectCard from "../components/ui/ProjectCard";
import "./Projects.css";

function Projects() {
  return (
    <SectionWrapper
      id="projects"
      eyebrow="Projects"
      title="Things I've Built"
    >
      <div className="projects-grid">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </SectionWrapper>
  );
}

export default Projects;
