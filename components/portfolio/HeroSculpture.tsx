"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useRef, useState } from "react";
import { SceneBoundary, useSceneVisibility } from "./SceneSupport";

const SculptureScene = dynamic(() => import("./scenes/SculptureScene"), { ssr: false });

export default function HeroSculpture() {
  const { host, eligible, active, loaded } = useSceneVisibility();
  const pointer = useRef({ x: 0, y: 0 });
  const [ready, setReady] = useState(false);

  return (
    <div ref={host} aria-hidden="true" className="relative size-full" onPointerMove={event => {
      const bounds = event.currentTarget.getBoundingClientRect();
      pointer.current.x = (event.clientX - bounds.left) / bounds.width * 2 - 1;
      pointer.current.y = (event.clientY - bounds.top) / bounds.height * 2 - 1;
    }} onPointerLeave={() => { pointer.current = { x: 0, y: 0 }; }}>
      <div className="pointer-events-none absolute inset-[12%] rounded-full bg-[radial-gradient(ellipse_at_center,#b4c2d00d,transparent_65%)]" />
      <div className="pointer-events-none absolute bottom-[16%] left-[22%] h-[7%] w-[56%] rounded-[100%] bg-black/50 blur-xl" />
      <div className={`pointer-events-none absolute inset-0 transition-opacity duration-700 motion-reduce:transition-none ${eligible && ready ? "opacity-0" : "opacity-100"}`}>
        <Image src="/hero-sculpture.webp" alt="" fill priority sizes="(min-width: 1024px) 560px, (min-width: 640px) 600px, 100vw" className="object-contain" />
      </div>
      {eligible && loaded && (
        <SceneBoundary onUnavailable={() => setReady(false)}>
          <SculptureScene active={active} pointer={pointer} onReady={() => setReady(true)} onUnavailable={() => setReady(false)} />
        </SceneBoundary>
      )}
    </div>
  );
}
