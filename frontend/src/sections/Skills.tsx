import { portfolioData } from "../data/portfolioData";

export default function Skills({ onOpenChat }: { onOpenChat: (prompt?: string) => void }) {
  return (
    <section id="skills" style={{ padding: "100px 0" }}>
      <div className="container">
        <div className="section-label">skills</div>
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
            Tech Stack
          </h2>
          <button
            onClick={() => onOpenChat("What technologies do you know best?")}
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
            ask ai about skills ↗
          </button>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "16px",
        }}>
          {portfolioData.skills.map((group) => (
            <div
              key={group.category}
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: "var(--radius-lg)",
                padding: "24px",
                transition: "border-color 0.2s, transform 0.2s",
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLDivElement).style.borderColor = "var(--border-2)";
                (e.currentTarget as HTMLDivElement).style.transform = "translateY(-3px)";
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLDivElement).style.borderColor = "var(--border)";
                (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
              }}
            >
              <div style={{
                fontFamily: "var(--font-mono)",
                fontSize: "10px",
                color: "var(--accent)",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                marginBottom: "16px",
              }}>
                .{group.category.toLowerCase()}
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {group.items.map((item) => (
                  <span
                    key={item}
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "11px",
                      color: "var(--text-2)",
                      background: "var(--bg-3)",
                      border: "1px solid var(--border)",
                      borderRadius: "var(--radius)",
                      padding: "4px 10px",
                    }}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}