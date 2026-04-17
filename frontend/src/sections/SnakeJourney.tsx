import { useEffect, useRef, useState } from "react";

const MILESTONES = [
  {
    label: "curiosity ignited",
    year: "2020",
    title: "First Hello World",
    desc: "Typed console.log() at midnight. Something clicked.",
    tags: ["HTML", "CSS", "self-taught"],
  },
  {
    label: "building things",
    year: "2021",
    title: "JavaScript & Logic",
    desc: "To-do apps, quiz games, weather widgets. Developer brain activated.",
    tags: ["JavaScript", "DOM", "APIs"],
  },
  {
    label: "going full-stack",
    year: "2022",
    title: "React + Node.js",
    desc: "First full-stack app with auth. Frontend talking to backend.",
    tags: ["React", "Node.js", "MongoDB"],
  },
  {
    label: "shipping to prod",
    year: "2023",
    title: "Real Projects",
    desc: "Deployed to production. Learned what CORS and 2am bugs feel like.",
    tags: ["Full-Stack", "PostgreSQL", "DevOps"],
  },
  {
    label: "AI era",
    year: "2024",
    title: "AI Integration",
    desc: "Built this very portfolio chatbot. Embraced the new stack.",
    tags: ["LLM", "Next.js", "TypeScript"],
  },
  {
    label: "open to work",
    year: "NOW",
    title: "Next Chapter",
    desc: "Looking for a team to grow with and ship real things.",
    tags: ["Available", "Remote OK", "Full-Stack"],
  },
];

