import { useState } from "react";
import Navbar from "./components/Navbar";
import ChatBot from "./components/ChatBot/ChatBot";
import ChatButton from "./components/ChatButton";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Contact from "./sections/Contact";

export default function App() {
  const [chatOpen, setChatOpen] = useState(false);
  const [initialPrompt, setInitialPrompt] = useState<string | undefined>();
  const [isStreaming, setIsStreaming] = useState(false);

  const openChat = (prompt?: string) => {
    setInitialPrompt(prompt);
    setChatOpen(true);
  };

  return (
    <>
      <Navbar />

      <main>
        <Hero onOpenChat={openChat} />
        <About onOpenChat={openChat} />
        <Skills onOpenChat={openChat} />
        <Projects onOpenChat={openChat} />
        <Contact onOpenChat={openChat} />
      </main>

      {/* Footer */}
      <footer style={{
        borderTop: "1px solid var(--border)",
        padding: "24px 32px",
        fontFamily: "var(--font-mono)",
        fontSize: "11px",
        color: "var(--text-3)",
        textAlign: "center",
        letterSpacing: "0.08em",
      }}>
        built with react + vite + node + groq · {new Date().getFullYear()}
      </footer>

      {/* Chat UI */}
      <ChatButton
        onClick={() => setChatOpen((v) => !v)}
        isOpen={chatOpen}
        isStreaming={isStreaming}
      />
      <ChatBot
        isOpen={chatOpen}
        onClose={() => setChatOpen(false)}
        initialPrompt={initialPrompt}
      />
    </>
  );
}