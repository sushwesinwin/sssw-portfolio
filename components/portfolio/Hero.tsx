import type { CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import LanyardBadge from "@/components/LanyardBadge";
import { heroTechSlots } from "@/lib/portfolio-data";

export default function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="premium-hero relative isolate overflow-hidden border-b border-white/10 bg-[#0a0c0f]">
      <a href="#work" className="absolute left-5 top-5 z-[60] -translate-y-24 rounded bg-[#f0eee8] px-4 py-3 text-sm text-[#0a0c0f] focus:translate-y-0">Skip to selected work</a>
      <div aria-hidden="true" className="premium-hero-grain pointer-events-none absolute inset-0 -z-10 opacity-30" />
      <div className="mx-auto flex min-h-svh max-w-7xl flex-col px-6 pt-28 sm:px-10 sm:pt-32 lg:px-16 lg:pt-28">
        <div className="flex items-center justify-between border-b border-white/10 pb-5 font-mono text-xs uppercase tracking-[0.2em] text-[#929aa5] sm:text-xs">
          <span className="flex items-center gap-2.5"><span aria-hidden="true" className="size-1.5 rounded-full bg-[#f97316]" />Independent perspective. Connected systems.</span>
          <span className="hidden sm:block">Portfolio / Su Shwe Sin Win</span>
        </div>
        <div className="relative grid flex-1 items-center gap-2 py-10 sm:gap-6 sm:py-12 lg:grid-cols-[1.1fr_1fr] lg:gap-10 lg:py-7">
          <div className="relative z-10">
            <p className="hero-enter hero-enter-1 mb-5 font-mono text-xs uppercase tracking-[0.22em] text-[#929aa5]">Full-stack software developer</p>
            <h1 id="hero-title" className="hero-enter hero-enter-2 max-w-3xl text-[clamp(3.5rem,6.5vw,6.25rem)] font-medium leading-[1.01] tracking-[-0.055em] text-white">
              Su Shwe<br />
              Sin Win.
            </h1>
            <p className="hero-enter hero-enter-3 mt-6 text-2xl font-medium leading-[1.08] tracking-[-0.05em] text-[#f0eee8] sm:text-3xl">
              Full Stack<br />
              <span className="text-[#929aa5]">Developer</span>
            </p>
            <p className="hero-enter hero-enter-3 mt-4 max-w-[28rem] text-base leading-8 text-[#929aa5] sm:text-lg sm:leading-8">I build full-stack applications that connect clear interfaces with dependable systems. Based in Singapore, working across the web.</p>
            <div className="hero-enter hero-enter-4 mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs uppercase tracking-[0.16em] text-[#929aa5] sm:text-xs">
              <span>Singapore <span aria-hidden="true" className="mx-2 text-white/20">/</span> Open to connection</span>
            </div>
          </div>
          <div className="relative mx-auto h-[24rem] w-full min-w-0 max-w-lg sm:h-[28rem] lg:h-[clamp(24rem,52svh,32rem)]">
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-[12%] bottom-[4%] top-[10%] rounded-full bg-[radial-gradient(ellipse_at_center,#ffffff06,transparent_70%)]" />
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
                        <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.18em] text-orange-400">Let&apos;s work together</p>
                        <p className="mt-4 text-[36px] font-semibold leading-[1.05] tracking-tight">Hire me<span className="text-orange-400">!</span></p>
                        <p className="mt-3 text-[11px] leading-relaxed text-neutral-400">Looking for a full-stack developer?<br />Let&apos;s talk about your team.</p>
                        <div className="mt-auto grid divide-y divide-white/10 border-y border-white/10 text-[11px]">
                          <a href="mailto:sushwesinw@gmail.com?subject=Let%27s%20work%20together" className="flex min-h-9 items-center justify-between font-medium text-orange-300 transition-colors hover:text-orange-200 focus-visible:outline-2 focus-visible:outline-orange-400">Let&apos;s talk <ArrowUpRight aria-hidden="true" className="size-3.5" /></a>
                          <a href="https://github.com/sushwesinwin" target="_blank" rel="noreferrer" className="flex min-h-8 items-center justify-between transition-colors hover:text-orange-300 focus-visible:outline-2 focus-visible:outline-orange-400">GitHub <ArrowUpRight aria-hidden="true" className="size-3.5 text-orange-400" /></a>
                          <a href="/Su_Shwe_Sin_Win_Web_Developer_Resume.pdf" target="_blank" rel="noreferrer" className="flex min-h-8 items-center justify-between transition-colors hover:text-orange-300 focus-visible:outline-2 focus-visible:outline-orange-400">View résumé <ArrowUpRight aria-hidden="true" className="size-3.5 text-orange-400" /></a>
                        </div>
                      </div>
                    }
                  />
          </div>
        </div>
        <div aria-hidden="true" className="scroll-line mx-auto mb-3 h-10 w-px shrink-0 bg-white/15" />
        <div role="group" aria-label="Technologies I work with" className="hero-logo-strip grid h-16 shrink-0 grid-cols-5 items-center gap-3 sm:h-20 sm:gap-4">
              {heroTechSlots.map(([first, second], index) => {
                const FirstIcon = first.icon;
                const SecondIcon = second.icon;

                return (
                  <div
                    key={first.name}
                    className="hero-logo-slot relative flex h-full items-center justify-center"
                    style={{ "--delay": `${index * 0.16}s` } as CSSProperties}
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
  );
}
