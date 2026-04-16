import { useEffect, useRef } from "react";

interface Props {
  active: boolean;
}

export default function SpeakingWave({ active }: Props) {
  const bars = 28;

  return (
    <div style={{
      display: "flex",
      alignItems: "center",
      gap: "3px",
      height: "28px",
      padding: "0 4px",
    }}>
      {Array.from({ length: bars }).map((_, i) => (
        <div
          key={i}
          style={{
            width: "2px",
            borderRadius: "2px",
            background: "var(--accent)",
            animation: active
              ? `wave ${0.6 + Math.random() * 0.6}s ease-in-out infinite alternate`
              : "none",
            height: active ? undefined : "3px",
            animationDelay: `${i * 0.04}s`,
            opacity: active ? 0.85 : 0.3,
            transition: "height 0.2s ease, opacity 0.3s ease",
          }}
        />
      ))}
      <style>{`
        @keyframes wave {
          0%   { height: 3px; }
          50%  { height: ${Math.floor(Math.random() * 14 + 8)}px; }
          100% { height: 18px; }
        }
      `}</style>
    </div>
  );
}