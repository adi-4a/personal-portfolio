
const projects = [
  {
    number: "01",
    name: "SpendWise",
    type: "Personal Finance",
    description:
      "An expense tracking application designed to help users organise their spending and keep track of their finances.",
    technologies: ["React", "JavaScript", "CSS"],
    github: "https://github.com/shrirakshabhat6-pixel/SpendWise",
  },
  {
    number: "02",
    name: "UPI Guard",
    type: "Web Application",
    description:
      "A UPI fraud reporting portal where users can submit fraud reports and track their reported incidents.",
    technologies: ["JavaScript", "Express", "Supabase"],
    github: "https://github.com/adi-4a/UPI-Fraud-Reporting-Portal",
  },
];

export default function Home() {
  return (
    <main>
      {/* HERO */}
      <section className="home-hero" id="home">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="eyebrow-line"></span>
            COMPUTER SCIENCE ENGINEERING STUDENT
          </p>

          <h1>
            Curious mind.
            <br />
            <span>Creative</span> builder.
          </h1>

          <p className="hero-description">
            Hello, I'm a Computer Science Engineering student who enjoys
            exploring technology, solving problems and turning ideas into
            practical projects.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="primary-btn">
              Explore my work <span>↗</span>
            </a>

            <a href="/contact" className="text-link">
              Get in touch <span>↗</span>
            </a>
          </div>

          <div className="hero-socials">
            <a
              href="https://github.com/shrirakshabhat6-pixel"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>
            <span className="social-divider">/</span>
            <a href="/contact">Contact ↗</a>
          </div>
        </div>

        <div className="hero-art">
          <div className="art-topline">
            <span>PORTFOLIO — 2026</span>
            <span>BASED IN INDIA</span>
          </div>

          <div className="art-main">
            <div className="art-circle">
              <span className="art-initials">CS</span>
              <span className="art-orbit orbit-one"></span>
              <span className="art-orbit orbit-two"></span>
            </div>

            <span className="art-star">✳</span>
            <span className="art-caption">LEARNING · BUILDING · GROWING</span>
          </div>

          <div className="art-bottomline">
            <span>THIRD SEMESTER</span>
            <span>SCROLL TO EXPLORE ↓</span>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="intro-section" id="about">
        <div className="section-heading">
          <p className="eyebrow">01 — A LITTLE ABOUT ME</p>
          <h2>
            Learning today,
            <br />
            <span>building for tomorrow.</span>
          </h2>
        </div>

        <div className="intro-content">
          <p>
            I'm pursuing a B.E. in Computer Science Engineering at Sahyadri
            College of Engineering & Management, Mangaluru.
          </p>
          <p>
            I enjoy learning how software works, experimenting with
            development and creating projects that solve everyday problems.
            I'm currently focused on strengthening my fundamentals and
            growing as a developer.
          </p>
          <a href="/about" className="underlined-link">
            More about me <span>↗</span>
          </a>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="projects-section" id="projects">
        <div className="section-top">
          <div>
            <p className="eyebrow">02 — SELECTED WORK</p>
            <h2>Things I've <span>built.</span></h2>
          </div>
          <a href="/projects" className="underlined-link">
            All projects ↗
          </a>
        </div>

        <div className="home-project-grid">
          {projects.map((project) => (
            <article className="home-project-card" key={project.number}>
              <div className="project-card-top">
                <span className="project-number">{project.number}</span>
                <span className="project-type">{project.type}</span>
              </div>

              <div className="project-card-content">
                <h3>{project.name}</h3>
                <p>{project.description}</p>

                <div className="project-tech">
                  {project.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </div>

              <div className="project-card-bottom">
                <span>PROJECT</span>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`View ${project.name} on GitHub`}
                >
                  View on GitHub ↗
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* SKILLS */}
      <section className="skills-section" id="skills">
        <div className="skills-heading">
          <p className="eyebrow">03 — MY TOOLKIT</p>
          <h2>Tools I work <span>with.</span></h2>
          <p>
            The technologies and tools I'm learning and using as I continue
            developing my skills.
          </p>
        </div>

        <div className="skills-grid">
          <div className="skill-group">
            <span className="skill-index">01</span>
            <div>
              <h3>Programming</h3>
              <p>C</p>
              <p>C++</p>
            </div>
          </div>

          <div className="skill-group">
            <span className="skill-index">02</span>
            <div>
              <h3>Tools</h3>
              <p>Git</p>
              <p>GitHub</p>
            </div>
          </div>
        </div>

        <a href="/skills" className="underlined-link">
          Explore my skills ↗
        </a>
      </section>

      {/* CONTACT BANNER */}
      <section className="home-contact" id="contact">
        <p className="eyebrow">04 — WHAT'S NEXT?</p>
        <h2>
          Have something
          <br />
          <span>in mind?</span>
        </h2>
        <p>
          I'm always open to learning, collaborating and connecting with
          people who enjoy building things.
        </p>
        <a href="/contact" className="contact-cta">
          Let's talk <span>↗</span>
        </a>
      </section>
    </main>
  );
}
