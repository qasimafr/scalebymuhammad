import { useEffect, useRef, type CSSProperties, type PointerEvent as RPointerEvent } from "react";
import { CLIPS } from "../data";
import Thumb from "./Thumb";

const STEP = 360 / CLIPS.length;

type Props = { onOpen: (index: number) => void };

/**
 * CSS-3D drum: seven clip panels arranged around a vertical axis,
 * spinning with inertia. Per-frame cosine shading puts back panels in shadow.
 */
export default function Drum({ onOpen }: Props) {
  const stageRef = useRef<HTMLDivElement>(null);
  const drumRef = useRef<HTMLDivElement>(null);
  const panelRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const counterRef = useRef<HTMLSpanElement>(null);

  const angle = useRef(-6);
  const vel = useRef(12);
  const dragging = useRef(false);
  const moved = useRef(0);
  const lastX = useRef(0);
  const lastT = useRef(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const auto = reduce ? 0 : 12;
    let raf = 0;

    const tick = (t: number) => {
      const dt = lastT.current ? Math.min(0.05, (t - lastT.current) / 1000) : 0;
      lastT.current = t;

      if (!dragging.current) {
        vel.current += (auto - vel.current) * Math.min(1, dt * 1.5);
        angle.current += vel.current * dt;
      }

      const drum = drumRef.current;
      if (drum) {
        drum.style.transform = `rotateX(-7deg) rotateY(${angle.current.toFixed(3)}deg)`;
      }

      let front = 0;
      let best = -Infinity;
      for (let i = 0; i < panelRefs.current.length; i++) {
        const p = panelRefs.current[i];
        if (!p) continue;
        const world = ((angle.current + i * STEP) * Math.PI) / 180;
        const c = Math.cos(world);
        const k = (c + 1) / 2;
        p.style.opacity = (0.24 + 0.76 * k).toFixed(3);
        p.style.filter = `brightness(${(0.36 + 0.64 * k).toFixed(3)})`;
        p.style.pointerEvents = k > 0.34 ? "auto" : "none";
        if (c > best) {
          best = c;
          front = i;
        }
      }
      if (counterRef.current) {
        counterRef.current.textContent = String(front + 1).padStart(2, "0");
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const onPointerDown = (e: RPointerEvent<HTMLDivElement>) => {
    dragging.current = true;
    moved.current = 0;
    lastX.current = e.clientX;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: RPointerEvent<HTMLDivElement>) => {
    if (!dragging.current) return;
    const dx = e.clientX - lastX.current;
    lastX.current = e.clientX;
    moved.current += Math.abs(dx);
    const d = dx * 0.3;
    angle.current += d;
    vel.current = d * 60;
  };

  const onPointerUp = (e: RPointerEvent<HTMLDivElement>) => {
    if (!dragging.current) return;
    dragging.current = false;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      /* pointer already released */
    }
  };

  return (
    <div className="relative">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF6B00] opacity-[0.13] blur-[100px] sm:h-[420px] sm:w-[420px]" />
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-24 w-[78%] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgba(255,107,0,0.20),transparent_70%)]" />

      <div
        ref={stageRef}
        className="drum-stage relative h-[290px] select-none sm:h-[370px] lg:h-[420px]"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <div ref={drumRef} className="drum">
          {CLIPS.map((clip, i) => (
            <button
              key={clip.id}
              type="button"
              ref={(el) => {
                panelRefs.current[i] = el;
              }}
              aria-label={`Play ${clip.title}`}
              onClick={() => {
                if (moved.current < 8) onOpen(i);
              }}
              style={{ "--i": i } as CSSProperties}
              className="drum-panel"
            >
              <span className="relative block aspect-video overflow-hidden bg-[#0E0D0B]">
                <Thumb
                  id={clip.id}
                  index={i}
                  alt=""
                  className="h-full w-full object-cover"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-[#0E0D0B]/85 via-transparent to-transparent" />
                <span className="absolute bottom-1.5 left-1.5 f-mono text-[8px] tracking-[0.12em] text-[#EFE9DE]">
                  {clip.tc}
                </span>
              </span>
              <span className="flex items-center justify-between gap-2 border-t border-[#2A2620] px-2 py-1.5">
                <span className="f-display truncate text-[10px] text-[#EFE9DE]">
                  {clip.title}
                </span>
                <span className="f-mono text-[8px] text-[#FF6B00]">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 flex items-center justify-center gap-3 f-mono text-[10px] uppercase tracking-[0.2em] text-[#8C877C]">
        <span>Drag to spin</span>
        <span className="h-px w-6 bg-[#2A2620]" />
        <span className="text-[#FF6B00]">
          Clip <span ref={counterRef}>01</span> / 07
        </span>
      </div>
    </div>
  );
}
