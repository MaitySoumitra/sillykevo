import { useState, useRef, type ReactNode } from "react";

const SPARK =
  "M0 -1 C .1 -.3 .3 -.1 1 0 C .3 .1 .1 .3 0 1 C -.1 .3 -.3 .1 -1 0 C -.3 -.1 -.1 -.3 0 -1 Z";

function Spark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="-1 -1 2 2" className={className} aria-hidden="true">
      <path d={SPARK} fill="currentColor" />
    </svg>
  );
}

interface TrailSpark {
  id: number;
  x: number;
  y: number;
  color: string;
  size: number;
}

const SPARK_COLORS = ["#fed700", "#70e0f8", "#ffffff"];

// Global Magic Wand Cursor SVG (hotspot at glowing tip: 5, 5)
export const WAND_CURSOR = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='32' viewBox='0 0 32 32'%3E%3Cg transform='rotate(-45 16 16)'%3E%3Crect x='13.5' y='6' width='5' height='22' rx='2.5' fill='%23100b24' stroke='%23fed700' stroke-width='1.5'/%3E%3Crect x='13.5' y='6' width='5' height='6' rx='2' fill='%23ffffff'/%3E%3C/g%3E%3Cpath d='M5 1 C5.4 3.6 6.4 4.6 9 5 C6.4 5.4 5.4 6.4 5 9 C4.6 6.4 3.6 5.4 1 5 C3.6 4.6 4.6 3.6 5 1 Z' fill='%23fed700'/%3E%3Ccircle cx='10' cy='2' r='1.2' fill='%2370e0f8'/%3E%3C/svg%3E") 5 5, auto`;

export default function MagicWandProvider({ children }: { children: ReactNode }) {
  const lastSpawnRef = useRef(0);
  const sparkIdRef = useRef(0);
  const [sparks, setSparks] = useState<TrailSpark[]>([]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const now = performance.now();
    if (now - lastSpawnRef.current < 80) return;
    lastSpawnRef.current = now;

    const id = ++sparkIdRef.current;
    const newSpark: TrailSpark = {
      id,
      x: e.clientX,
      y: e.clientY,
      color: SPARK_COLORS[id % SPARK_COLORS.length],
      size: id % 2 === 0 ? 11 : 8,
    };

    setSparks((prev) => [...prev.slice(-7), newSpark]);

    window.setTimeout(() => {
      setSparks((prev) => prev.filter((s) => s.id !== id));
    }, 650);
  };

  return (
    <div onMouseMove={handleMouseMove} className="min-h-screen w-full">
      {/* Global Cursor Style Override for buttons, links, and body */}
      <style>{`
        body, a, button, [role="button"], input, select, textarea, label {
          cursor: ${WAND_CURSOR} !important;
        }
        @keyframes global-wand-spark {
          0% { opacity: 0.95; transform: translate(-50%, -50%) scale(0.6) rotate(0deg); }
          50% { opacity: 0.75; transform: translate(-50%, -85%) scale(1.1) rotate(25deg); }
          100% { opacity: 0; transform: translate(-50%, -135%) scale(0.3) rotate(45deg); }
        }
        .global-wand-spark {
          animation: global-wand-spark 0.65s ease-out forwards;
        }
        @media (prefers-reduced-motion: reduce) {
          .global-wand-spark { display: none; }
        }
      `}</style>

      {/* Fixed Viewport Sparkle Trail (Works on every page & scroll position) */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
        {sparks.map((s) => (
          <span
            key={s.id}
            className="global-wand-spark absolute"
            style={{
              left: s.x,
              top: s.y,
              width: s.size,
              height: s.size,
              color: s.color,
            }}
          >
            <Spark className="h-full w-full drop-shadow-[0_0_6px_currentColor]" />
          </span>
        ))}
      </div>

      {children}
    </div>
  );
}