"use client";
import { useEffect } from "react";
import { useThree } from "@react-three/fiber";

export default function SceneContext({ onUnavailable, onReady }: { onUnavailable: () => void; onReady: () => void }) {
  const { gl } = useThree();
  useEffect(() => {
    const canvas = gl.domElement;
    const lost = (event: Event) => { event.preventDefault(); onUnavailable(); };
    canvas.addEventListener("webglcontextlost", lost);
    canvas.addEventListener("webglcontextrestored", onReady);
    return () => { canvas.removeEventListener("webglcontextlost", lost); canvas.removeEventListener("webglcontextrestored", onReady); };
  }, [gl, onUnavailable, onReady]);
  return null;
}
