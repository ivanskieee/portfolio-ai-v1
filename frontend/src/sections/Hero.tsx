import { useState, useEffect, useRef } from "react";
import { portfolioData } from "../data/portfolioData";
import SnakeJourney from "./SnakeJourney";

const ROLES = [
  portfolioData.title,
  "React Developer",
  "Node.js Engineer",
  "Open Source Builder",
];

const SPEAKING_LINES = [
  "hey, it's me ivan.",
  "know about me? ask me.",
  "i build things that work.",
  "let's build something great.",
  "full-stack. clean code. real solutions.",
];

export default function Hero({
  onOpenChat,
}: {
  onOpenChat: (prompt?: string) => void;
}) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 });
  const [speaking, setSpeaking] = useState(true);
  const [speakLineIndex, setSpeakLineIndex] = useState(0);
  const [speakOpacity, setSpeakOpacity] = useState(1);
  const [mouthOpen, setMouthOpen] = useState(false);
  const faceRef = useRef<HTMLDivElement>(null);

  // Typewriter
  useEffect(() => {
    const current = ROLES[roleIndex];
    let timeout: ReturnType<typeof setTimeout>;
    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(
        () => setDisplayed(current.slice(0, displayed.length + 1)),
        70,
      );
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 2200);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setRoleIndex((i) => (i + 1) % ROLES.length);
    }
    return () => clearTimeout(timeout);
  }, [displayed, deleting, roleIndex]);

  // Mouse tracking → eye movement
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
      if (faceRef.current) {
        const rect = faceRef.current.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = e.clientX - cx;
        const dy = e.clientY - cy;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const maxMove = 6;
        const factor = Math.min(dist / 300, 1);
        setEyeOffset({
          x: (dx / dist || 0) * maxMove * factor,
          y: (dy / dist || 0) * maxMove * factor,
        });
      }
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Speaking text fade cycle
  useEffect(() => {
    let fadeOut: ReturnType<typeof setTimeout>;
    let changeText: ReturnType<typeof setTimeout>;
    let fadeIn: ReturnType<typeof setTimeout>;

    const cycle = () => {
      fadeOut = setTimeout(() => setSpeakOpacity(0), 2800);
      changeText = setTimeout(() => {
        setSpeakLineIndex((i) => (i + 1) % SPEAKING_LINES.length);
        setSpeakOpacity(1);
      }, 3200);
    };

    cycle();
    const interval = setInterval(cycle, 3600);
    return () => {
      clearInterval(interval);
      clearTimeout(fadeOut);
      clearTimeout(changeText);
      clearTimeout(fadeIn);
    };
  }, []);

  // Mouth animation (blinks open/close to simulate talking)
  useEffect(() => {
    const interval = setInterval(() => {
      setMouthOpen((v) => !v);
    }, 420);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="hero"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        position: "relative",
        overflow: "hidden",
        background: "var(--bg)",
      }}
    >
      {/* Background glow */}
      <div
        style={{
          position: "absolute",
          top: "20%",
          left: "-10%",
          width: "500px",
          height: "500px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(0,229,255,0.06) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "10%",
          right: "5%",
          width: "350px",
          height: "350px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(0,229,255,0.04) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div
        className="container"
        style={{
          position: "relative",
          zIndex: 1,
          paddingTop: "80px",
        }}
      >
        <div>
          {/* AI Robot Face — replaces name */}
          <div
            style={{
              marginBottom: "20px",
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              gap: "10px",
            }}
          >
            {/* Speaking bubble */}
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "13px",
                color: "var(--accent)",
                letterSpacing: "0.08em",
                opacity: speakOpacity,
                transition: "opacity 0.4s ease",
                minHeight: "20px",
                textShadow: "0 0 12px rgba(0,229,255,0.6)",
              }}
            >
              {SPEAKING_LINES[speakLineIndex]}
            </div>

            {/* Face */}
            <div
              ref={faceRef}
              style={{ position: "relative", width: "180px", height: "210px" }}
            >
              {/* Orbit rings */}
              <div
                style={{
                  position: "absolute",
                  inset: "-14px",
                  borderRadius: "50%",
                  border: "1px solid rgba(0,229,255,0.15)",
                  animation: "orbitPulse 3s ease-in-out infinite",
                  pointerEvents: "none",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: "-28px",
                  borderRadius: "50%",
                  border: "1px solid rgba(0,229,255,0.07)",
                  animation: "orbitPulse 3s ease-in-out infinite 0.5s",
                  pointerEvents: "none",
                }}
              />

              {/* Head */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  borderRadius: "36px",
                  background:
                    "linear-gradient(160deg, #0a1628 0%, #061020 100%)",
                  border: "1.5px solid rgba(0,229,255,0.25)",
                  boxShadow:
                    "0 0 40px rgba(0,229,255,0.08), inset 0 0 30px rgba(0,229,255,0.04), 0 20px 60px rgba(0,0,0,0.5)",
                  overflow: "hidden",
                }}
              >
                {/* Scanlines */}
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,229,255,0.015) 3px, rgba(0,229,255,0.015) 4px)",
                    pointerEvents: "none",
                  }}
                />

                {/* Antenna bar */}
                <div
                  style={{
                    position: "absolute",
                    top: "10px",
                    left: "50%",
                    transform: "translateX(-50%)",
                    width: "50px",
                    height: "3px",
                    borderRadius: "2px",
                    background: "rgba(0,229,255,0.4)",
                    boxShadow: "0 0 10px rgba(0,229,255,0.5)",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    top: "5px",
                    left: "50%",
                    transform: "translateX(-50%)",
                    width: "6px",
                    height: "7px",
                    borderRadius: "3px",
                    background: "var(--accent)",
                    boxShadow: "0 0 12px rgba(0,229,255,0.8)",
                    animation: "antennaBlink 1.4s ease-in-out infinite",
                  }}
                />

                {/* Eyes */}
                <div
                  style={{
                    position: "absolute",
                    top: "60px",
                    left: 0,
                    right: 0,
                    display: "flex",
                    justifyContent: "center",
                    gap: "26px",
                  }}
                >
                  {[0, 1].map((eye) => (
                    <div
                      key={eye}
                      style={{
                        width: "36px",
                        height: "36px",
                        borderRadius: "50%",
                        background:
                          "radial-gradient(circle at 35% 35%, rgba(0,229,255,0.2), rgba(0,10,30,0.95))",
                        border: "1.5px solid rgba(0,229,255,0.5)",
                        boxShadow:
                          "0 0 16px rgba(0,229,255,0.3), inset 0 0 10px rgba(0,229,255,0.1)",
                        position: "relative",
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          position: "absolute",
                          width: "14px",
                          height: "14px",
                          borderRadius: "50%",
                          background:
                            "radial-gradient(circle at 40% 40%, rgba(0,229,255,0.9), rgba(0,100,200,0.6))",
                          boxShadow: "0 0 8px rgba(0,229,255,0.7)",
                          top: `calc(50% - 7px + ${eyeOffset.y}px)`,
                          left: `calc(50% - 7px + ${eyeOffset.x}px)`,
                          transition: "top 0.08s linear, left 0.08s linear",
                        }}
                      />
                      <div
                        style={{
                          position: "absolute",
                          width: "5px",
                          height: "5px",
                          borderRadius: "50%",
                          background: "rgba(255,255,255,0.8)",
                          top: "5px",
                          left: "7px",
                        }}
                      />
                    </div>
                  ))}
                </div>

                {/* Nose */}
                <div
                  style={{
                    position: "absolute",
                    top: "108px",
                    left: "50%",
                    transform: "translateX(-50%)",
                    width: 0,
                    height: 0,
                    borderLeft: "4px solid transparent",
                    borderRight: "4px solid transparent",
                    borderTop: "7px solid rgba(0,229,255,0.25)",
                  }}
                />

                {/* Mouth */}
                <div
                  style={{
                    position: "absolute",
                    bottom: "42px",
                    left: "50%",
                    transform: "translateX(-50%)",
                    width: "54px",
                    height: mouthOpen ? "12px" : "5px",
                    borderRadius: mouthOpen ? "7px" : "3px",
                    background: mouthOpen
                      ? "linear-gradient(180deg, rgba(0,229,255,0.15), rgba(0,50,100,0.5))"
                      : "transparent",
                    border: "1.5px solid rgba(0,229,255,0.4)",
                    boxShadow: mouthOpen
                      ? "0 0 10px rgba(0,229,255,0.3), inset 0 0 6px rgba(0,0,0,0.6)"
                      : "none",
                    transition:
                      "height 0.18s ease, border-radius 0.18s ease, background 0.18s ease",
                    overflow: "hidden",
                  }}
                >
                  {mouthOpen && (
                    <div
                      style={{
                        display: "flex",
                        gap: "3px",
                        padding: "2px 4px",
                        justifyContent: "center",
                      }}
                    >
                      {[0, 1, 2, 3].map((t) => (
                        <div
                          key={t}
                          style={{
                            width: "8px",
                            height: "5px",
                            background: "rgba(0,229,255,0.35)",
                            borderRadius: "1px",
                            flexShrink: 0,
                          }}
                        />
                      ))}
                    </div>
                  )}
                </div>

                {/* Chin dots */}
                <div
                  style={{
                    position: "absolute",
                    bottom: "16px",
                    left: "50%",
                    transform: "translateX(-50%)",
                    display: "flex",
                    gap: "7px",
                  }}
                >
                  {[0.3, 1, 0.5].map((op, i) => (
                    <div
                      key={i}
                      style={{
                        width: "5px",
                        height: "5px",
                        borderRadius: "50%",
                        background: `rgba(0,229,255,${op})`,
                        boxShadow: `0 0 6px rgba(0,229,255,${op})`,
                        animation: `dotPulse ${1 + i * 0.3}s ease-in-out infinite`,
                      }}
                    />
                  ))}
                </div>

                {/* Side circuit lines */}
                <div
                  style={{
                    position: "absolute",
                    top: "80px",
                    left: "8px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "7px",
                  }}
                >
                  {[24, 15, 20].map((w, i) => (
                    <div
                      key={i}
                      style={{
                        width: `${w}px`,
                        height: "1px",
                        background: `rgba(0,229,255,${0.15 + i * 0.05})`,
                      }}
                    />
                  ))}
                </div>
                <div
                  style={{
                    position: "absolute",
                    top: "80px",
                    right: "8px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "7px",
                    alignItems: "flex-end",
                  }}
                >
                  {[20, 15, 24].map((w, i) => (
                    <div
                      key={i}
                      style={{
                        width: `${w}px`,
                        height: "1px",
                        background: `rgba(0,229,255,${0.15 + i * 0.05})`,
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "clamp(14px, 2vw, 18px)",
              color: "var(--text-2)",
              marginBottom: "32px",
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <span style={{ color: "var(--text-3)" }}>// role:</span>
            <span>{displayed}</span>
            <span
              style={{
                display: "inline-block",
                width: "2px",
                height: "1.1em",
                background: "var(--accent)",
                animation: "blink 0.7s step-end infinite",
                verticalAlign: "middle",
              }}
            />
          </div>

          <p
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "14px",
              color: "var(--text-2)",
              maxWidth: "480px",
              lineHeight: 1.8,
              marginBottom: "48px",
            }}
          >
            {portfolioData.tagline}
          </p>

          <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
            <button
              onClick={() => onOpenChat("Tell me about yourself")}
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
                transition: "all 0.2s",
                boxShadow: "0 0 24px rgba(0,229,255,0.3)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow =
                  "0 0 36px rgba(0,229,255,0.5)";
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow =
                  "0 0 24px rgba(0,229,255,0.3)";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              talk to my ai →
            </button>

            <a
              href="#projects"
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
                textDecoration: "none",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "var(--accent)";
                e.currentTarget.style.color = "var(--accent)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "var(--border-2)";
                e.currentTarget.style.color = "var(--text-2)";
              }}
            >
              view projects
            </a>
          </div>

          <div
            style={{
              marginTop: "72px",
              display: "flex",
              gap: "40px",
              borderTop: "1px solid var(--border)",
              paddingTop: "32px",
              flexWrap: "wrap",
            }}
          >
            {[
              { label: "years exp.", value: "1+" },
              { label: "projects", value: "8+" },
              { label: "location", value: portfolioData.location },
            ].map(({ label, value }) => (
              <div key={label}>
                <div
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "28px",
                    fontWeight: 800,
                    color: "var(--accent)",
                    lineHeight: 1,
                  }}
                >
                  {value}
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "11px",
                    color: "var(--text-3)",
                    marginTop: "4px",
                    letterSpacing: "0.1em",
                  }}
                >
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        @keyframes orbitPulse {
          0%, 100% { opacity: 0.6; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.015); }
        }
        @keyframes antennaBlink {
          0%, 100% { opacity: 1; box-shadow: 0 0 12px rgba(0,229,255,0.8); }
          50% { opacity: 0.3; box-shadow: 0 0 4px rgba(0,229,255,0.3); }
        }
        @keyframes dotPulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
      `}</style>
    </section>
  );
}
