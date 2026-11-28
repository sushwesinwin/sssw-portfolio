"use client";

import { Suspense, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { RoundedBox, useTexture } from "@react-three/drei";
import { Group, MathUtils, SRGBColorSpace } from "three";
import SceneContext from "./SceneContext";
import { useSceneDpr } from "../SceneSupport";

type Props = { image: string; active: boolean; onReady: () => void; onUnavailable: () => void };

function Laptop({ image, onReady }: Pick<Props, "image" | "onReady">) {
  const screen = useTexture(image);
  const group = useRef<Group>(null);
  const ready = useRef(false);
  const { viewport } = useThree();
  useFrame((state, delta) => {
    if (!ready.current) { ready.current = true; onReady(); }
    if (!group.current) return;
    const step = Math.min(delta, 0.05);
    group.current.rotation.y = MathUtils.damp(group.current.rotation.y, -0.12 + state.pointer.x * 0.2, 4, step);
    group.current.rotation.x = MathUtils.damp(group.current.rotation.x, 0.08 - state.pointer.y * 0.08, 4, step);
  });
  return <group ref={group} position={[0, 0.1, 0]} scale={Math.min(1, viewport.width / 4.5)}>
    <RoundedBox args={[3.6, 2.12, 0.12]} radius={0.05} smoothness={3}><meshStandardMaterial color="#2a2e34" metalness={0.7} roughness={0.35} /></RoundedBox>
    <mesh position={[0, 0, 0.068]}><planeGeometry args={[3.38, 1.90125]} /><meshBasicMaterial map={screen} map-colorSpace={SRGBColorSpace} toneMapped={false} /></mesh>
    <group position={[0, -1.12, 0.35]} rotation={[-Math.PI / 2, 0, 0]}>
      <RoundedBox args={[3.8, 1.2, 0.08]} radius={0.035} smoothness={3}><meshStandardMaterial color="#8a8e94" metalness={0.8} roughness={0.3} /></RoundedBox>
      <mesh position={[0, 0.12, 0.046]}><planeGeometry args={[3.1, 0.65]} /><meshStandardMaterial color="#1d2024" roughness={0.7} /></mesh>
    </group>
  </group>;
}

export default function DeviceScene(props: Props) {
  return <Canvas style={{ touchAction: "pan-y" }} camera={{ position: [0, 0.7, 5.7], fov: 38 }} dpr={useSceneDpr()} frameloop={props.active ? "always" : "never"} gl={{ alpha: true, antialias: true, powerPreference: "low-power" }} fallback={null}>
    <SceneContext onReady={props.onReady} onUnavailable={props.onUnavailable} />
    <ambientLight intensity={1.6} /><directionalLight position={[-3, 4, 5]} intensity={3} /><directionalLight position={[3, -2, 2]} color="#f97316" intensity={1} />
    <Suspense fallback={null}><Laptop image={props.image} onReady={props.onReady} /></Suspense>
  </Canvas>;
}
