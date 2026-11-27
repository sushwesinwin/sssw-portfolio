"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => setVisible(window.scrollY > window.innerHeight * 0.75);
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return <a href="#home" aria-label="Back to top" title="Back to top" hidden={!visible} tabIndex={visible ? 0 : -1} className={`back-to-top group fixed bottom-[calc(1.5rem+env(safe-area-inset-bottom))] right-5 z-40 size-12 items-center justify-center rounded-full border border-white/20 bg-[#f0eee8] text-[#0a0c0f] shadow-[0_4px_24px_#0006] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f97316] sm:right-8 ${visible ? "flex" : "hidden"}`}>
    <ArrowUp aria-hidden="true" className="size-6 transition-transform group-hover:-translate-y-1 group-focus-visible:-translate-y-1 motion-reduce:transform-none motion-reduce:transition-none" />
  </a>;
}
