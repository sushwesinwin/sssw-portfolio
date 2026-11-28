"use client";

import { Suspense, useMemo, useRef, type RefObject } from "react";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { Color, ExtrudeGeometry, Group, MathUtils } from "three";
import { SVGLoader, type SVGResult } from "three/examples/jsm/loaders/SVGLoader.js";
import SceneContext from "./SceneContext";
import { useSceneDpr } from "../SceneSupport";

const icons = ["email", "phone", "whatsapp", "telegram", "address"] as const;
const colors = { email: new Color("#f97316"), phone: new Color("#f0eee8"), whatsapp: new Color("#76c99c"), telegram: new Color("#80bce1"), address: new Color("#f97316") };
type Props = { host: RefObject<HTMLDivElement | null>; active: boolean; onReady: () => void; onUnavailable: () => void };

function ContactIcon({ name, data, host, index }: { name: (typeof icons)[number]; data: SVGResult; host: Props["host"]; index: number }) {
  const anchor = useRef<HTMLElement | null>(null);
  const group = useRef<Group>(null);
  const model = useRef<Group>(null);
  const paths = useMemo(() => data.paths.flatMap(path => SVGLoader.createShapes(path)), [data]);
  const geometry = useMemo(() => new ExtrudeGeometry(paths, { depth: 3, bevelEnabled: true, bevelSize: 0.18, bevelThickness: 0.18, bevelSegments: 2, steps: 1, curveSegments: 8 }).center(), [paths]);
  useFrame(({ clock }, delta) => {
    if (!host.current || !group.current || !model.current) return;
    anchor.current ??= host.current.querySelector(`[data-contact-icon="${name}"]`);
    if (!anchor.current) return;
    const bounds = host.current.getBoundingClientRect();
    const target = anchor.current.getBoundingClientRect();
    const highlighted = anchor.current.closest("a")?.matches(":hover, :focus-visible");
    const step = Math.min(delta, 0.05);
    group.current.position.set(target.left - bounds.left + target.width / 2 - bounds.width / 2, bounds.height / 2 - (target.top - bounds.top + target.height / 2), 0);
    model.current.position.y = MathUtils.damp(model.current.position.y, Math.sin(clock.elapsedTime * 1.1 + index) * 1.4 + (highlighted ? 3 : 0), 7, step);
    model.current.rotation.y = MathUtils.damp(model.current.rotation.y, highlighted ? -0.3 : 0.2 + Math.sin(clock.elapsedTime * 0.7 + index) * 0.12, 7, step);
    model.current.scale.setScalar(MathUtils.damp(model.current.scale.x, highlighted ? 1.08 : 1, 7, step));
  });
  return <group ref={group}>
    <group ref={model} rotation={[-0.2, 0.2, 0]}>
      <mesh geometry={geometry} scale={[28 / 24, -28 / 24, 28 / 24]}>
        <meshPhysicalMaterial color={colors[name]} metalness={0.25} roughness={0.4} clearcoat={0.35} />
      </mesh>
    </group>
  </group>;
}

function ContactIcons({ host, onReady }: Pick<Props, "host" | "onReady">) {
  const data = useLoader(SVGLoader, icons.map(name => `/social-icons/${name}.svg`));
  const ready = useRef(false);
  useFrame(() => { if (!ready.current) { ready.current = true; onReady(); } });
  return <>{icons.map((name, index) => <ContactIcon key={name} name={name} index={index} data={data[index]} host={host} />)}</>;
}

export default function DrawerContactScene(props: Props) {
  return <Canvas aria-hidden="true" orthographic camera={{ position: [0, 0, 100], zoom: 1, near: 0.1, far: 500 }} dpr={useSceneDpr()} frameloop={props.active ? "always" : "never"} gl={{ alpha: true, antialias: true, powerPreference: "low-power" }} fallback={null}>
    <SceneContext onReady={props.onReady} onUnavailable={props.onUnavailable} />
    <ambientLight intensity={0.9} /><directionalLight position={[-30, 40, 80]} intensity={3} /><directionalLight position={[40, -10, 30]} intensity={1.2} color="#ffba7a" />
    <Suspense fallback={null}><ContactIcons host={props.host} onReady={props.onReady} /></Suspense>
  </Canvas>;
}
