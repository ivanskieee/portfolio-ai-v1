import { portfolioData } from "../data/portfolioData";

export default function Contact({ onOpenChat }: { onOpenChat: (prompt?: string) => void }) {
  return (
    <section id="contact" style={{ padding: "100px 0 140px" }}>
      <div className="container">
        <div style={{
          background: "var(--surface)",
          border: "1px solid var(--border)",
          borderRadius: "var(--radius-lg)",
          padding: "64px",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
        }}>
          {/* Background glow */}
          <div style={{
            position: "absolute",
            top: "50%", left: "50%",
            transform: "translate(-50%, -50%)",
            width: "400px", height: "200px",
            background: "radial-gradient(ellipse, rgba(0,229,255,0.05) 0%, transparent 70%)",
            pointerEvents: "none",
          }} />

          <div className="section-label" style={{ justifyContent: "center", marginBottom: "16px" }}>
            contact
          </div>

          <h2 style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(32px, 5vw, 56px)",
            fontWeight: 800,
            marginBottom: "16px",
            position: "relative",
          }}>
            Let's Build Something
          </h2>

          <p style={{
            fontFamily: "var(--font-mono)",
            fontSize: "13px",
            color: "var(--text-2)",
            marginBottom: "40px",
            maxWidth: "440px",
            margin: "0 auto 40px",
            lineHeight: 1.8,
            position: "relative",
          }}>
            Open to new opportunities, collaborations, and interesting projects.
            Talk to my AI or reach out directly.
          </p>

          <div style={{
            display: "flex",
            gap: "16px",
            justifyContent: "center",
            flexWrap: "wrap",
            position: "relative",
          }}>
            <button
              onClick={() => onOpenChat("How can I contact you?")}
              style={{
                background: "var(--accent)",
                border: "none",
                borderRadius: "var(--radius)",
                color: "var(--bg)",
                fontFamily: "var(--font-mono)",
                fontSize: "13px",
                padding: "12px 28px",
                cursor: "pointer",
                letterSpacing: "0.08em",
                boxShadow: "0 0 24px rgba(0,229,255,0.3)",
                transition: "all 0.2s",
              }}
              onMouseEnter={e => {
                e.currentTarget.style.boxShadow = "0 0 40px rgba(0,229,255,0.5)";
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.boxShadow = "0 0 24px rgba(0,229,255,0.3)";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              ask ai →
            </button>

            <a
              href={`mailto:${portfolioData.email}`}
              style={{
                background: "transparent",
                border: "1px solid var(--border-2)",
                borderRadius: "var(--radius)",
                color: "var(--text-2)",
                fontFamily: "var(--font-mono)",
                fontSize: "13px",
                padding: "12px 28px",
                letterSpacing: "0.08em",
                transition: "all 0.2s",
                display: "inline-block",
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = "var(--accent)";
                e.currentTarget.style.color = "var(--accent)";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = "var(--border-2)";
                e.currentTarget.style.color = "var(--text-2)";
              }}
            >
              send email
            </a>

            <a
              href={portfolioData.github}
              target="_blank"
              rel="noreferrer"
              style={{
                background: "transparent",
                border: "1px solid var(--border-2)",
                borderRadius: "var(--radius)",
                color: "var(--text-2)",
                fontFamily: "var(--font-mono)",
                fontSize: "13px",
                padding: "12px 28px",
                letterSpacing: "0.08em",
                transition: "all 0.2s",
                display: "inline-block",
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = "var(--accent)";
                e.currentTarget.style.color = "var(--accent)";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = "var(--border-2)";
                e.currentTarget.style.color = "var(--text-2)";
              }}
            >
              github
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}