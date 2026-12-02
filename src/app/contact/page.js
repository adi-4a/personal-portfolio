
export default function Contact() {
  return (
    <main className="page-container">
      <p className="eyebrow">06 — GET IN TOUCH</p>

      <h1 className="page-title">
        Let's start a <span style={{ color: "var(--primary)" }}>conversation.</span>
      </h1>

      <p className="page-description">
        Interested in connecting, discussing projects or exploring
        opportunities? You can find me here.
      </p>

      <div className="grid">
        <div className="card">
          <p className="eyebrow">GITHUB</p>
          <h2 className="section-title">Explore my work</h2>
          <p style={{ color: "var(--muted)", marginBottom: "20px" }}>
            Take a look at my projects and code.
          </p>
          <a
            className="underlined-link"
            href="https://github.com/shrirakshabhat6-pixel"
            target="_blank"
            rel="noreferrer"
          >
            Visit GitHub ↗
          </a>
        </div>

        <div className="card">
          <p className="eyebrow">COLLABORATION</p>
          <h2 className="section-title">Open to learning</h2>
          <p style={{ color: "var(--muted)", lineHeight: "1.9" }}>
            Always interested in learning from others, collaborating on
            projects and exploring new opportunities.
          </p>
        </div>
      </div>
    </main>
  );
}
