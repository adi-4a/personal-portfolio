
const projects = [
  {
    number: "01",
    name: "SpendWise",
    description:
      "A personal expense tracking application that helps users organise and monitor their expenses.",
    technologies: ["React", "JavaScript", "CSS"],
    github: "https://github.com/shrirakshabhat6-pixel/SpendWise",
  },
  {
    number: "02",
    name: "UPI Guard",
    description:
      "A UPI fraud reporting portal that allows users to report incidents and track the status of their reports.",
    technologies: ["JavaScript", "Express", "Supabase"],
    github: "https://github.com/adi-4a/UPI-Fraud-Reporting-Portal",
  },
];

export default function Projects() {
  return (
    <main className="page-container">
      <p className="eyebrow">02 — MY WORK</p>
      <h1 className="page-title">
        Selected <span style={{ color: "var(--primary)" }}>projects.</span>
      </h1>
      <p className="page-description">
        A collection of projects I've worked on while learning and exploring
        software development.
      </p>

      <div className="grid">
        {projects.map((project) => (
          <article className="project-card" key={project.number}>
            <p className="eyebrow">PROJECT {project.number}</p>
            <h3>{project.name}</h3>
            <p>{project.description}</p>

            <div className="tech-list">
              {project.technologies.map((tech) => (
                <span className="tech-tag" key={tech}>
                  {tech}
                </span>
              ))}
            </div>

            <div className="project-links">
              <a href={project.github} target="_blank" rel="noreferrer">
                GitHub ↗
              </a>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
