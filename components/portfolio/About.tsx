import { ArrowDownRight } from "lucide-react";
import Reveal from "./Reveal";

const chapters = [
  { step: "01", title: "An engineering foundation.", text: "My path started in electronics and communication engineering. It shaped the way I approach problems: understand the system, examine the constraints, and work through the details." },
  { step: "02", title: "A practical perspective.", text: "Operations taught me to look beyond individual tasks and consider how people, processes, and systems fit together. That perspective carries into how I approach software." },
  { step: "03", title: "Building through software.", text: "Today, I work across interfaces, APIs, and databases. I enjoy turning complex requirements into clear experiences, and learning the tools that help me build them well." },
];

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="portfolio-section">
      <Reveal className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
        <div data-reveal>
          <p className="section-eyebrow">01 / Perspective</p>
          <h2 id="about-title" className="section-title mt-5">Different paths.<br /><span className="text-[#929aa5]">A connected way<br />of thinking.</span></h2>
          <ArrowDownRight aria-hidden="true" className="mt-9 size-9 text-[#f97316]" strokeWidth={1} />
        </div>
        <div className="divide-y divide-white/10">
          {chapters.map(chapter => (
            <article key={chapter.step} data-reveal className="grid grid-cols-[2rem_1fr] gap-4 py-8 sm:gap-6">
              <span className="pt-1 font-mono text-xs text-[#f97316]">{chapter.step}</span>
              <div><h3 className="text-lg font-medium text-[#f0eee8]">{chapter.title}</h3><p className="mt-3 text-base leading-8 text-[#929aa5] sm:text-lg sm:leading-8">{chapter.text}</p></div>
            </article>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
