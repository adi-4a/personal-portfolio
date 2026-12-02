
export default function Experience() {
  return (
    <main className="page-container">
      <p className="eyebrow">03 — MY JOURNEY</p>

      <h1 className="page-title">
        Learning through <span style={{ color: "var(--primary)" }}>doing.</span>
      </h1>

      <p className="page-description">
        My journey so far has been focused on academic learning,
        experimenting with code and developing practical projects.
      </p>

      <div className="card">
        <p className="eyebrow">CURRENTLY</p>
        <h2 className="section-title">Computer Science Engineering Student</h2>
        <p style={{ color: "var(--muted)", lineHeight: "1.9" }}>
          Sahyadri College of Engineering & Management, Mangaluru
        </p>
        <p style={{ color: "var(--muted)", marginTop: "15px", lineHeight: "1.9" }}>
          Building my understanding of programming and software development
          through coursework, independent learning and hands-on projects.
        </p>
      </div>

      <div style={{ marginTop: "35px" }}>
        <p className="eyebrow">WHAT I'M WORKING TOWARDS</p>
        <h2 className="section-title">Growing as a developer</h2>
        <p className="page-description">
          Improving my coding skills, exploring development tools and
          preparing to take on internship and collaborative project
          opportunities.
        </p>
      </div>
    </main>
  );
}
