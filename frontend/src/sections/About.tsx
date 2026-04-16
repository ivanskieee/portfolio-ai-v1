import { portfolioData } from "../data/portfolioData";

export default function About({ onOpenChat }: { onOpenChat: (prompt?: string) => void }) {
  return (
    <section id="about" style={{ padding: "100px 0" }}>
      <div className="container">
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "80px",
          alignItems: "center",
        }}>
          {/* Left */}
          <div>
            <div className="section-label">about</div>
            <h2 style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(32px, 4vw, 48px)",
              fontWeight: 800,
              marginBottom: "24px",
              lineHeight: 1.1,
            }}>
              Who I Am
            </h2>
            <p style={{
              fontFamily: "var(--font-mono)",
              fontSize: "13px",
              color: "var(--text-2)",
              lineHeight: 1.9,
              marginBottom: "32px",
              whiteSpace: "pre-line",
            }}>
              {portfolioData.about}
            </p>

            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              {[
                { label: "Ask about me", prompt: "Tell me about yourself" },
                { label: "What can you offer?", prompt: "What can you offer?" },
              ].map(({ label, prompt }) => (
                <button
                  key={label}
                  onClick={() => onOpenChat(prompt)}
                  style={{
                    background: "var(--accent-dim)",
                    border: "1px solid var(--border)",
                    borderRadius: "var(--radius)",
                    color: "var(--accent)",
                    fontFamily: "var(--font-mono)",
                    fontSize: "11px",
                    padding: "8px 16px",
                    cursor: "pointer",
                    letterSpacing: "0.06em",
                    transition: "all 0.2s",
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = "var(--accent)";
                    e.currentTarget.style.background = "rgba(0,229,255,0.14)";
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = "var(--border)";
                    e.currentTarget.style.background = "var(--accent-dim)";
                  }}
                >
                  <span style={{ opacity: 0.6 }}>▶</span> {label}
                </button>
              ))}
            </div>
          </div>

          {/* Right — terminal card */}
          <div style={{
            background: "var(--surface)",
            border: "1px solid var(--border)",
            borderRadius: "var(--radius-lg)",
            overflow: "hidden",
          }}>
            {/* Terminal bar */}
            <div style={{
              background: "var(--surface-2)",
              borderBottom: "1px solid var(--border)",
              padding: "10px 16px",
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}>
              {["#ff5f57", "#ffbd2e", "#28c840"].map((c) => (
                <span key={c} style={{
                  width: "10px", height: "10px",
                  borderRadius: "50%",
                  background: c,
                }} />
              ))}
              <span style={{
                fontFamily: "var(--font-mono)",
                fontSize: "11px",
                color: "var(--text-3)",
                marginLeft: "8px",
              }}>
                about.json
              </span>
            </div>

            {/* Terminal content */}
            <pre style={{
              fontFamily: "var(--font-mono)",
              fontSize: "12px",
              padding: "20px",
              color: "var(--text-2)",
              lineHeight: 1.8,
              margin: 0,
              overflow: "auto",
            }}>
              <span style={{ color: "var(--text-3)" }}>{"{"}</span>{"\n"}
              {"  "}<span style={{ color: "var(--accent)" }}>"name"</span>
              <span style={{ color: "var(--text-3)" }}>: </span>
              <span style={{ color: "#a8ff78" }}>"{portfolioData.name}"</span>,{"\n"}
              {"  "}<span style={{ color: "var(--accent)" }}>"title"</span>
              <span style={{ color: "var(--text-3)" }}>: </span>
              <span style={{ color: "#a8ff78" }}>"{portfolioData.title}"</span>,{"\n"}
              {"  "}<span style={{ color: "var(--accent)" }}>"location"</span>
              <span style={{ color: "var(--text-3)" }}>: </span>
              <span style={{ color: "#a8ff78" }}>"{portfolioData.location}"</span>,{"\n"}
              {"  "}<span style={{ color: "var(--accent)" }}>"experience"</span>
              <span style={{ color: "var(--text-3)" }}>: </span>
              <span style={{ color: "#ffd700" }}>1</span>,{"\n"}
              {"  "}<span style={{ color: "var(--accent)" }}>"available"</span>
              <span style={{ color: "var(--text-3)" }}>: </span>
              <span style={{ color: "#ff7f7f" }}>true</span>,{"\n"}
              {"  "}<span style={{ color: "var(--accent)" }}>"email"</span>
              <span style={{ color: "var(--text-3)" }}>: </span>
              <span style={{ color: "#a8ff78" }}>"{portfolioData.email}"</span>{"\n"}
              <span style={{ color: "var(--text-3)" }}>{"}"}</span>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}