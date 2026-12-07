import {
  FaGithub,
  FaExternalLinkAlt
} from "react-icons/fa";

const ProjectCard = ({ project }) => {
  return (
    <div
      className="
      project-card
      "
    >
      <h3 className="text-2xl font-bold">
        {project.title}
      </h3>

      <p className="mt-5 text-slate-400">
        {project.description}
      </p>

      <div
        className="
        flex
        flex-wrap
        gap-2
        mt-5
        "
      >
        {project.tech?.map((tech) => (
          <span
            key={tech}
            className="tech-chip"
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="flex gap-5 mt-8">
        <a href={project.github}>
          <FaGithub />
        </a>

        {project.live && (
          <a href={project.live}>
            <FaExternalLinkAlt />
          </a>
        )}
      </div>
    </div>
  );
};

export default ProjectCard;