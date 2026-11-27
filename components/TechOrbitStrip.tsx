"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Group, MathUtils } from "three";

type IconPosition = { x: number; y: number };

function Orbits({ positions, pointer }: { positions: IconPosition[]; pointer: { current: { x: number; y: number } } }) {
  const rings = useRef<(Group | null)[]>([]);
  const { size } = useThree();
  const radius = 23;

  useFrame((state, delta) => {
    rings.current.forEach((ring, index) => {
      if (!ring) return;
      ring.rotation.x = MathUtils.damp(ring.rotation.x, 0.6 + pointer.current.y * 0.35, 5, Math.min(delta, 0.05));
      ring.rotation.y = state.clock.elapsedTime * 0.25 + index * 0.6 + pointer.current.x * 0.3;
    });
  });

  return (
    <>
      <ambientLight intensity={1.4} />
      <directionalLight position={[-100, 100, 200]} intensity={3} />
      {positions.map(({ x, y }, index) => (
        <group key={index} ref={node => { rings.current[index] = node; }} position={[x - size.width / 2, size.height / 2 - y, 0]}>
          <mesh>
            <torusGeometry args={[radius, 0.9, 8, 48]} />
            <meshStandardMaterial color="#a3a3a3" metalness={0.7} roughness={0.3} />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0.4, 0]}>
            <torusGeometry args={[radius, 0.55, 8, 48]} />
            <meshStandardMaterial color="#ff8a50" metalness={0.4} roughness={0.35} />
          </mesh>
        </group>
      ))}
    </>
  );
}

/** A single transparent canvas adds depth around the existing technology icons. */
export default function TechOrbitStrip({ children, className }: { children: ReactNode; className?: string }) {
  const host = useRef<HTMLDivElement>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const [enabled, setEnabled] = useState(false);
  const [active, setActive] = useState(false);
  const [positions, setPositions] = useState<IconPosition[]>([]);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const measureIcons = () => {
      const bounds = host.current!.getBoundingClientRect();
      setPositions(Array.from(host.current!.querySelectorAll("[data-tech-icon]"), icon => {
        const rect = icon.getBoundingClientRect();
        return { x: rect.left - bounds.left + rect.width / 2, y: rect.top - bounds.top + rect.height / 2 };
      }));
    };
    const resizeObserver = new ResizeObserver(measureIcons);
    resizeObserver.observe(host.current!);
    measureIcons();
    const updateMotion = () => setEnabled(!motion.matches);
    let visible = false;
    const updateVisibility = () => setActive(visible && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      updateVisibility();
    });
    observer.observe(host.current!);
    updateMotion();
    motion.addEventListener("change", updateMotion);
    document.addEventListener("visibilitychange", updateVisibility);
    return () => {
      observer.disconnect();
      resizeObserver.disconnect();
      motion.removeEventListener("change", updateMotion);
      document.removeEventListener("visibilitychange", updateVisibility);
    };
  }, []);

  return (
    <div ref={host} className={className} onPointerMove={event => {
      const bounds = event.currentTarget.getBoundingClientRect();
      pointer.current.x = (event.clientX - bounds.left) / bounds.width * 2 - 1;
      pointer.current.y = (event.clientY - bounds.top) / bounds.height * 2 - 1;
    }} onPointerLeave={() => { pointer.current = { x: 0, y: 0 }; }}>
      {enabled && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <Canvas orthographic camera={{ position: [0, 0, 200], zoom: 1, near: 0.1, far: 500 }} dpr={[1, 1.5]} frameloop={active ? "always" : "never"} gl={{ alpha: true, antialias: true }} fallback={null}>
            <Orbits positions={positions} pointer={pointer} />
          </Canvas>
        </div>
      )}
      {children}
    </div>
  );
}
