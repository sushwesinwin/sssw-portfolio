import { ArrowUpRight } from "lucide-react";
import { selectedWork, education, certifications, certificateDriveHref, training } from "@/lib/portfolio-data";
import Reveal from "./Reveal";
import WorkPreviews from "./WorkPreviews";

export default function Experience() {
  return <section id="experience" aria-labelledby="experience-title" className="border-y border-white/10 bg-[#0e1116]">
    <Reveal className="portfolio-section">
      <div data-reveal className="mb-12"><p className="section-eyebrow">04 / Experience</p><h2 id="experience-title" className="section-title mt-5">A practice shaped<br /><span className="text-[#929aa5]">by real teams.</span></h2></div>
      <ol className="experience-timeline relative">
        {selectedWork.map(work => <li key={work.slug} data-reveal className="relative grid gap-4 pb-16 pl-7 last:pb-0 sm:pl-10 lg:grid-cols-[0.65fr_1.35fr] lg:gap-16">
          <span aria-hidden="true" className="absolute -left-[4px] top-1.5 size-[7px] rounded-full bg-[#f97316] ring-[5px] ring-[#0e1116]" />
          <div><p className="font-mono text-base leading-8 uppercase tracking-wide text-[#f97316] sm:text-lg">{work.period}</p><p className="mt-2 text-base leading-8 text-[#929aa5] sm:text-lg">{work.location}</p></div>
          <div>
            <h3 className="text-lg font-medium leading-7 text-[#f0eee8]">{work.role}</h3>
            <p className="mt-1 text-base leading-8 text-[#f97316] sm:text-lg">{work.company}</p>
            <p className="mt-4 text-base leading-8 text-[#929aa5] sm:text-lg">{work.summary}</p>
            <p className="mt-4 text-base leading-8 text-[#afb6c0] sm:text-lg"><span className="text-[#6e7887]">Project scope / </span>{work.projects}</p>
            <WorkPreviews work={work} />
          </div>
        </li>)}
      </ol>
      <div id="certifications" className="mt-20 border-t border-white/10 pt-12">
        <div data-reveal>
          <p className="section-eyebrow">Foundations / Continued learning</p>
          <h3 className="section-title mt-5">Education, Certifications<br /><span className="text-[#929aa5]">&amp; Training.</span></h3>
        </div>
        <div className="mt-8 grid items-stretch gap-5 lg:grid-cols-3">
          <a data-reveal href="https://tuthanlyin.edu.mm/department/electronic-engineering/#flipbook-df_979/3/" target="_blank" rel="noreferrer" aria-label="Education: view curriculum (opens in a new tab)" className="group flex flex-col rounded-md border border-white/10 bg-white/[0.025] p-6 transition-colors hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f97316]">
            <p className="section-eyebrow">Education</p>
            <h4 className="mt-5 text-lg font-medium leading-7 text-[#f0eee8]">Technological University (Thanlyin), Myanmar</h4>
            <div className="mt-5 flex-1 divide-y divide-white/10 border-t border-white/10">
              {education.map(([period, degree]) => <div key={degree} className="py-4"><p className="font-mono text-sm text-[#f97316]">{period}</p><p className="mt-2 text-base leading-8 sm:text-lg text-[#afb6c0]">{degree}</p></div>)}
            </div>
            <span className="mt-5 flex items-center justify-between gap-3 border-t border-white/10 pt-4 text-sm font-medium leading-6 text-[#f97316] underline underline-offset-4">View Curriculum<ArrowUpRight aria-hidden="true" className="size-4 shrink-0" /></span>
          </a>
          {certifications.map(certificate => <a data-reveal key={certificate.credential} href={certificate.href} target="_blank" rel="noreferrer" aria-label={`${certificate.name}: view credential (opens in a new tab)`} className="group flex flex-col rounded-md border border-white/10 bg-white/[0.025] p-6 transition-colors hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f97316]">
            <p className="section-eyebrow">Certification</p>
            <h4 className="mt-5 text-lg font-medium leading-7 text-[#f0eee8]">{certificate.name}</h4>
            <p className="mt-2 text-sm text-[#f97316]">{certificate.issuer}</p>
            <p className="mt-5 flex-1 text-base leading-8 sm:text-lg text-[#afb6c0]">{certificate.description}</p>
            <p className="mt-5 break-words font-mono text-sm text-[#929aa5]">Credential: {certificate.credential}</p>
            <span className="mt-5 flex items-center justify-between gap-3 border-t border-white/10 pt-4 text-sm font-medium leading-6 text-[#f97316] underline underline-offset-4">View Credential<ArrowUpRight aria-hidden="true" className="size-4 shrink-0" /></span>
          </a>)}
          <a data-reveal href={certificateDriveHref} target="_blank" rel="noreferrer" aria-label="Training: view more certificates (opens in a new tab)" className="group flex flex-col rounded-md border border-white/10 bg-white/[0.025] p-6 transition-colors hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f97316]">
            <p className="section-eyebrow">Training</p>
            <h4 className="mt-5 text-lg font-medium leading-7 text-[#f0eee8]">Additional Training</h4>
            <ul className="mt-5 flex-1 divide-y divide-white/10 border-t border-white/10">{training.map(item => <li key={item} className="py-4 text-base leading-8 sm:text-lg text-[#afb6c0]">{item}</li>)}</ul>
            <span className="mt-5 flex items-center justify-between gap-3 border-t border-white/10 pt-4 text-sm font-medium leading-6 text-[#f97316] underline underline-offset-4">View More Certificates<ArrowUpRight aria-hidden="true" className="size-4 shrink-0" /></span>
          </a>
        </div>
      </div>
    </Reveal>
  </section>;
}
