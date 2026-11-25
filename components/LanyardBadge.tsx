"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { stepRope, type RopePoint } from "@/lib/lanyard-physics";

export type LanyardBadgeProps = {
  frontContent: ReactNode;
  backContent: ReactNode;
  className?: string;
  ariaLabel?: string;
};

const SEGMENTS = 12;
const INTERACTIVE = "a, button, input, textarea, select, [contenteditable], [data-no-drag]";

/** Give the container an explicit height; each face fills the badge. */
export default function LanyardBadge({
  frontContent,
  backContent,
  className = "h-[28rem] w-full md:h-[34rem]",
  ariaLabel = "Interactive ID badge",
}: LanyardBadgeProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const ropeRef = useRef<SVGPathElement>(null);
  const strapMarksRef = useRef<(SVGGElement | null)[]>([]);
  const [flipped, setFlipped] = useState(false);
  const instructionsId = useId();

  useEffect(() => {
    const container = containerRef.current!;
    const badge = badgeRef.current!;
    const rope = ropeRef.current!;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let points: RopePoint[] = [];
    let width = 0, height = 0, badgeWidth = 0, badgeHeight = 0, length = 0;
    let frame = 0, previousTime = 0, accumulator = 0, visible = false;
    let pointer: { id: number; startX: number; startY: number; offsetX: number; offsetY: number; x: number; y: number; moved: boolean } | null = null;
    let activeUntil = 0;

    const render = () => {
      const end = points[SEGMENTS];
      const tilt = Math.atan2(end.x - width / 2, Math.max(1, end.y)) * -18;
      badge.style.transform = `translate3d(${end.x - badgeWidth / 2}px, ${end.y}px, 0) rotate(${tilt}deg)`;
      let path = `M ${points[0].x} ${points[0].y}`;
      for (let i = 1; i < SEGMENTS; i++) {
        const a = points[i], b = points[i + 1];
        path += ` Q ${a.x} ${a.y} ${(a.x + b.x) / 2} ${(a.y + b.y) / 2}`;
      }
      rope.setAttribute("d", `${path} L ${end.x} ${end.y}`);
      strapMarksRef.current.forEach((mark, index) => {
        const a = points[index * 3 + 2], b = points[index * 3 + 3];
        mark?.setAttribute("transform", `translate(${a.x} ${a.y}) rotate(${Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI - 90})`);
      });
    };

    const step = (time: number) => {
      const still = motion.matches && time > activeUntil && !pointer;
      if (still) return;
      stepRope(points, width, length, time, motion.matches, pointer);
    };

    const tick = (time: number) => {
      accumulator += Math.min((time - (previousTime || time)) / 1000, 0.05);
      previousTime = time;
      while (accumulator >= 1 / 60) {
        step(time);
        accumulator -= 1 / 60;
      }
      render();
      frame = requestAnimationFrame(tick);
    };
    const pause = () => { cancelAnimationFrame(frame); frame = 0; previousTime = 0; accumulator = 0; };
    const resume = () => { if (visible && !document.hidden && !frame) frame = requestAnimationFrame(tick); };
    const resize = () => {
      width = container.clientWidth;
      height = container.clientHeight;
      badgeWidth = Math.max(1, Math.min(width * 0.66, window.innerWidth < 768 ? 220 : 260, (height - 100) / 1.42));
      badgeHeight = badgeWidth * 1.42;
      length = Math.max(24, height - badgeHeight - 60);
      badge.style.width = `${badgeWidth}px`;
      badge.style.height = `${badgeHeight}px`;
      points = Array.from({ length: SEGMENTS + 1 }, (_, i) => {
        const y = length * i / SEGMENTS * (motion.matches ? 1 : 0.45);
        const x = width / 2 + (motion.matches ? 0 : Math.sin(i / SEGMENTS * Math.PI / 2) * Math.min(56, width * 0.12));
        return { x, y, px: x, py: y };
      });
      pointer = null;
      render();
    };
    const onDown = (event: PointerEvent) => {
      if (pointer || !event.isPrimary || event.button !== 0 || (event.target as Element).closest(INTERACTIVE)) return;
      const bounds = container.getBoundingClientRect();
      const end = points[SEGMENTS];
      pointer = { id: event.pointerId, startX: event.clientX, startY: event.clientY, offsetX: event.clientX - bounds.left - end.x, offsetY: event.clientY - bounds.top - end.y, x: end.x, y: end.y, moved: false };
      badge.setPointerCapture(event.pointerId);
      badge.style.cursor = "grabbing";
    };
    const onMove = (event: PointerEvent) => {
      if (!pointer || pointer.id !== event.pointerId) return;
      const bounds = container.getBoundingClientRect();
      pointer.moved ||= Math.hypot(event.clientX - pointer.startX, event.clientY - pointer.startY) > 6;
      let x = Math.max(badgeWidth / 2, Math.min(width - badgeWidth / 2, event.clientX - bounds.left - pointer.offsetX));
      let y = Math.max(12, Math.min(height - badgeHeight - 12, event.clientY - bounds.top - pointer.offsetY));
      const dx = x - width / 2;
      const distance = Math.hypot(dx, y);
      if (distance > length) { x = width / 2 + dx * length / distance; y *= length / distance; }
      pointer.x = x;
      pointer.y = y;
    };
    const onEnd = (event: PointerEvent) => {
      if (!pointer || pointer.id !== event.pointerId) return;
      const flip = event.type === "pointerup" && !pointer.moved;
      pointer = null;
      activeUntil = performance.now() + 3000;
      badge.style.cursor = "grab";
      if (badge.hasPointerCapture(event.pointerId)) badge.releasePointerCapture(event.pointerId);
      if (flip) setFlipped(value => !value);
    };
    const onVisibility = () => { if (document.hidden) pause(); else resume(); };
    const onMotion = () => { resize(); };
    const resizeObserver = new ResizeObserver(resize);
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) resume(); else pause();
    });
    resize();
    resizeObserver.observe(container);
    intersectionObserver.observe(container);
    badge.addEventListener("pointerdown", onDown);
    badge.addEventListener("pointermove", onMove);
    badge.addEventListener("pointerup", onEnd);
    badge.addEventListener("pointercancel", onEnd);
    badge.addEventListener("lostpointercapture", onEnd);
    document.addEventListener("visibilitychange", onVisibility);
    motion.addEventListener("change", onMotion);
    return () => {
      pause();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      badge.removeEventListener("pointerdown", onDown);
      badge.removeEventListener("pointermove", onMove);
      badge.removeEventListener("pointerup", onEnd);
      badge.removeEventListener("pointercancel", onEnd);
      badge.removeEventListener("lostpointercapture", onEnd);
      document.removeEventListener("visibilitychange", onVisibility);
      motion.removeEventListener("change", onMotion);
    };
  }, []);

  return (
    <div ref={containerRef} className={`relative isolate bg-transparent ${className}`}>
      <p id={instructionsId} className="sr-only">Drag to swing. Click the badge or use the flip button to see the other side.</p>
      <svg aria-hidden="true" className="pointer-events-none absolute inset-0 size-full overflow-visible">
        <path ref={ropeRef} fill="none" stroke="#080808" strokeWidth="12" strokeLinecap="butt" />
        {[0, 1, 2, 3].map(index => (
          <g key={index} ref={node => { strapMarksRef.current[index] = node; }} fill="none" stroke="#e5e5e5" strokeWidth="0.7">
            <ellipse rx="4" ry="1.5" />
            <ellipse rx="4" ry="1.5" transform="rotate(60)" />
            <ellipse rx="4" ry="1.5" transform="rotate(120)" />
            <circle r="0.7" fill="#e5e5e5" stroke="none" />
          </g>
        ))}
      </svg>
      <div ref={badgeRef} role="group" aria-label={ariaLabel} aria-describedby={instructionsId} className="absolute left-0 top-0 cursor-grab touch-none select-none [perspective:1000px] [transform-origin:50%_0]" data-native-cursor>
        <div aria-hidden="true" className="pointer-events-none absolute -top-4 left-1/2 z-10 h-8 w-5 -translate-x-1/2 rounded-md border-[3px] border-neutral-400 bg-gradient-to-br from-neutral-200 via-neutral-600 to-neutral-300 shadow-[0_2px_4px_#0005]" />
        <div className="relative size-full rounded-2xl shadow-[0_24px_60px_#0006,0_2px_6px_#0003] transition-transform duration-700 motion-reduce:transition-none [transform-style:preserve-3d]" style={{ transform: `rotateY(${flipped ? 180 : 0}deg)` }}>
          <div aria-hidden={flipped} inert={flipped} className="absolute inset-0 overflow-hidden rounded-2xl border border-black/10 bg-white text-neutral-950 [backface-visibility:hidden]">{frontContent}</div>
          <div aria-hidden={!flipped} inert={!flipped} className="absolute inset-0 overflow-hidden rounded-2xl border border-black/10 bg-white text-neutral-950 [backface-visibility:hidden] [transform:rotateY(180deg)]">{backContent}</div>
        </div>
        <button type="button" onClick={() => setFlipped(value => !value)} aria-label="Flip badge" aria-pressed={flipped} className="absolute -bottom-12 left-1/2 flex min-h-10 -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-neutral-500/30 bg-neutral-950/80 px-4 font-mono text-[9px] uppercase tracking-[0.16em] text-neutral-300 backdrop-blur-sm transition-colors hover:border-orange-400/50 hover:text-orange-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500"><span aria-hidden="true">↻</span> Flip card</button>
      </div>
    </div>
  );
}
