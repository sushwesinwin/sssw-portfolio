"use client";

import {
  ArrowRight,
  BriefcaseBusiness,
  Copy,
  Home,
  Layers,
  Mail,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { SiDailydotdev } from "react-icons/si";

import { Button } from "@/components/ui/button";
import DrawerContactEffects from "@/components/portfolio/DrawerContactEffects";
import ContactDock from "@/components/portfolio/ContactDock";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "#home", label: "Home", icon: Home },
  { href: "#work", label: "Work", icon: BriefcaseBusiness },
  { href: "#services", label: "Stack", icon: Layers },
];

const socialItems = [
  { href: "https://x.com/sushwesinw", label: "X", icon: FaXTwitter },
  {
    href: "https://github.com/sushwesinwin",
    label: "GitHub",
    icon: FaGithub,
  },
  {
    href: "https://www.linkedin.com/in/su-shwe-sin-win/",
    label: "LinkedIn",
    icon: FaLinkedinIn,
  },
  {
    href: "https://daily.dev/sssw",
    label: "daily.dev",
    icon: SiDailydotdev,
  },
];

const linkButtonClass =
  "hero-cursor-target group relative size-8 rounded-none border-transparent bg-transparent p-0 text-white/75 hover:border-transparent hover:bg-transparent hover:text-white sm:size-9";

const ctaButtonClass =
  "hero-cursor-target h-8 w-auto rounded-none border-transparent bg-white px-2 py-0 text-neutral-950 hover:border-transparent hover:bg-white/90 hover:text-neutral-950 sm:h-9 sm:px-3";

const resumeButtonClass =
  "hero-cursor-target h-8 w-auto rounded-none border-transparent bg-white/[0.08] px-2 py-0 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-white/80 hover:border-transparent hover:bg-white/[0.12] hover:text-white sm:h-9 sm:px-3 sm:text-xs";

const tooltipClass =
  "pointer-events-none absolute left-1/2 top-full z-50 mt-3 hidden -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-md bg-neutral-900 px-2.5 py-1 text-xs font-medium text-white opacity-0 shadow-lg shadow-black/30 transition sm:block sm:group-hover:translate-y-0 sm:group-hover:opacity-100 sm:group-focus-visible:translate-y-0 sm:group-focus-visible:opacity-100";

const contactIconClass =
  "flex size-12 shrink-0 items-center justify-center text-[#f97316] [&>svg]:size-7";

