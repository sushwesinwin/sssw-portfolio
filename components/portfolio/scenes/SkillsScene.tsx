"use client";

import { Suspense, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import { Group, MathUtils } from "three";
import { SVGLoader, type SVGResult } from "three/examples/jsm/loaders/SVGLoader.js";
import { skillGroups, skillIconPositions, technologyIconPath } from "@/lib/portfolio-skills";
import SceneContext from "./SceneContext";
import { useSceneDpr } from "../SceneSupport";

type Props = { active: boolean; selected: number; onReady: () => void; onUnavailable: () => void };
const allTools = skillGroups.flatMap(group => group.tools);
const extrusion = { depth: 1.2, bevelEnabled: true, bevelSize: 0.15, bevelThickness: 0.15, bevelSegments: 2, steps: 1, curveSegments: 8 };

function TechnologyIcon({ name, data, position, index }: { name: string; data: SVGResult; position: [number, number, number]; index: number }) {
  const paths = useMemo(() => data.paths.map(path => ({ color: path.color, shapes: SVGLoader.createShapes(path) })), [data]);
  const model = useRef<Group>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state, delta) => {
    if (!model.current) return;
    const step = Math.min(delta, 0.05);
    const time = state.clock.elapsedTime;
    model.current.rotation.x = MathUtils.damp(model.current.rotation.x, -0.12 + state.pointer.y * 0.1, 5, step);
    model.current.rotation.y = MathUtils.damp(model.current.rotation.y, hovered ? 0 : Math.sin(time * 0.35 + index) * 0.18 + state.pointer.x * 0.15, 5, step);
    model.current.position.y = MathUtils.damp(model.current.position.y, Math.sin(time * 0.8 + index) * 0.06 + (hovered ? 0.08 : 0), 5, step);
    model.current.scale.setScalar(MathUtils.damp(model.current.scale.x, hovered ? 0.9 : 0.8, 6, step));
  });

  return <group position={position}>
    <group ref={model} scale={0.8} onPointerOver={event => { event.stopPropagation(); setHovered(true); }} onPointerOut={() => setHovered(false)}>
      {paths.map((path, pathIndex) => <mesh key={pathIndex} position={[-0.5, 0.5, 0]} scale={[1 / 24, -1 / 24, 1 / 24]}>
        <extrudeGeometry args={[path.shapes, extrusion]} />
        <meshPhysicalMaterial color={path.color} metalness={0.3} roughness={0.35} clearcoat={0.3} />
      </mesh>)}
    </group>
    <Html center position={[0, -0.72, 0]} zIndexRange={[2, 1]} style={{ pointerEvents: "none" }}>
      <span className={`skills-category-enter whitespace-nowrap rounded-full px-3 py-1.5 font-mono text-xs uppercase tracking-[0.12em] transition-colors ${hovered ? "text-[#f97316]" : "text-[#afb6c0]"}`}>{name}</span>
    </Html>
  </group>;
}

function TechnologyNodes({ selected, onReady }: Pick<Props, "selected" | "onReady">) {
  // Load every category together so switching never suspends the scene.
  const iconData = useLoader(SVGLoader, allTools.map(technologyIconPath));
  const ready = useRef(false);
  const entrance = useRef<Group>(null);
  const { viewport } = useThree();
  const tools = skillGroups[selected].tools;
  const positions = skillIconPositions(tools.length);
  useFrame((_, delta) => {
    if (entrance.current) {
      entrance.current.position.y = MathUtils.damp(entrance.current.position.y, 0, 12, Math.min(delta, 0.05));
      entrance.current.scale.setScalar(MathUtils.damp(entrance.current.scale.x, 1, 12, Math.min(delta, 0.05)));
    }
    if (!ready.current) { ready.current = true; onReady(); }
  });
  return <group scale={Math.min(1, viewport.width / 4.4)}>
    <group ref={entrance} position={[0, -0.12, 0]} scale={0.94}>
      {tools.map((name, index) => <TechnologyIcon key={name} name={name} data={iconData[allTools.indexOf(name)]} position={positions[index]} index={index} />)}
    </group>
  </group>;
}

export default function SkillsScene(props: Props) {
  return <Canvas style={{ touchAction: "pan-y" }} aria-hidden="true" camera={{ position: [0, 0, 5.3], fov: 42 }} dpr={useSceneDpr()} frameloop={props.active ? "always" : "never"} gl={{ alpha: true, antialias: true, powerPreference: "low-power" }} fallback={null}>
    <SceneContext onReady={props.onReady} onUnavailable={props.onUnavailable} />
    <ambientLight intensity={1.8} /><directionalLight position={[-3, 4, 5]} intensity={3} /><directionalLight position={[3, -1, 2]} intensity={1.5} color="#f97316" />
    <Suspense fallback={null}><TechnologyNodes key={props.selected} selected={props.selected} onReady={props.onReady} /></Suspense>
  </Canvas>;
}
