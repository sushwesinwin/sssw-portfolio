"use client";

import { Component, useEffect, useRef, useState, type ReactNode } from "react";

export class SceneBoundary extends Component<{ children: ReactNode; onUnavailable: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onUnavailable(); }
  render() { return this.state.failed ? null : this.props.children; }
}

export function useSceneVisibility() {
  const host = useRef<HTMLDivElement>(null);
  const [eligible, setEligible] = useState(false);
  const [active, setActive] = useState(false);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: no-preference)");
    let inView = false;
    const update = () => {
      setEligible(media.matches);
      setActive(inView && !document.hidden);
      if (inView && media.matches) setLoaded(true);
    };
    const observer = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; update(); });
    observer.observe(host.current!);
    update();
    media.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    return () => { observer.disconnect(); media.removeEventListener("change", update); document.removeEventListener("visibilitychange", update); };
  }, []);
  return { host, eligible, active, loaded };
}

export function useSceneDpr() {
  const [dpr, setDpr] = useState(1);
  useEffect(() => {
    const mobile = window.matchMedia("(max-width: 767px), (pointer: coarse)");
    const update = () => setDpr(mobile.matches ? 1 : 1.5);
    update();
    mobile.addEventListener("change", update);
    return () => mobile.removeEventListener("change", update);
  }, []);
  return dpr;
}
