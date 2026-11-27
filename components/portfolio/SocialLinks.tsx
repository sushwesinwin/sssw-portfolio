"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { socialLinks } from "@/lib/social-links";
import { SceneBoundary, useSceneVisibility } from "./SceneSupport";

const SocialScene = dynamic(() => import("./scenes/SocialScene"), { ssr: false });

export default function SocialLinks() {
  const { host, eligible, active, loaded } = useSceneVisibility();
  const [ready, setReady] = useState(false);
  const [highlighted, setHighlighted] = useState<number | null>(null);

  return <div ref={host} className="relative mt-7 w-full max-w-sm">
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 [&_*]:!pointer-events-none top-0 h-20">
      {eligible && loaded && <SceneBoundary onUnavailable={() => setReady(false)}><SocialScene active={active} highlighted={highlighted} onReady={() => setReady(true)} onUnavailable={() => setReady(false)} /></SceneBoundary>}
    </div>
    <div className="grid grid-cols-5 gap-1">
      {socialLinks.map(({ name, href, icon: Icon, color }, index) => <a key={name} href={href} target="_blank" rel="noreferrer" aria-label={`${name} (opens in a new tab)`} onMouseEnter={() => setHighlighted(index)} onMouseLeave={() => setHighlighted(null)} onFocus={() => setHighlighted(index)} onBlur={() => setHighlighted(null)} className="group relative flex min-w-0 flex-col items-center rounded-lg text-sm leading-6 text-[#929aa5] transition-colors hover:bg-white/[0.025] hover:text-[#f0eee8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f97316]">
        <span className="flex h-20 items-center justify-center"><Icon aria-hidden="true" style={{ color }} className={`size-8 transition-opacity duration-200 motion-reduce:transition-none ${eligible && ready ? "opacity-0" : "opacity-100"}`} /></span>
      </a>)}
    </div>
  </div>;
}
