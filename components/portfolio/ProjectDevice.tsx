"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useState } from "react";
import { SceneBoundary, useSceneVisibility } from "./SceneSupport";

const DeviceScene = dynamic(() => import("./scenes/DeviceScene"), { ssr: false });

export default function ProjectDevice({ image, title }: { image: string; title: string }) {
  const { host, eligible, active, loaded } = useSceneVisibility();
  const [ready, setReady] = useState(false);
  return <div ref={host} role="img" aria-label={`${title} displayed on a laptop`} className="relative aspect-[1.4] overflow-hidden rounded-sm border border-white/10 bg-[radial-gradient(ellipse_at_50%_35%,#262d37,#101318_75%)]">
    <div aria-hidden="true" className={`absolute inset-0 flex flex-col items-center justify-center px-[9%] transition-opacity duration-500 ${eligible && ready ? "opacity-0" : "opacity-100"}`}>
      <div className="relative aspect-[1.7] w-full overflow-hidden rounded-t-lg border-[6px] border-[#2c3036] bg-black"><Image src={image} alt="" fill sizes="(min-width: 1024px) 500px, 90vw" className="object-cover object-top" /></div>
      <div className="h-2.5 w-[110%] rounded-b-[45%] bg-gradient-to-b from-[#787c82] to-[#292d33]" />
    </div>
    {eligible && loaded && <SceneBoundary onUnavailable={() => setReady(false)}><div className="absolute inset-0"><DeviceScene image={image} active={active} onReady={() => setReady(true)} onUnavailable={() => setReady(false)} /></div></SceneBoundary>}
  </div>;
}
