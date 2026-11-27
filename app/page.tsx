import { PortfolioNav } from "@/components/portfolio-nav";
import Hero from "@/components/portfolio/Hero";
import About from "@/components/portfolio/About";
import Skills from "@/components/portfolio/Skills";
import Projects from "@/components/portfolio/Projects";
import Experience from "@/components/portfolio/Experience";
import Contact from "@/components/portfolio/Contact";
import BackToTop from "@/components/portfolio/BackToTop";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0c0f] text-[#f0eee8]">
      <PortfolioNav />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Contact />
      <footer className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5 border-t border-white/10 px-6 py-7 font-mono text-xs uppercase tracking-[0.12em] text-[#929aa5] sm:px-10 lg:px-16">
        <span>© {new Date().getFullYear()} Su Shwe Sin Win</span>
        <a href="https://github.com/sushwesinwin/sssw-portfolio" target="_blank" rel="noreferrer" className="inline-flex min-h-8 items-center hover:text-[#f97316]">Designed with intention. Built with code. ↗</a>
      </footer>
      <BackToTop />
    </main>
  );
}
