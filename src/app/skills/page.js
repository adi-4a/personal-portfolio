
const skillGroups = [
  {
    title: "Programming Languages",
    number: "01",
    skills: ["C", "C++"],
  },
  {
    title: "Development Tools",
    number: "02",
    skills: ["Git", "GitHub"],
  },
];

export default function Skills() {
  return (
    <main className="page-container">
      <p className="eyebrow">04 — MY TOOLKIT</p>

      <h1 className="page-title">
        Skills & <span style={{ color: "var(--primary)" }}>tools.</span>
      </h1>

      <p className="page-description">
        The programming languages and tools I've been learning and using
        throughout my Computer Science journey.
      </p>

      <div className="grid">
        {skillGroups.map((group) => (
          <section className="card" key={group.number}>
            <p className="eyebrow">{group.number} — SKILLS</p>
            <h2 className="section-title">{group.title}</h2>

            <div className="skill-list">
              {group.skills.map((skill) => (
                <span className="skill-item" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </section>
        ))}
      </div>

      <p style={{ color: "var(--muted)", marginTop: "35px", fontSize: "13px" }}>
        I'm continuously learning and expanding my technical skill set.
      </p>
    </main>
  );
}
