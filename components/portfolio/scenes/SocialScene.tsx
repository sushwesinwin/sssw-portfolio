"use client";

import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import { Group, MathUtils } from "three";
import { SVGLoader, type SVGResult } from "three/examples/jsm/loaders/SVGLoader.js";
import { socialLinks } from "@/lib/social-links";
import SceneContext from "./SceneContext";
import { useSceneDpr } from "../SceneSupport";

type Props = { active: boolean; highlighted: number | null; onReady: () => void; onUnavailable: () => void };

function SocialIcon({ data, index, highlighted }: { data: SVGResult; index: number; highlighted: boolean }) {
  const group = useRef<Group>(null);
  const paths = useMemo(() => data.paths.map(path => ({ color: path.color, shapes: SVGLoader.createShapes(path) })), [data]);
  const { viewport } = useThree();
  useFrame(({ clock }, delta) => {
    if (!group.current) return;
    const step = Math.min(delta, 0.05);
    group.current.position.y = MathUtils.damp(group.current.position.y, Math.sin(clock.elapsedTime * 1.1 + index) * 0.04 + (highlighted ? 0.04 : 0), 7, step);
    group.current.rotation.y = MathUtils.damp(group.current.rotation.y, highlighted ? 0.25 : Math.sin(clock.elapsedTime * 0.7 + index) * 0.12, 7, step);
    group.current.scale.setScalar(MathUtils.damp(group.current.scale.x, highlighted ? 1.08 : 1, 7, step));
  });
  return <group position={[(index + 0.5) * viewport.width / socialLinks.length - viewport.width / 2, 0, 0]}>
    <group ref={group} rotation={[-0.12, 0, 0]}>
      {paths.map((path, index) => <mesh key={index} position={[-0.26, 0.26, 0]} scale={[0.52 / 24, -0.52 / 24, 0.52 / 24]}>
        <extrudeGeometry args={[path.shapes, { depth: 2, bevelEnabled: true, bevelSize: 0.12, bevelThickness: 0.12, bevelSegments: 2, steps: 1, curveSegments: 8 }]} />
        <meshPhysicalMaterial color={path.color} metalness={0.25} roughness={0.4} clearcoat={0.35} />
      </mesh>)}
    </group>
  </group>;
}

function SocialIcons({ highlighted, onReady }: Pick<Props, "highlighted" | "onReady">) {
  const data = useLoader(SVGLoader, socialLinks.map(link => link.asset));
  const ready = useRef(false);
  useFrame(() => { if (!ready.current) { ready.current = true; onReady(); } });
  return <>{data.map((icon, index) => <SocialIcon key={socialLinks[index].name} data={icon} index={index} highlighted={highlighted === index} />)}</>;
}

export default function SocialScene(props: Props) {
  return <Canvas aria-hidden="true" orthographic camera={{ position: [0, 0, 5], zoom: 62 }} dpr={useSceneDpr()} frameloop={props.active ? "always" : "never"} gl={{ alpha: true, antialias: true, powerPreference: "low-power" }} fallback={null}>
    <SceneContext onReady={props.onReady} onUnavailable={props.onUnavailable} />
    <ambientLight intensity={1.8} /><directionalLight position={[-3, 4, 5]} intensity={3} /><directionalLight position={[3, -1, 2]} intensity={1.5} color="#f97316" />
    <Suspense fallback={null}><SocialIcons highlighted={props.highlighted} onReady={props.onReady} /></Suspense>
  </Canvas>;
}
