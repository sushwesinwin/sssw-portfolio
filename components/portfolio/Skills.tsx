"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { Box, Braces, Database, Layers } from "lucide-react";
import { skillGroups } from "@/lib/portfolio-skills";
import { techArsenal } from "@/lib/portfolio-data";
import { SceneBoundary, useSceneVisibility } from "./SceneSupport";

const SkillsScene = dynamic(() => import("./scenes/SkillsScene"), { ssr: false });
const icons = [Layers, Braces, Database, Box];

export default function Skills() {
  const [selected, setSelected] = useState(0);
  const [ready, setReady] = useState(false);
  const { host, eligible, active, loaded } = useSceneVisibility();
  const current = skillGroups[selected];
  const technologies = techArsenal.filter(tool => current.tools.includes(tool.name));
  function selectCategory(index: number) {
    if (index === selected) return;
    setSelected(index);
  }

  return (
    <section id="services" aria-labelledby="skills-title" className="border-y border-white/10">
      <div className="portfolio-section grid items-center gap-6 max-md:!py-14 md:gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <div>
          <p className="section-eyebrow">02 / Tech arsenal</p>
          <h2 id="skills-title" className="section-title mt-5">The right tools.<br /><span className="text-[#929aa5]">Connected by craft.</span></h2>
          <p className="mt-4 max-w-md text-base leading-8 sm:text-lg md:mt-6 text-[#929aa5]">From the first interaction to the data behind it. Explore the layers of my everyday development stack.</p>
          <div className="mt-6 grid grid-cols-2 gap-2 md:mt-8 md:grid-cols-1" role="group" aria-label="Explore skill categories">
            {skillGroups.map((group, index) => {
              const Icon = icons[index];
              const isSelected = selected === index;
              return (
                <button key={group.name} type="button" aria-pressed={isSelected} aria-controls="skills-display" onClick={() => selectCategory(index)} className={`flex min-h-14 items-center gap-2 rounded-lg px-3 py-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f97316] md:min-h-16 md:gap-4 md:px-4 ${isSelected ? "bg-[#f97316]/[0.07]" : "bg-white/[0.015] hover:bg-white/[0.035]"}`}>
                  <span className={`flex size-8 shrink-0 items-center justify-center rounded-md md:size-9 ${isSelected ? "bg-[#f97316]/10 text-[#f97316]" : "bg-white/5 text-[#929aa5]"}`}><Icon aria-hidden="true" className="size-4" /></span>
                  <span className="min-w-0 flex-1">
                    <span className={`block text-sm font-medium ${isSelected ? "text-[#f0eee8]" : "text-[#c2c8d0]"}`}>{group.name}</span>
                    <span className="mt-1 hidden text-xs leading-5 text-[#929aa5] md:block">{group.subtitle}</span>
                  </span>
                  <span className="hidden shrink-0 font-mono text-xs text-[#929aa5] md:inline">{group.tools.length} tools</span>
                  <span aria-hidden="true" className={`size-1.5 shrink-0 rounded-full ${isSelected ? "bg-[#f97316]" : "bg-white/15"}`} />
                </button>
              );
            })}
          </div>
          <div className="sr-only" aria-live="polite" aria-atomic="true">
            <h3>{current.name} / {current.subtitle}</h3>
            <ul>{current.tools.map(tool => <li key={tool}>{tool}</li>)}</ul>
          </div>
        </div>

        <div ref={host} id="skills-display" className="relative isolate h-[360px] rounded-2xl sm:h-[420px] md:h-[460px] lg:h-[500px]">
          <div className="pointer-events-none absolute inset-x-5 top-6 z-10 flex items-center justify-between gap-3 md:inset-x-7">
            <span className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.16em] text-[#f97316]"><span aria-hidden="true" className="size-1.5 rounded-full bg-[#f97316]" />{current.name}</span>
            <span className="rounded-full py-1 font-mono text-xs uppercase tracking-wider text-[#929aa5] md:px-2.5 md:text-xs">{current.tools.length} technologies</span>
          </div>
          <div key={current.name} aria-hidden="true" className={`absolute inset-x-0 bottom-6 top-14 mx-auto grid w-full max-w-sm ${technologies.length === 4 ? "grid-cols-2" : "grid-cols-3"} gap-3 place-content-center p-4 transition-opacity duration-500 motion-reduce:transition-none md:bottom-12 md:p-6 ${eligible && ready ? "pointer-events-none opacity-0" : "opacity-100"}`}>
            {technologies.map(({ name, icon: Icon, color }) => (
              <div key={name} className="skills-category-enter flex min-h-20 flex-col items-center justify-center gap-2 rounded-xl md:aspect-square md:min-h-0 md:gap-3">
                <Icon className={`size-8 ${name === "Prisma" ? "text-slate-300" : color}`} />
                <span className="text-center font-mono text-xs leading-5 text-[#929aa5] md:text-xs md:tracking-wider">{name}</span>
              </div>
            ))}
          </div>
          {eligible && loaded && <SceneBoundary onUnavailable={() => setReady(false)}><div className="absolute inset-0"><SkillsScene active={active} selected={selected} onReady={() => setReady(true)} onUnavailable={() => setReady(false)} /></div></SceneBoundary>}
        </div>
      </div>
    </section>
  );
}
