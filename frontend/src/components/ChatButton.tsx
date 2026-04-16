import SpeakingWave from "./ChatBot/SpeakingWave";

interface Props {
  onClick: () => void;
  isOpen: boolean;
  isStreaming?: boolean;
}

export default function ChatButton({ onClick, isOpen, isStreaming }: Props) {
  return (
    <button
      onClick={onClick}
      style={{
        position: "fixed",
        bottom: "24px",
        right: "24px",
        zIndex: 200,
        background: isOpen ? "var(--surface-2)" : "var(--accent)",
        border: `1px solid ${isOpen ? "var(--border-2)" : "transparent"}`,
        borderRadius: "var(--radius-lg)",
        color: isOpen ? "var(--text-2)" : "var(--bg)",
        fontFamily: "var(--font-mono)",
        fontSize: "12px",
        padding: "0 18px",
        height: "48px",
        display: "flex",
        alignItems: "center",
        gap: "10px",
        cursor: "pointer",
        boxShadow: isOpen ? "none" : "0 0 32px rgba(0,229,255,0.35)",
        transition: "all 0.25s ease",
        letterSpacing: "0.06em",
      }}
      onMouseEnter={e => {
        if (!isOpen) {
          e.currentTarget.style.boxShadow = "0 0 48px rgba(0,229,255,0.55)";
          e.currentTarget.style.transform = "translateY(-2px)";
        }
      }}
      onMouseLeave={e => {
        e.currentTarget.style.boxShadow = isOpen ? "none" : "0 0 32px rgba(0,229,255,0.35)";
        e.currentTarget.style.transform = "translateY(0)";
      }}
    >
      {/* Indicator dot */}
      <span style={{
        width: "7px", height: "7px",
        borderRadius: "50%",
        background: isOpen ? "var(--text-3)" : "var(--bg)",
        opacity: 0.8,
        animation: isStreaming ? "pulse 0.8s ease infinite" : "none",
      }} />

      {isStreaming ? (
        <SpeakingWave active={true} />
      ) : (
        <span>{isOpen ? "close chat" : "ask me anything"}</span>
      )}

      <style>{`
        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 0.8; }
          50% { transform: scale(1.4); opacity: 1; }
        }
      `}</style>
    </button>
  );
}