export function PortfolioNav() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [copied, setCopied] = useState(false);
  const email = "sushwesinw@gmail.com";


  useEffect(() => {
    let lastY = window.scrollY;

    const onScroll = () => {
      const currentY = window.scrollY;

      setScrolled(currentY > 24);
      setHidden(currentY > lastY && currentY > 96);
      lastY = currentY;
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed left-1/2 top-5 z-50 flex max-w-[calc(100vw-1rem)] -translate-x-1/2 items-center gap-1.5 rounded-[1.2rem] bg-white/[0.045] px-2 py-2 text-white/75 shadow-[0_12px_36px_rgba(0,0,0,0.22)] backdrop-blur-xl transition-all duration-300 sm:top-7 sm:gap-3 sm:px-4 sm:py-2.5",
        scrolled && "bg-[#0A0A0A]/65",
        hidden && "-translate-y-24 opacity-0"
      )}
    >
      {navItems.map(({ href, label, icon: Icon }) => (
        <Button
          key={label}
          asChild
          variant="outline"
          size="sm"
          className={linkButtonClass}
        >
          <a href={href} aria-label={`${label} (opens in a new tab)`}>
            <Icon className="size-4 stroke-[1.8] sm:size-5" />
            <span aria-hidden="true" className={tooltipClass}>{label}</span>
          </a>
        </Button>
      ))}

      <Button
        asChild
        variant="outline"
        size="sm"
        className={resumeButtonClass}
      >
        <a
          href="/Su_Shwe_Sin_Win_Web_Developer_Resume.pdf?v=20261018"
          download="Su_Shwe_Sin_Win_Web_Developer_Resume.pdf"
          aria-label="Download resume"
        >
          Resume
        </a>
      </Button>

      <Drawer direction="bottom">
        <DrawerTrigger asChild>
          <Button
            variant="outline"
            size="sm"
            className={ctaButtonClass}
            aria-label="Contact"
          >
            <span className="hidden whitespace-nowrap font-mono text-xs font-semibold uppercase tracking-[0.12em] min-[390px]:inline sm:text-xs">
              Get in touch
            </span>
            <ArrowRight className="size-4 animate-[cta-arrow_1.2s_ease-in-out_infinite] stroke-[1.8] text-orange-500" />
          </Button>
        </DrawerTrigger>
        <DrawerContent className="block h-fit overflow-hidden rounded-t-3xl border border-b-0 border-white/10 bg-[#111418] p-0 text-white before:hidden data-[vaul-drawer-direction=bottom]:mt-0 data-[vaul-drawer-direction=bottom]:max-h-[90svh]">
            <DrawerClose asChild>
              <button
                type="button"
                aria-label="Close contact drawer"
                onClick={() => setCopied(false)}
                className="hero-cursor-target absolute right-4 top-4 z-10 flex size-11 touch-manipulation items-center justify-center rounded-full border border-white/10 bg-white/[0.025] text-white/60 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/25 active:scale-95"
              >
                <X className="size-6 stroke-[1.5]" />
              </button>
            </DrawerClose>

            <div className="mx-auto grid max-h-[calc(90svh-1.25rem)] w-full max-w-6xl items-start gap-7 overflow-y-auto overscroll-contain px-5 pb-[calc(1.5rem+env(safe-area-inset-bottom))] pt-12 sm:gap-8 sm:px-8 sm:py-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12 lg:px-12">
              <DrawerHeader className="items-start gap-3 p-0 text-left group-data-[vaul-drawer-direction=bottom]/drawer-content:text-left lg:gap-5">
                <p className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.18em] text-[#f97316]">
                  <span aria-hidden="true" className="size-1.5 rounded-full bg-[#f97316]" />Available for work
                </p>
                <div className="space-y-3 sm:space-y-4">
                  <DrawerTitle className="text-[clamp(1.75rem,4vw,3rem)] font-semibold leading-tight tracking-tight text-[#f0eee8]">
                    Get in touch
                  </DrawerTitle>
                  <DrawerDescription className="max-w-sm text-base leading-8 text-[#929aa5] sm:text-lg">
                    Open to full-stack roles, freelance builds, and product engineering work.
                  </DrawerDescription>
                  <div className="flex items-center gap-3 pt-3">
                    {socialItems.map(({ href, label, icon: Icon }) => (
                      <a
                        key={href}
                        href={href}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${label} (opens in a new tab)`}
                        className="hero-cursor-target group relative flex size-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.025] text-[#f97316] transition-colors hover:border-[#f97316]/40 hover:bg-[#f97316]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f97316]"
                      >
                        <Icon aria-hidden="true" className="size-5" />
                        <span className="pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap border border-white/10 bg-neutral-950 px-2.5 py-1.5 text-xs font-semibold text-white opacity-0 shadow-xl shadow-black/30 transition duration-150 group-hover:-translate-y-0.5 group-hover:opacity-100 group-focus-visible:-translate-y-0.5 group-focus-visible:opacity-100">
                          {label}
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              </DrawerHeader>

              <DrawerContactEffects>
                <div className="group relative grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 rounded-xl border border-white/10 bg-white/[0.025] p-4">
                  <a
                    href={`mailto:${email}`}
                    aria-label={`Email ${email}`}
                    className="hero-cursor-target flex min-w-0 items-center gap-3 rounded-sm text-left transition hover:text-white/80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f97316] sm:gap-4 after:absolute after:inset-0 after:rounded-xl"
                  >
                    <span data-contact-icon="email" aria-hidden="true" style={{ color: "#f97316" }} className={contactIconClass}>
                      <Mail className="size-4" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs uppercase tracking-[0.16em] text-[#929aa5]">Email</span>
                      <span className="mt-1 block break-all text-sm leading-6 text-[#f0eee8]">{email}</span>
                    </span>
                  </a>
                  <button
                    type="button"
                    aria-label={copied ? "Email copied" : "Copy email"}
                    onClick={() => {
                      navigator.clipboard?.writeText(email);
                      setCopied(true);
                      window.setTimeout(() => setCopied(false), 1500);
                    }}
                    className="hero-cursor-target relative z-10 flex size-11 shrink-0 items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] text-xs text-[#f0eee8] transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f97316] sm:w-auto sm:px-3"
                  >
                    {copied ? (
                      <span className="text-xs font-medium text-green-400" role="status">Copied</span>
                    ) : (
                      <>
                        <Copy className="size-4" />
                        <span className="hidden sm:inline">Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <ContactDock />
              </DrawerContactEffects>
            </div>
          </DrawerContent>
      </Drawer>
    </nav>
  );
}
