"use client";

import { Suspense, useRef, type RefObject } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { Group, MathUtils, SRGBColorSpace } from "three";
import SceneContext from "./SceneContext";
import { useSceneDpr } from "../SceneSupport";

type SceneProps = {
  active: boolean;
  pointer: RefObject<{ x: number; y: number }>;
  onReady: () => void;
  onUnavailable: () => void;
};

function Sculpture({ pointer, onReady }: Pick<SceneProps, "pointer" | "onReady">) {
  const form = useRef<Group>(null);
  const ready = useRef(false);
  useFrame((state, delta) => {
    if (!form.current) return;
    if (!ready.current) { ready.current = true; onReady(); }
    const time = state.clock.elapsedTime;
    const step = Math.min(delta, 0.05);
    form.current.rotation.x = MathUtils.damp(form.current.rotation.x, -0.25 + pointer.current.y * 0.16, 3, step);
    form.current.rotation.y = MathUtils.damp(form.current.rotation.y, 0.6 + pointer.current.x * 0.25 + Math.sin(time * 0.17) * 0.12, 3, step);
    form.current.position.y = Math.sin(time * 0.7) * 0.07;
  });
  return (
    <group ref={form} rotation={[-0.25, 0.6, 0.15]}>
      <mesh>
        <torusKnotGeometry args={[1.05, 0.32, 192, 24, 2, 3]} />
        <meshPhysicalMaterial color="#bcc5ce" metalness={0.96} roughness={0.23} clearcoat={0.5} clearcoatRoughness={0.2} envMapIntensity={1.2} />
      </mesh>
      <mesh rotation={[1.1, -0.4, 0.2]}>
        <torusGeometry args={[1.87, 0.012, 8, 120]} />
        <meshStandardMaterial color="#f97316" metalness={0.7} roughness={0.35} />
      </mesh>
    </group>
  );
}

export default function SculptureScene({ active, pointer, onReady, onUnavailable }: SceneProps) {
  return (
    <Canvas camera={{ position: [0, 0, 5.8], fov: 43 }} dpr={useSceneDpr()} frameloop={active ? "always" : "never"} gl={{ alpha: true, antialias: true, powerPreference: "low-power" }} onCreated={({ gl }) => { gl.outputColorSpace = SRGBColorSpace; }} fallback={null}>
      <SceneContext onUnavailable={onUnavailable} onReady={onReady} />
      <ambientLight intensity={0.5} />
      <directionalLight position={[3, 5, 4]} intensity={2} color="#f3eee4" />
      <Suspense fallback={null}>
        <Environment resolution={128} frames={1}>
          <Lightformer position={[-3, 1, 3]} scale={[2, 6, 1]} intensity={4} color="#f3f6ff" />
          <Lightformer position={[3, 2, 1]} rotation={[0, -Math.PI / 3, 0]} scale={[2, 4, 1]} intensity={3} color="#bdcadd" />
          <Lightformer position={[0, -3, 2]} rotation={[Math.PI / 3, 0, 0]} scale={[5, 1, 1]} intensity={2} color="#f97316" />
        </Environment>
        <Sculpture pointer={pointer} onReady={onReady} />
      </Suspense>
    </Canvas>
  );
}
