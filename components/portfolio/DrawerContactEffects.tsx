"use client";

import dynamic from "next/dynamic";
import { useState, type ReactNode } from "react";
import { SceneBoundary, useSceneVisibility } from "./SceneSupport";

const DrawerContactScene = dynamic(() => import("./scenes/DrawerContactScene"), { ssr: false });

export default function DrawerContactEffects({ children }: { children: ReactNode }) {
  const { host, eligible, active, loaded } = useSceneVisibility();
  const [ready, setReady] = useState(false);
  return <div ref={host} data-contact-3d-ready={eligible && ready} className="relative grid min-w-0 self-start gap-3">
    {children}
    {eligible && loaded && <div aria-hidden="true" className="pointer-events-none absolute inset-0 [&_*]:!pointer-events-none">
      <SceneBoundary onUnavailable={() => setReady(false)}><DrawerContactScene host={host} active={active} onReady={() => setReady(true)} onUnavailable={() => setReady(false)} /></SceneBoundary>
    </div>}
  </div>;
}
