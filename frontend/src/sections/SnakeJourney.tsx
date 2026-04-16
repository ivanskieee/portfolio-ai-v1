import { useEffect, useRef, useState } from "react";

const POINTS = [
  { x: 50, y: 80, label: "learning to code" },
  { x: 150, y: 200, label: "building projects" },
  { x: 280, y: 120, label: "open source" },
  { x: 380, y: 260, label: "job hunting" },
  { x: 520, y: 160, label: "first dev job" },
];

export default function SnakeJourney() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  const snake = useRef(
    Array.from({ length: 20 }, () => ({ x: 0, y: 0 }))
  );

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      const rect = canvasRef.current?.getBoundingClientRect();
      if (!rect) return;

      setMouse({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    };

    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  useEffect(() => {
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;

    const animate = () => {
      ctx.clearRect(0, 0, 600, 400);

      // Move head toward mouse
      const head = snake.current[0];
      head.x += (mouse.x - head.x) * 0.1;
      head.y += (mouse.y - head.y) * 0.1;

      // Body follows
      for (let i = 1; i < snake.current.length; i++) {
        const prev = snake.current[i - 1];
        const curr = snake.current[i];

        curr.x += (prev.x - curr.x) * 0.2;
        curr.y += (prev.y - curr.y) * 0.2;
      }

      // Draw snake
      snake.current.forEach((p, i) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 6 - i * 0.2, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(0,229,255,0.8)";
        ctx.fill();
      });

      // Draw path nodes
      POINTS.forEach((point) => {
        const dx = head.x - point.x;
        const dy = head.y - point.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        const active = dist < 40;

        ctx.beginPath();
        ctx.arc(point.x, point.y, active ? 10 : 6, 0, Math.PI * 2);
        ctx.fillStyle = active
          ? "rgba(0,229,255,1)"
          : "rgba(0,229,255,0.3)";
        ctx.fill();

        // Label
        ctx.fillStyle = active ? "#00e5ff" : "#6b7280";
        ctx.font = "12px monospace";
        ctx.fillText(point.label, point.x + 12, point.y + 4);
      });

      requestAnimationFrame(animate);
    };

    animate();
  }, [mouse]);

  return (
    <canvas
      ref={canvasRef}
      width={600}
      height={400}
      style={{
        width: "100%",
        maxWidth: "600px",
        opacity: 0.9,
      }}
    />
  );
}