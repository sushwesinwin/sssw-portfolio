import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { projectCases } from "@/lib/project-cases";

export function generateStaticParams() {
  return projectCases.map(project => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projectCases.find(item => item.slug === slug);
  if (!project) return {};
  return { title: `${project.title} — Case study | Su Shwe Sin Win`, description: project.summary, alternates: { canonical: `/projects/${slug}` }, openGraph: { title: `${project.title} — Su Shwe Sin Win`, description: project.summary, images: [{ url: project.image, width: 1280, height: 720, alt: project.title }] } };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projectCases.find(item => item.slug === slug);
  if (!project) notFound();
  return <main className="min-h-screen bg-[#0a0c0f] text-[#f0eee8]">
    <div className="portfolio-section !pb-12 !pt-10 sm:!pt-16">
      <Link href="/#work" className="inline-flex min-h-11 items-center gap-3 text-sm leading-6 text-[#929aa5] hover:text-[#f97316]"><ArrowLeft aria-hidden="true" className="size-4" />Back to selected work</Link>
      <p className="section-eyebrow mt-12">Case study / {project.category}</p>
      <h1 className="mt-5 text-[clamp(3rem,7vw,6rem)] font-medium leading-none tracking-[-0.05em]">{project.title}</h1>
      <p className="mt-6 max-w-2xl text-base leading-8 text-[#929aa5] sm:text-lg">{project.summary}</p>
      <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm leading-6"><a href={project.href} target="_blank" rel="noreferrer" className="flex min-h-11 items-center gap-2 text-[#f97316]">Visit live site<ArrowUpRight aria-hidden="true" className="size-4" /></a>{project.github && <a href={project.github} target="_blank" rel="noreferrer" className="flex min-h-11 items-center text-[#f97316]">View GitHub repository ↗</a>}</div>
      <div className="relative mt-8 aspect-video overflow-hidden rounded-sm border border-white/10"><Image src={project.image} alt={`${project.title} application screenshot`} fill priority sizes="(min-width: 1280px) 1152px, 90vw" className="object-cover object-top" /></div>
      <div className="mt-14 grid gap-12 border-t border-white/10 pt-10 lg:grid-cols-[0.6fr_1.4fr] lg:gap-20">
        <aside><p className="section-eyebrow">Role</p><p className="mt-3 text-base leading-8 sm:text-lg">{project.role}</p><p className="section-eyebrow mt-8">Technology stack</p><ul className="mt-4 flex flex-wrap gap-2">{project.stack.map(tool => <li key={tool} className="border border-white/10 rounded-sm px-3 py-1.5 font-mono text-xs leading-5 sm:text-sm text-[#929aa5]">{tool}</li>)}</ul></aside>
        <div className="space-y-10">{[{ label: "01 / The challenge", text: project.challenge }, { label: "02 / The solution", text: project.solution }, { label: "03 / My contribution", text: project.contribution }].map(section => <section key={section.label}><h2 className="text-xl font-medium">{section.label}</h2><p className="mt-4 text-base leading-8 sm:text-lg text-[#929aa5]">{section.text}</p></section>)}</div>
      </div>
      <div className="mt-20 border-t border-white/10 pt-8"><Link href="/#contact" className="inline-flex min-h-11 items-center gap-3 text-sm leading-6 text-[#f97316]">Start a conversation <ArrowUpRight aria-hidden="true" className="size-4" /></Link></div>
    </div>
  </main>;
}
