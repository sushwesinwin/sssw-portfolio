import Image from "next/image";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import type { selectedWork } from "@/lib/portfolio-data";

type Props = { work: (typeof selectedWork)[number] };

export default function WorkPreviews({ work }: Props) {
  return (
    <div className="mt-6 border-t border-white/10">
      <p className="py-3 font-mono text-xs uppercase tracking-wider text-[#929aa5]">Selected projects / Explore previews</p>
      {work.images.map(project => (
        <details key={project.src} name={`projects-${work.slug}`} className="group border-b border-white/10">
          <summary className="flex min-h-20 cursor-pointer list-none items-center gap-4 rounded-sm py-3 text-sm leading-6 text-[#d3d7dd] transition-colors hover:text-[#f97316] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f97316] [&::-webkit-details-marker]:hidden">
            <span className="relative h-12 w-20 shrink-0 overflow-hidden rounded border border-white/10 bg-white/5">
              <Image src={project.src} alt="" fill sizes="80px" className="object-cover object-top transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none" />
            </span>
            <span className="flex-1 font-medium">{project.title}</span>
            <span className="sr-only"> — expand project preview</span>
            <ChevronDown aria-hidden="true" className="size-4 shrink-0 text-[#f97316] transition-transform group-open:rotate-180 motion-reduce:transition-none" />
          </summary>
          <div className="experience-preview pb-5 pt-2">
            <a href={project.href} target="_blank" rel="noreferrer" aria-label={`Visit ${project.title} (opens in a new tab)`} className="block overflow-hidden rounded-md border border-white/10 bg-[#151a21] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f97316]">
              <div aria-hidden="true" className="flex items-center gap-1.5 border-b border-white/10 px-4 py-3"><span className="size-1.5 rounded-full bg-[#f97316]/60" /><span className="size-1.5 rounded-full bg-white/20" /><span className="size-1.5 rounded-full bg-white/20" /></div>
              <div className="relative aspect-video overflow-hidden">
                <Image src={project.src} alt={`${project.title} screenshot`} fill sizes="(min-width: 1024px) 650px, 85vw" className="object-cover object-top" />
              </div>
              <span className="flex items-center justify-between gap-3 border-t border-white/10 px-4 py-3 text-sm leading-6 text-[#f97316]">Visit project<span className="sr-only"> (opens in a new tab)</span><ArrowUpRight aria-hidden="true" className="size-4 shrink-0" /></span>
            </a>
          </div>
        </details>
      ))}
    </div>
  );
}
