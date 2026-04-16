import { portfolioData } from "../data/portfolioData";

export default function Projects({ onOpenChat }: { onOpenChat: (prompt?: string) => void }) {
  return (
    <section id="projects" style={{ padding: "100px 0" }}>
      <div className="container">
        <div className="section-label">projects</div>
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          marginBottom: "48px",
          flexWrap: "wrap",
          gap: "16px",
        }}>
          <h2 style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(32px, 4vw, 48px)",
            fontWeight: 800,
            lineHeight: 1.1,
          }}>
            Featured Work
          </h2>
          <button
            onClick={() => onOpenChat("Tell me more about your projects")}
            style={{
              background: "none",
              border: "1px solid var(--border-2)",
              borderRadius: "var(--radius)",
              color: "var(--text-3)",
              fontFamily: "var(--font-mono)",
              fontSize: "11px",
              padding: "8px 14px",
              cursor: "pointer",
              transition: "all 0.2s",
              letterSpacing: "0.06em",
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = "var(--accent)";
              e.currentTarget.style.color = "var(--accent)";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = "var(--border-2)";
              e.currentTarget.style.color = "var(--text-3)";
            }}
          >
            ask ai about projects ↗
          </button>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "20px",
        }}>
          {portfolioData.projects.map((project, i) => (
            <div
              key={project.name}
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: "var(--radius-lg)",
                padding: "28px",
                display: "flex",
                flexDirection: "column",
                gap: "16px",
                transition: "border-color 0.2s, transform 0.2s",
                position: "relative",
                overflow: "hidden",
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLDivElement).style.borderColor = "var(--accent-2)";
                (e.currentTarget as HTMLDivElement).style.transform = "translateY(-4px)";
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLDivElement).style.borderColor = "var(--border)";
                (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
              }}
            >
              {/* Accent line top */}
              <div style={{
                position: "absolute",
                top: 0, left: "28px",
                width: "40px", height: "2px",
                background: "var(--accent)",
                borderRadius: "0 0 2px 2px",
              }} />

              {/* Header */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <h3 style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 700,
                  fontSize: "20px",
                  color: "var(--text)",
                }}>
                  {project.name}
                </h3>
                <span style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "10px",
                  color: project.status === "Live" ? "#28c840"
                    : project.status === "Open Source" ? "var(--accent)"
                    : "#ffbd2e",
                  border: `1px solid currentColor`,
                  borderRadius: "var(--radius)",
                  padding: "2px 8px",
                  flexShrink: 0,
                }}>
                  {project.status}
                </span>
              </div>

              <p style={{
                fontFamily: "var(--font-mono)",
                fontSize: "12px",
                color: "var(--text-2)",
                lineHeight: 1.8,
                flex: 1,
              }}>
                {project.description}
              </p>

              {/* Tech tags */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                {project.tech.map((t) => (
                  <span key={t} style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "10px",
                    color: "var(--accent-2)",
                    background: "var(--accent-dim)",
                    borderRadius: "var(--radius)",
                    padding: "3px 8px",
                    letterSpacing: "0.04em",
                  }}>
                    {t}
                  </span>
                ))}
              </div>

              <a
                href={project.link}
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "11px",
                  color: "var(--text-3)",
                  borderTop: "1px solid var(--border)",
                  paddingTop: "12px",
                  transition: "color 0.2s",
                  letterSpacing: "0.05em",
                }}
                onMouseEnter={e => (e.currentTarget.style.color = "var(--accent)")}
                onMouseLeave={e => (e.currentTarget.style.color = "var(--text-3)")}
              >
                view project →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}