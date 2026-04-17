import { useState, useEffect } from "react";

const links = ["About", "Skills", "Projects", "Contact"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      padding: "0 32px",
      height: "60px",
      display: "flex", alignItems: "center", justifyContent: "space-between",
      background: scrolled ? "rgba(8,12,16,0.9)" : "transparent",
      borderBottom: scrolled ? "1px solid var(--border)" : "1px solid transparent",
      backdropFilter: scrolled ? "blur(12px)" : "none",
      transition: "all 0.3s ease",
    }}>
      {/* Logo */}
      <span style={{
        fontFamily: "var(--font-mono)",
        fontSize: "13px",
        color: "var(--accent)",
        letterSpacing: "0.1em",
      }}>
        &lt;Ivan Brilata /&gt;
      </span>

      {/* Nav links */}
      <div style={{ display: "flex", gap: "32px" }}>
        {links.map((l) => (
          <a
            key={l}
            href={`#${l.toLowerCase()}`}
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "12px",
              color: "var(--text-2)",
              letterSpacing: "0.1em",
              transition: "color 0.2s",
              textTransform: "lowercase",
            }}
            onMouseEnter={e => (e.currentTarget.style.color = "var(--accent)")}
            onMouseLeave={e => (e.currentTarget.style.color = "var(--text-2)")}
          >
            .{l.toLowerCase()}()
          </a>
        ))}
      </div>
    </nav>
  );
}