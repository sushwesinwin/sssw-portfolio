import { ArrowUpRight, Award, Mail } from "lucide-react";
import Image from "next/image";
import { FiGithub, FiLinkedin } from "react-icons/fi";

import Ferrofluid from "@/components/Ferrofluid";
import GlareHover from "@/components/GlareHover";
import LanyardBadge from "@/components/LanyardBadge";
import { PortfolioNav } from "@/components/portfolio-nav";
import { SelectedWorkSection } from "@/components/selected-work-section";
import SpotlightCard from "@/components/SpotlightCard";
import TargetCursor from "@/components/TargetCursor";
import {
  certificateDriveHref,
  certifications,
  education,
  footerColumns,
  heroTechSlots,
  pawConnectProject,
  selectedWork,
  techArsenal,
  training,
} from "@/lib/portfolio-data";

const pageContainer = "mx-auto w-full max-w-5xl px-4 sm:px-8 lg:px-10";
const cursorTarget = "hero-cursor-target";
const cursorSelector = `.${cursorTarget}`;

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0A0A0A] text-white">
      <GlareHover
        width="100%"
        height="auto"
        background="transparent"
        borderColor="transparent"
        borderRadius="0"
        glareOpacity={0.12}
        glareSize={180}
      >
        <section className="w-full overflow-hidden">
          <TargetCursor targetSelector={cursorSelector} cursorColor="#ffffff" />
          <div className={`${pageContainer} relative flex min-h-screen flex-col pb-28 pt-24 sm:pb-32`}>
            <PortfolioNav />
            <p aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 z-0 -translate-x-1/2 -translate-y-1/2 select-none whitespace-nowrap text-[clamp(4rem,18vw,13rem)] font-black leading-none tracking-normal text-white/[0.035]">
              DEVELOPER
            </p>
            <div className="relative z-20 flex flex-1 items-center justify-center py-8 text-center lg:py-10 lg:text-left">
              <div className="mx-auto grid w-full max-w-5xl items-center gap-6 lg:grid-cols-[0.92fr_1.08fr] lg:gap-10">
                <div>
                  <p className="hero-enter hero-enter-1 mb-4 font-mono text-xs font-semibold uppercase tracking-[0.32em] text-white/35 sm:text-sm">
                  Hello, I&apos;m
                  </p>
                  <h1 className="hero-enter hero-enter-2 text-[clamp(2.4rem,8vw,5rem)] font-black leading-[0.9] tracking-normal text-white/90">
                    Su Shwe Sin Win
                  </h1>
                  <p className="hero-enter hero-enter-3 mt-5 text-2xl font-semibold leading-tight text-white/85 sm:text-3xl">
                    Full Stack
                    <br />
                    <span className="text-white/35">Developer</span>
                  </p>
                  <p className="hero-enter hero-enter-4 mx-auto mt-6 max-w-xl text-base leading-7 text-white/52 sm:text-lg sm:leading-8 lg:mx-0">
                    Specialize in scalable SaaS applications, modern web technologies, and high-performance user experiences.
                  </p>
                </div>
                <div className="hero-enter hero-enter-1 h-[24rem] w-full min-w-0 sm:h-[30rem] lg:h-[34rem]">
                  <LanyardBadge
                    className="h-full w-full"
                    ariaLabel="Su Shwe Sin Win's developer ID badge"
                    frontContent={
                      <div className="flex h-full flex-col bg-[#f4f2ed] p-4 text-left">
                        <div className="mb-3 mt-1 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.16em]">
                          <span className="font-bold text-neutral-800">SSSW<span className="text-orange-600">.</span></span>
                          <span className="text-neutral-500">Developer / 01</span>
                        </div>
                        <div className="relative min-h-0 flex-1 overflow-hidden rounded-lg bg-neutral-200 ring-1 ring-black/5">
                          <Image src="/sssw.png" alt="Su Shwe Sin Win" fill sizes="260px" draggable={false} className="object-cover object-center" />
                        </div>
                        <p className="mt-3 text-[23px] font-bold leading-[1.05] tracking-tight">Su Shwe<br />Sin Win<span className="text-orange-600">.</span></p>
                        <p className="mt-1.5 text-[11px] text-neutral-600">Full Stack Developer</p>
                        <div className="mt-3 flex shrink-0 items-center justify-between border-t border-neutral-300/70 pt-2.5">
                          <span className="flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-wider text-neutral-600"><span className="size-1.5 rounded-full bg-orange-500" />Singapore</span>
                          <ArrowUpRight aria-hidden="true" className="size-3.5 text-orange-600" />
                        </div>
                      </div>
                    }
                    backContent={
                      <div className="flex h-full flex-col bg-[#191919] p-5 text-left text-white">
                        <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.18em] text-orange-400">Behind the build</p>
                        <p className="mt-4 text-[26px] font-semibold leading-[1.05] tracking-tight">Ideas into<br />interfaces<span className="text-orange-400">.</span></p>
                        <p className="mt-2 text-[10px] leading-relaxed text-neutral-400">Have something in mind?<br />Let&apos;s build it together.</p>
                        <div className="mt-auto grid divide-y divide-white/10 border-y border-white/10 text-[11px]">
                          <a href="mailto:sushwesinw@gmail.com" className="flex min-h-8 items-center justify-between transition-colors hover:text-orange-300 focus-visible:outline-2 focus-visible:outline-orange-400">Email me <ArrowUpRight aria-hidden="true" className="size-3.5 text-orange-400" /></a>
                          <a href="https://github.com/sushwesinwin" target="_blank" rel="noreferrer" className="flex min-h-8 items-center justify-between transition-colors hover:text-orange-300 focus-visible:outline-2 focus-visible:outline-orange-400">GitHub <ArrowUpRight aria-hidden="true" className="size-3.5 text-orange-400" /></a>
                          <a href="/Su_Shwe_Sin_Win_Web_Developer_Resume.pdf" target="_blank" rel="noreferrer" className="flex min-h-8 items-center justify-between transition-colors hover:text-orange-300 focus-visible:outline-2 focus-visible:outline-orange-400">View résumé <ArrowUpRight aria-hidden="true" className="size-3.5 text-orange-400" /></a>
                        </div>
                      </div>
                    }
                  />
                </div>
                <h1 className="sr-only">Su Shwe Sin Win, Full-Stack Developer</h1>
              </div>
            </div>
            <div className="scroll-line absolute bottom-20 left-1/2 hidden h-10 w-px -translate-x-1/2 bg-white/15 lg:block" />
            <div className="hero-logo-strip absolute inset-x-4 bottom-5 grid h-12 grid-cols-5 items-center gap-3 sm:inset-x-8 sm:h-14 sm:gap-4 lg:inset-x-10">
              {heroTechSlots.map(([first, second], index) => {
                const FirstIcon = first.icon;
                const SecondIcon = second.icon;

                return (
                  <div
                    key={first.name}
                    className="hero-logo-slot relative flex h-full items-center justify-center"
                    style={{ "--delay": `${index * 0.16}s` } as React.CSSProperties}
                  >
                    <FirstIcon
                      aria-label={first.name}
                      className="hero-logo-face hero-logo-front absolute size-7 text-white/70 sm:size-9"
                    />
                    <SecondIcon
                      aria-label={second.name}
                      className="hero-logo-face hero-logo-back absolute size-7 text-white/70 sm:size-9"
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </GlareHover>
      <SelectedWorkSection work={selectedWork} cursorTarget={cursorTarget} />
      <section id="paw-connect" className="border-y border-white/10 bg-[#0A0A0A] py-16 sm:py-20">
        <div className={`${pageContainer} grid items-center gap-8 lg:grid-cols-[1fr_1.05fr] lg:gap-12`}>
          <div>
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-white/35">
              {pawConnectProject.label}
            </p>
            <h2 className="mt-4 text-[clamp(2.2rem,8vw,4.5rem)] font-black leading-none tracking-normal text-white/90">
              {pawConnectProject.name}
            </h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-white/55 sm:text-lg sm:leading-8">
              {pawConnectProject.summary}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {pawConnectProject.stack.map((item) => (
                <span
                  key={item}
                  className="border border-white/10 px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] text-white/50"
                >
                  {item}
                </span>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={pawConnectProject.demoHref}
                target="_blank"
                rel="noreferrer"
                className={`${cursorTarget} inline-flex h-10 items-center gap-2 border border-white/15 px-4 text-sm font-semibold text-white transition hover:bg-white hover:text-black`}
              >
                Live Demo
                <ArrowUpRight className="size-4" />
              </a>
              <a
                href={pawConnectProject.githubHref}
                target="_blank"
                rel="noreferrer"
                className={`${cursorTarget} inline-flex h-10 items-center gap-2 border border-white/15 px-4 text-sm font-semibold text-white/70 transition hover:bg-white/[0.06] hover:text-white`}
              >
                <FiGithub className="size-4" />
                GitHub
              </a>
            </div>
          </div>
          <a
            href={pawConnectProject.demoHref}
            target="_blank"
            rel="noreferrer"
            className={`${cursorTarget} group block border border-white/10 bg-white/[0.02] p-2 shadow-[0_24px_70px_rgba(255,255,255,0.05)] transition hover:bg-white/[0.04]`}
          >
            <div className="relative aspect-[2658/1454] overflow-hidden">
              <Image
                src={pawConnectProject.image}
                alt={`${pawConnectProject.name} project preview`}
                fill
                loading="eager"
                sizes="(min-width: 1024px) 520px, 100vw"
                className="object-cover transition duration-500 group-hover:scale-[1.02]"
              />
            </div>
          </a>
        </div>
      </section>
      <section id="services" className={`${pageContainer} py-16 sm:py-20`}>
        <h2 className="text-center text-[clamp(1.6rem,8vw,3rem)] font-semibold leading-none tracking-normal text-white/85">
          Tech <span className="text-white/35">Arsenal</span>
        </h2>

        <div className="mt-8 grid grid-cols-2 border-l border-t border-white/10 sm:mt-10 sm:grid-cols-3 lg:grid-cols-4">
          {techArsenal.map(({ name, icon: Icon, color, description }) => (
            <div
              key={name}
              title={description}
              className={`${cursorTarget} group flex min-h-28 flex-col border-b border-r border-white/10 px-3 py-4 text-center text-white transition duration-300 hover:bg-white/[0.04] sm:min-h-32`}
            >
              <div className="flex flex-1 flex-col items-center justify-center">
                <span className={`flex size-9 items-center justify-center ${color}`}>
                  <Icon className="size-6" />
                </span>
                <span className="mt-3 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-white/80">
                  {name}
                </span>
              </div>
              <span className="font-mono text-[9px] font-normal uppercase tracking-[0.16em] text-white/35 opacity-0 transition group-hover:opacity-100">
                {description}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section id="certifications" className="relative overflow-hidden py-16 sm:py-20">
        <div className="absolute inset-0 opacity-35">
          <Ferrofluid
            className="h-full w-full"
            dpr={1}
            colors={["#ffffff", "#7c3aed", "#0A0A0A"]}
            speed={0.25}
            scale={1.9}
            turbulence={0.7}
            fluidity={0.08}
            opacity={0.45}
            mouseInteraction={false}
            mixBlendMode="screen"
          />
        </div>
        <div className={`${pageContainer} relative`}>
          <h2 className="text-center text-[clamp(1.6rem,8vw,3rem)] font-semibold leading-none tracking-normal text-white/85">
            <span className="text-white/35">Education, Certifications &amp; </span>Training
          </h2>

          <div className="mt-8 grid items-stretch gap-4 sm:mt-10 md:grid-cols-3">
            <a
              href="https://tuthanlyin.edu.mm/department/electronic-engineering/#flipbook-df_979/3/"
              target="_blank"
              rel="noreferrer"
              className={`${cursorTarget} group flex min-h-0 flex-col border border-white/10 bg-[#0A0A0A]/70 p-5 text-white backdrop-blur-md transition hover:bg-white/[0.04] sm:min-h-72`}
            >
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/35">
                  Education
                </span>
                <span className="flex size-9 shrink-0 items-center justify-center border border-white/10 text-white/55">
                  <Award className="size-4" />
                </span>
              </div>
              <p className="mt-6 font-medium leading-6 text-white/85">
                Technological University (Thanlyin), Myanmar
              </p>
              <div className="mt-5 flex-1 divide-y divide-white/10 border-t border-white/10">
                {education.map(([period, degree]) => (
                  <div key={degree} className="py-3">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/35">{period}</p>
                    <p className="mt-1 text-sm leading-5 text-white/70">{degree}</p>
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between gap-4 border-t border-white/10 pt-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-sky-300/80 transition group-hover:text-sky-200">
                  View Curriculum
                </span>
                <ArrowUpRight className="size-4 shrink-0 text-sky-300/80 transition group-hover:text-sky-200" />
              </div>
            </a>
            {certifications.map(({ name, issuer, credential, description, href }) => (
              <a
                key={credential}
                href={href}
                target="_blank"
                rel="noreferrer"
                className={`${cursorTarget} group flex min-h-0 flex-col justify-between border border-white/10 bg-[#0A0A0A]/70 p-5 text-white backdrop-blur-md transition hover:bg-white/[0.04] sm:min-h-72`}
              >
                <div className="flex flex-1 flex-col">
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/35">
                      Certification
                    </span>
                    <span className="flex size-9 shrink-0 items-center justify-center border border-white/10 text-white/55">
                      <Award className="size-4" />
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col items-center justify-center py-6 text-center">
                    <p className="font-medium leading-6 text-white/85">{name}</p>
                    <p className="mt-3 text-sm leading-6 text-white/55">{description}</p>
                    <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-white/40">
                      {issuer}
                    </p>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-4 border-t border-white/10 pt-4">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-sky-300/80 transition group-hover:text-sky-200">
                    Credential {credential}
                  </span>
                  <ArrowUpRight className="size-4 shrink-0 text-sky-300/80 transition group-hover:text-sky-200" />
                </div>
              </a>
            ))}
            <a
              href={certificateDriveHref}
              target="_blank"
              rel="noreferrer"
              className={`${cursorTarget} group flex min-h-0 flex-col border border-white/10 bg-[#0A0A0A]/70 p-5 text-white backdrop-blur-md transition hover:bg-white/[0.04] sm:min-h-72`}
            >
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/35">
                  Training
                </span>
                <span className="flex size-9 shrink-0 items-center justify-center border border-white/10 text-white/55">
                  <Award className="size-4" />
                </span>
              </div>
              <p className="mt-6 font-medium leading-6 text-white/85">Additional Training</p>
              <div className="mt-5 flex-1 divide-y divide-white/10 border-t border-white/10">
                {training.map((item) => (
                  <p key={item} className="py-3 text-sm leading-6 text-white/65">
                    {item}
                  </p>
                ))}
              </div>
              <div className="flex items-center justify-between gap-4 border-t border-white/10 pt-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-sky-300/80 transition group-hover:text-sky-200">
                  View More Certificates
                </span>
                <ArrowUpRight className="size-4 shrink-0 text-sky-300/80 transition group-hover:text-sky-200" />
              </div>
            </a>
          </div>
        </div>
      </section>
      <SpotlightCard
        as="footer"
        data-native-cursor
        spotlightColor="rgba(255, 255, 255, 0.08)"
        className="relative overflow-hidden bg-[#0A0A0A] px-4 pb-10 text-white sm:px-8 sm:pb-12 lg:px-10"
      >
        <div className="relative z-10 h-px w-full bg-white/10" />
        <p className="relative z-10 mx-auto mt-14 max-w-3xl text-center text-[clamp(1.6rem,8vw,3rem)] font-semibold leading-tight tracking-normal text-white/35 sm:mt-20">
          Enjoy <span className="text-white">exploring new tech</span> and <span className="text-white">keeping up with trends.</span>
        </p>
        <div className="relative z-10 mt-14 h-px w-full bg-white/10 sm:mt-20" />
        <div className="relative z-10 mx-auto mt-16 grid w-full max-w-5xl gap-10 text-center sm:mt-20 md:grid-cols-[1fr_2fr] md:text-left">
          <div className="flex flex-col items-center md:items-start">
            <p className="text-2xl font-black tracking-normal text-white">SU SHWE SIN WIN</p>
            <p className="mt-5 flex items-center gap-2 text-sm text-white/50">
              <span className="relative h-4 w-2 shrink-0" aria-hidden="true">
                <span className="absolute left-1/2 top-0 size-1.5 -translate-x-1/2 rounded-full border border-white/75" />
                <span className="absolute left-1/2 top-1.5 h-2.5 w-px -translate-x-1/2 bg-white/75" />
              </span>
              Choa Chu Kang, Singapore
            </p>
          </div>

          <div>
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-10">
              {footerColumns.map(({ title, links }) => (
                <div key={title}>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/35">{title}</p>
                  <div className="mt-4 grid gap-3">
                    {links.map(([label, href]) => (
                      <a key={label} href={href} className="cursor-pointer text-sm font-semibold text-white/65 transition hover:text-white">
                        {label}
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="relative z-10 mx-auto mb-24 mt-10 flex w-full max-w-5xl flex-col items-center justify-center gap-4 text-center text-xs font-semibold text-white/45 sm:mb-32 sm:mt-14 sm:flex-row sm:justify-between sm:gap-6 sm:text-left lg:mb-40">
          <p className="max-w-[18rem] leading-5 sm:max-w-none">
            Built by SU SHWE SIN WIN. The source code is available on{" "}
            <a className="cursor-pointer text-sky-400 transition hover:text-sky-300" href="https://github.com/sushwesinwin/sssw-portfolio" target="_blank" rel="noreferrer">
              GitHub
            </a>.
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <a className="flex size-9 cursor-pointer items-center justify-center transition hover:text-white" href="mailto:sushwesinw@gmail.com" aria-label="Email">
              <Mail className="size-4" />
            </a>
            <a className="flex size-9 cursor-pointer items-center justify-center transition hover:text-white" href="https://github.com/sushwesinwin" target="_blank" rel="noreferrer" aria-label="GitHub">
              <FiGithub className="size-4" />
            </a>
            <a className="flex size-9 cursor-pointer items-center justify-center transition hover:text-white" href="https://www.linkedin.com/in/su-shwe-sin-win/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <FiLinkedin className="size-4" />
            </a>
          </div>
        </div>

        <p aria-hidden="true" className="absolute bottom-[-0.18em] left-1/2 -translate-x-1/2 select-none whitespace-nowrap text-[clamp(3.2rem,13vw,14rem)] font-black leading-none tracking-normal text-white/[0.06]">
          PORTFOLIO
        </p>
      </SpotlightCard>
    </main>
  );
}
