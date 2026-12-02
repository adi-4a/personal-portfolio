
export default function ProjectCard({
  title,
  description,
  technologies,
  github,
  demo,
}) {
  return (
    <div className="project-card">
      <h3>{title}</h3>

      <p>{description}</p>

      <div className="tech-list">
        {technologies.map((tech, index) => (
          <span className="tech-tag" key={index}>
            {tech}
          </span>
        ))}
      </div>

      <div className="project-links">
        {github && (
          <a href={github} target="_blank" rel="noreferrer">
            GitHub ↗
          </a>
        )}

        {demo && (
          <a href={demo} target="_blank" rel="noreferrer">
            Live Demo ↗
          </a>
        )}
      </div>
    </div>
  );
}
