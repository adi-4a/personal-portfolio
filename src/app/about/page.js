
export default function About() {
  return (
    <main className="page-container">
      <p className="eyebrow">01 — GET TO KNOW ME</p>

      <h1 className="page-title">
        A little about <span style={{ color: "var(--primary)" }}>me.</span>
      </h1>

      <p className="page-description">
        I'm a Computer Science Engineering student at Sahyadri College of
        Engineering & Management, Mangaluru. I'm interested in technology,
        programming and building useful digital experiences.
      </p>

      <div className="grid">
        <div className="card">
          <p className="eyebrow">MY BACKGROUND</p>
          <h2 className="section-title">Education</h2>
          <h3>Bachelor of Engineering</h3>
          <p>Computer Science and Engineering</p>
          <p style={{ color: "var(--muted)", marginTop: "10px" }}>
            Sahyadri College of Engineering & Management, Mangaluru
          </p>
          <p style={{ color: "var(--muted)", marginTop: "5px" }}>
            Currently pursuing my degree.
          </p>
        </div>

        <div className="card">
          <p className="eyebrow">WHAT INTERESTS ME</p>
          <h2 className="section-title">My Interests</h2>
          <p>Software development</p>
          <p>Web technologies</p>
          <p>Problem solving</p>
          <p>Learning new technologies</p>
        </div>
      </div>

      <div style={{ marginTop: "45px" }}>
        <p className="eyebrow">LOOKING AHEAD</p>
        <h2 className="section-title">My Goals</h2>
        <p className="page-description">
          I want to strengthen my programming fundamentals, gain practical
          experience through projects and collaboration, and continue growing
          into a confident software developer.
        </p>
      </div>
    </main>
  );
}
