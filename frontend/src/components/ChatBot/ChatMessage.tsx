import SpeakingWave from "./SpeakingWave";

export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  streaming?: boolean;
}

interface Props {
  message: Message;
}

export default function ChatMessage({ message }: Props) {
  const isUser = message.role === "user";

  return (
    <div style={{
      display: "flex",
      flexDirection: isUser ? "row-reverse" : "row",
      alignItems: "flex-end",
      gap: "10px",
      marginBottom: "16px",
      animation: "fadeUp 0.3s ease forwards",
    }}>
      {/* Avatar */}
      <div style={{
        width: "28px", height: "28px",
        borderRadius: "var(--radius)",
        background: isUser ? "var(--surface-2)" : "var(--accent-dim)",
        border: `1px solid ${isUser ? "var(--border-2)" : "var(--accent)"}`,
        display: "flex", alignItems: "center", justifyContent: "center",
        flexShrink: 0,
        fontSize: "10px",
        fontFamily: "var(--font-mono)",
        color: isUser ? "var(--text-2)" : "var(--accent)",
      }}>
        {isUser ? "you" : "ai"}
      </div>

      {/* Bubble */}
      <div style={{
        maxWidth: "80%",
        background: isUser ? "var(--surface-2)" : "var(--surface)",
        border: `1px solid ${isUser ? "var(--border-2)" : "var(--border)"}`,
        borderRadius: isUser
          ? "var(--radius-lg) var(--radius) var(--radius) var(--radius-lg)"
          : "var(--radius) var(--radius-lg) var(--radius-lg) var(--radius)",
        padding: "10px 14px",
        position: "relative",
      }}>
        {/* Waveform if streaming */}
        {message.streaming && message.content.length === 0 ? (
          <SpeakingWave active={true} />
        ) : (
          <p style={{
            fontFamily: "var(--font-mono)",
            fontSize: "12px",
            color: isUser ? "var(--text)" : "var(--text)",
            lineHeight: "1.7",
            whiteSpace: "pre-wrap",
          }}>
            {message.content}
            {/* Streaming cursor */}
            {message.streaming && (
              <span style={{
                display: "inline-block",
                width: "7px", height: "13px",
                background: "var(--accent)",
                marginLeft: "3px",
                verticalAlign: "text-bottom",
                animation: "blink 0.7s step-end infinite",
              }} />
            )}
          </p>
        )}

        {/* Waveform below text while streaming */}
        {message.streaming && message.content.length > 0 && (
          <div style={{ marginTop: "8px" }}>
            <SpeakingWave active={true} />
          </div>
        )}
      </div>

      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}