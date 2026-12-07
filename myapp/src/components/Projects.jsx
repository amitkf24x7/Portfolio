import projects from "../data/projects";
import ProjectCard from "./ProjectCard";
import SectionHeading from "./SectionHeading";

const Projects = () => {
  return (
    <section
      id="projects"
      className="py-24"
    >
      <SectionHeading
        title="Projects"
        subtitle="Selected work and research"
      />

      <div
        className="
        grid
        md:grid-cols-2
        gap-8
      "
      >
        {projects.map((project) => (
          <ProjectCard
            key={project.title}
            project={project}
          />
        ))}
      </div>
    </section>
  );
};

export default Projects;