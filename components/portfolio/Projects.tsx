import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projectCases } from "@/lib/project-cases";
import ProjectDevice from "./ProjectDevice";
import Reveal from "./Reveal";

export default function Projects() {
  return <section id="work" aria-labelledby="projects-title" className="portfolio-section">
    <Reveal>
      <div data-reveal className="mb-12 flex flex-wrap items-end justify-between gap-5">
        <div><p className="section-eyebrow">03 / Selected work</p><h2 id="projects-title" className="section-title mt-5">Built for<br /><span className="text-[#929aa5]">the real world.</span></h2></div>
        <p className="max-w-xs text-base leading-8 sm:text-lg text-[#929aa5]">Paw Connect — a personal full-stack project bringing pet-care assistance, services, and community support together.</p>
      </div>
      <div className="space-y-20 sm:space-y-28">
        {projectCases.filter(project => project.slug === "paw-connect").map((project, index) => <article key={project.slug} data-reveal className="grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <ProjectDevice image={project.image} title={project.title} />
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#f97316]">0{index + 1} / {project.category}</p>
            <h3 className="mt-4 text-3xl font-medium tracking-tight text-[#f0eee8]">{project.title}</h3>
            <p className="mt-2 text-base leading-8 text-[#929aa5] sm:text-lg">{project.role}</p>
            <p className="mt-5 text-base leading-8 sm:text-lg text-[#929aa5]">{project.summary}</p>
            <ul className="mt-5 flex flex-wrap gap-2">{project.stack.map(tool => <li key={tool} className="border border-white/10 rounded-sm px-3 py-1.5 font-mono text-xs leading-5 sm:text-sm text-[#afb6c0]">{tool}</li>)}</ul>
            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm leading-6">
              <Link href={`/projects/${project.slug}`} className="inline-flex min-h-11 items-center gap-3 text-[#f0eee8] underline decoration-[#f97316]/60 underline-offset-8 hover:text-[#f97316] focus-visible:outline-2 focus-visible:outline-[#f97316]">Read case study <ArrowUpRight aria-hidden="true" className="size-3.5 shrink-0" /></Link>
              <a href={project.href} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 text-[#929aa5] hover:text-[#f0eee8]">Live site <ArrowUpRight aria-hidden="true" className="size-3.5 shrink-0" /></a>
              {project.github && <a href={project.github} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center text-[#929aa5] hover:text-[#f0eee8]">GitHub ↗</a>}
            </div>
          </div>
        </article>)}
      </div>
    </Reveal>
  </section>;
}
