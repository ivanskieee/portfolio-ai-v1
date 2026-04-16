import { useEffect, useRef, useState } from "react";
import ChatMessage from "./ChatMessage";
import type { Message } from "./ChatMessage";
import { portfolioData } from "../../data/portfolioData";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  initialPrompt?: string;
}

const SYSTEM_PROMPT = `You are an AI assistant embedded in ${portfolioData.name}'s personal portfolio website.
Your job is to help recruiters and visitors learn about ${portfolioData.name}.

Here is their info:
- Name: ${portfolioData.name}
- Title: ${portfolioData.title}
- Location: ${portfolioData.location}
- About: ${portfolioData.about}
- Skills: ${portfolioData.skills
  .map((s) => `${s.category}: ${s.items.join(", ")}`)
  .join(" | ")}
- Projects: ${portfolioData.projects
  .map((p) => `${p.name} — ${p.description} (Tech: ${p.tech.join(", ")})`)
  .join(" | ")}
- Email: ${portfolioData.email}
- GitHub: ${portfolioData.github}
- LinkedIn: ${portfolioData.linkedin}

Keep responses concise, friendly, and professional. Answer as if you are representing ${portfolioData.name}.
Use short paragraphs. If asked what they can offer or their skills, be enthusiastic and specific.
If asked to contact them, provide the email. Never make up information not in the above data.`;

const QUICK_PROMPTS = [
  "Tell me about yourself",
  "What can you offer?",
  "Show me your projects",
  "How do I contact you?",
];

export default function ChatBot({ isOpen, onClose, initialPrompt }: Props) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content: `Hi! I'm ${portfolioData.name}'s AI assistant. Ask me anything about their background, skills, or projects. 👋`,
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const initialPromptSent = useRef(false);

  useEffect(() => {
    if (isOpen && initialPrompt && !initialPromptSent.current) {
      initialPromptSent.current = true;
      const timer = setTimeout(() => {
        void sendMessage(initialPrompt);
      }, 400);

      return () => clearTimeout(timer);
    }
  }, [isOpen, initialPrompt]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const userMsg: Message = {
      id: `${Date.now()}-user`,
      role: "user",
      content: trimmed,
    };

    const assistantId = `${Date.now()}-assistant`;
    const assistantMsg: Message = {
      id: assistantId,
      role: "assistant",
      content: "",
      streaming: true,
    };

    setMessages((prev) => [...prev, userMsg, assistantMsg]);
    setInput("");
    setLoading(true);

    try {
      const history = [...messages, userMsg].map((m) => ({
        role: m.role,
        content: m.content,
      }));

      const response = await fetch("http://localhost:3001/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          systemPrompt: SYSTEM_PROMPT,
          message: trimmed,
          history,
        }),
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }

      const data = await response.json();
      const reply = String(data.reply ?? "").trim() || "No response received.";

      setMessages((prev) =>
        prev.map((m) =>
          m.id === assistantId
            ? { ...m, content: reply, streaming: false }
            : m
        )
      );
    } catch {
      setMessages((prev) =>
        prev.map((m) =>
          m.id === assistantId
            ? {
                ...m,
                content:
                  "Sorry, I couldn't connect to the AI right now. Please try again later.",
                streaming: false,
              }
            : m
        )
      );
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      void sendMessage(input);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      style={{
        position: "fixed",
        bottom: "96px",
        right: "24px",
        width: "380px",
        maxHeight: "560px",
        background: "var(--bg-2)",
        border: "1px solid var(--border)",
        borderRadius: "var(--radius-lg)",
        display: "flex",
        flexDirection: "column",
        zIndex: 200,
        boxShadow:
          "0 24px 64px rgba(0,0,0,0.5), 0 0 0 1px rgba(0,229,255,0.08)",
        animation: "slideUp 0.25s ease forwards",
        overflow: "hidden",
      }}
    >
      <style>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(16px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
      `}</style>

      <div
        style={{
          padding: "14px 16px",
          borderBottom: "1px solid var(--border)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: "var(--surface)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div
            style={{
              width: "8px",
              height: "8px",
              borderRadius: "50%",
              background: "var(--accent)",
              boxShadow: "0 0 8px var(--accent)",
              animation: "pulse 2s ease infinite",
            }}
          />
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "12px",
              color: "var(--text)",
              letterSpacing: "0.05em",
            }}
          >
            portfolio.ai
          </span>
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "10px",
              color: "var(--text-3)",
            }}
          >
            powered by groq
          </span>
        </div>

        <button
          onClick={onClose}
          style={{
            background: "none",
            border: "none",
            color: "var(--text-3)",
            fontSize: "18px",
            lineHeight: 1,
            padding: "2px 6px",
            borderRadius: "var(--radius)",
            transition: "color 0.2s",
            cursor: "pointer",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text)")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-3)")}
        >
          ×
        </button>
      </div>

      <div
        style={{
          flex: 1,
          overflowY: "auto",
          padding: "16px",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {messages.map((msg) => (
          <ChatMessage key={msg.id} message={msg} />
        ))}
        <div ref={bottomRef} />
      </div>

      {messages.length <= 2 && (
        <div
          style={{
            padding: "0 12px 8px",
            display: "flex",
            flexWrap: "wrap",
            gap: "6px",
          }}
        >
          {QUICK_PROMPTS.map((q) => (
            <button
              key={q}
              onClick={() => void sendMessage(q)}
              style={{
                background: "var(--accent-dim)",
                border: "1px solid var(--border)",
                color: "var(--accent)",
                fontFamily: "var(--font-mono)",
                fontSize: "10px",
                padding: "4px 10px",
                borderRadius: "var(--radius)",
                cursor: "pointer",
                transition: "border-color 0.2s, background 0.2s",
                letterSpacing: "0.04em",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "var(--accent)";
                e.currentTarget.style.background = "rgba(0,229,255,0.15)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "var(--border)";
                e.currentTarget.style.background = "var(--accent-dim)";
              }}
            >
              {q}
            </button>
          ))}
        </div>
      )}

      <div
        style={{
          padding: "12px",
          borderTop: "1px solid var(--border)",
          display: "flex",
          gap: "8px",
          background: "var(--surface)",
        }}
      >
        <input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask me anything..."
          disabled={loading}
          style={{
            flex: 1,
            background: "var(--bg-3)",
            border: "1px solid var(--border)",
            borderRadius: "var(--radius)",
            color: "var(--text)",
            fontFamily: "var(--font-mono)",
            fontSize: "12px",
            padding: "8px 12px",
            outline: "none",
            transition: "border-color 0.2s",
          }}
          onFocus={(e) => (e.currentTarget.style.borderColor = "var(--accent-2)")}
          onBlur={(e) => (e.currentTarget.style.borderColor = "var(--border)")}
        />
        <button
          onClick={() => void sendMessage(input)}
          disabled={loading || !input.trim()}
          style={{
            background:
              loading || !input.trim()
                ? "var(--surface-2)"
                : "var(--accent)",
            border: "none",
            borderRadius: "var(--radius)",
            color: loading || !input.trim() ? "var(--text-3)" : "var(--bg)",
            fontFamily: "var(--font-mono)",
            fontSize: "12px",
            padding: "8px 14px",
            transition: "all 0.2s",
            letterSpacing: "0.05em",
            cursor: loading || !input.trim() ? "not-allowed" : "pointer",
          }}
        >
          send
        </button>
      </div>
    </div>
  );
}