export default function SnakeJourney() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const snake = useRef(Array.from({ length: 28 }, () => ({ x: 0, y: 0 })));
  const mouse = useRef({ x: -999, y: -999, onCanvas: false });
  const autoT = useRef(0);
  const pts = useRef<{ x: number; y: number }[]>([]);
  const [tooltip, setTooltip] = useState<{
    ms: (typeof MILESTONES)[0];
    x: number;
    y: number;
  } | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext("2d")!;
    let W = 0,
      H = 0,
      raf = 0;

    function resize() {
      const r = wrap!.getBoundingClientRect();
      W = r.width;
      H = r.height;
      canvas!.width = W;
      canvas!.height = H;
      pts.current = [
        { x: W * 0.18, y: H * 0.14 },
        { x: W * 0.62, y: H * 0.22 },
        { x: W * 0.25, y: H * 0.38 },
        { x: W * 0.72, y: H * 0.52 },
        { x: W * 0.2, y: H * 0.68 },
        { x: W * 0.65, y: H * 0.84 },
      ];
    }
    resize();
    window.addEventListener("resize", resize);

    const onMove = (e: MouseEvent) => {
      const r = canvas!.getBoundingClientRect();
      mouse.current = {
        x: e.clientX - r.left,
        y: e.clientY - r.top,
        onCanvas: true,
      };
    };
    const onLeave = () => {
      mouse.current.onCanvas = false;
    };
    canvas.addEventListener("mousemove", onMove);
    canvas.addEventListener("mouseleave", onLeave);

    function getAutoPt(t: number) {
      const p = pts.current;
      if (!p.length) return { x: W / 2, y: H / 2 };
      const total = p.length - 1;
      const seg = t * total;
      const i = Math.min(Math.floor(seg), total - 1);
      const f = seg - i;
      const a = p[i],
        b = p[i + 1] ?? p[i];
      const cx = (a.x + b.x) / 2 + Math.sin(t * Math.PI * 4) * 30;
      const cy = (a.y + b.y) / 2 + Math.cos(t * Math.PI * 3) * 25;
      const u = 1 - f;
      return {
        x: u * u * a.x + 2 * u * f * cx + f * f * b.x,
        y: u * u * a.y + 2 * u * f * cy + f * f * b.y,
      };
    }

    function drawRoad() {
      const p = pts.current;
      if (p.length < 2) return;
      ctx.setLineDash([8, 10]);
      ctx.strokeStyle = "rgba(0,229,255,0.08)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(p[0].x, p[0].y);
      for (let i = 1; i < p.length; i++) {
        const mx = (p[i - 1].x + p[i].x) / 2;
        const my = (p[i - 1].y + p[i].y) / 2;
        ctx.quadraticCurveTo(p[i - 1].x, p[i - 1].y, mx, my);
      }
      ctx.lineTo(p[p.length - 1].x, p[p.length - 1].y);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    function drawMilestones(): number {
      let hit = -1;
      const head = snake.current[0];
      pts.current.forEach((p, i) => {
        const dist = Math.hypot(head.x - p.x, head.y - p.y);
        const near = dist < 52;
        if (near) hit = i;
        const pulse = near ? 1 + 0.18 * Math.sin(Date.now() * 0.008) : 1;
        const r = near ? 12 * pulse : 7;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fillStyle = near ? "rgba(0,229,255,0.95)" : "rgba(0,229,255,0.25)";
        ctx.fill();
        if (near) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, r + 8, 0, Math.PI * 2);
          ctx.strokeStyle = "rgba(0,229,255,0.2)";
          ctx.lineWidth = 2;
          ctx.stroke();
        }
        const lx = p.x + (p.x > W / 2 ? -18 : 18);
        ctx.font = `bold ${near ? 12 : 11}px 'Courier New', monospace`;
        ctx.fillStyle = near
          ? "rgba(0,229,255,0.95)"
          : "rgba(100,160,220,0.45)";
        ctx.textAlign = p.x > W / 2 ? "right" : "left";
        ctx.fillText(MILESTONES[i].label, lx, p.y - 18);
        ctx.font = "9px 'Courier New', monospace";
        ctx.fillStyle = near ? "rgba(0,229,255,0.6)" : "rgba(0,229,255,0.2)";
        ctx.fillText(MILESTONES[i].year, lx, p.y - 5);
        ctx.textAlign = "start";
      });
      return hit;
    }

    function drawSnake() {
      const s = snake.current;
      for (let i = s.length - 1; i >= 0; i--) {
        const t = 1 - i / s.length;
        const r = Math.max(1, 8 * t - i * 0.18);
        ctx.beginPath();
        ctx.arc(s[i].x, s[i].y, r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0,${Math.round(229 * t)},${Math.round(255 * (0.5 + 0.5 * t))},${t * 0.85})`;
        ctx.fill();
      }
      const h = s[0];
      const angle = Math.atan2(h.y - (s[1]?.y ?? h.y), h.x - (s[1]?.x ?? h.x));
      ctx.beginPath();
      ctx.arc(
        h.x + Math.cos(angle - 1.2) * 5,
        h.y + Math.sin(angle - 1.2) * 5,
        2,
        0,
        Math.PI * 2,
      );
      ctx.fillStyle = "rgba(0,0,0,0.9)";
      ctx.fill();
      ctx.beginPath();
      ctx.arc(
        h.x + Math.cos(angle + 1.2) * 5,
        h.y + Math.sin(angle + 1.2) * 5,
        2,
        0,
        Math.PI * 2,
      );
      ctx.fillStyle = "rgba(0,0,0,0.9)";
      ctx.fill();
    }

    function frame() {
      if (!W || !H) {
        raf = requestAnimationFrame(frame);
        return;
      }
      ctx.clearRect(0, 0, W, H);
      autoT.current = (autoT.current + 0.0008) % 1;
      const auto = getAutoPt(autoT.current);
      let tx = auto.x,
        ty = auto.y;
      if (mouse.current.onCanvas) {
        const dx = mouse.current.x - auto.x,
          dy = mouse.current.y - auto.y;
        const inf = Math.max(0, 1 - Math.hypot(dx, dy) / 320);
        tx = auto.x + dx * inf * 0.7;
        ty = auto.y + dy * inf * 0.7;
      }
      const s = snake.current;
      s[0].x += (tx - s[0].x) * 0.12;
      s[0].y += (ty - s[0].y) * 0.12;
      for (let i = 1; i < s.length; i++) {
        s[i].x += (s[i - 1].x - s[i].x) * 0.22;
        s[i].y += (s[i - 1].y - s[i].y) * 0.22;
      }
      drawRoad();
      const hit = drawMilestones();
      drawSnake();
      if (hit >= 0) {
        const p = pts.current[hit];
        const tw = 180;
        const tx2 = p.x + 20 + tw > W ? p.x - tw - 20 : p.x + 20;
        const ty2 = p.y - 20 + 130 > H ? p.y - 130 : p.y - 20;
        setTooltip({ ms: MILESTONES[hit], x: tx2, y: ty2 });
      } else {
        setTooltip(null);
      }
      raf = requestAnimationFrame(frame);
    }
    frame();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      style={{
        position: "relative",
        width: "100%",
        height: "100%", 
      }}
    >
      <canvas
        ref={canvasRef}
        style={{ display: "block", width: "100%", height: "100%" }}
      />
      {tooltip && (
        <div
          style={{
            position: "absolute",
            left: tooltip.x,
            top: tooltip.y,
            background: "rgba(6,14,28,0.92)",
            border: "1px solid rgba(0,229,255,0.3)",
            borderRadius: 8,
            padding: "10px 14px",
            minWidth: 160,
            pointerEvents: "none",
            fontFamily: "'Courier New', monospace",
            transition: "opacity 0.2s",
          }}
        >
          <div
            style={{
              fontSize: 9,
              color: "var(--accent)",
              letterSpacing: "0.12em",
              marginBottom: 3,
              opacity: 0.8,
            }}
          >
            {tooltip.ms.year}
          </div>
          <div
            style={{
              fontSize: 12,
              color: "var(--text-1)",
              fontWeight: 600,
              marginBottom: 3,
            }}
          >
            {tooltip.ms.title}
          </div>
          <div
            style={{ fontSize: 10, color: "var(--text-2)", lineHeight: 1.5 }}
          >
            {tooltip.ms.desc}
          </div>
          <div
            style={{ display: "flex", flexWrap: "wrap", gap: 4, marginTop: 6 }}
          >
            {tooltip.ms.tags.map((t) => (
              <span
                key={t}
                style={{
                  fontSize: 8,
                  padding: "2px 6px",
                  borderRadius: 20,
                  border: "1px solid rgba(0,229,255,0.2)",
                  color: "rgba(0,229,255,0.65)",
                }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
