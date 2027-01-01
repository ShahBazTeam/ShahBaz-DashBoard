"use client";

import { ContactShadows, Environment, Lightformer, RoundedBox } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useReducedMotion } from "framer-motion";
import { useRef } from "react";
import type { Group, Mesh } from "three";
import { MathUtils } from "three";
import type { CitySales } from "@/types";

interface Props {
  data: CitySales[];
  hovered: number | null;
  onHover: (index: number | null) => void;
  dark: boolean;
}

function Bar({ index, count, height, highlighted, leader, dark, onHover }: { index: number; count: number; height: number; highlighted: boolean; leader: boolean; dark: boolean; onHover: (i: number | null) => void }) {
  const ref = useRef<Mesh>(null);
  const angle = (index / count) * Math.PI * 2;
  const radius = 1.25;
  const base = leader ? "#e9a23b" : dark ? "#6b7fc4" : "#233a8c";

  useFrame((_, delta) => {
    if (!ref.current) return;
    const targetY = highlighted ? 1.08 : 1;
    ref.current.scale.y = MathUtils.damp(ref.current.scale.y, targetY, 8, delta);
  });

  return (
    <group position={[Math.cos(angle) * radius, 0, Math.sin(angle) * radius]}>
      <RoundedBox
        ref={ref}
        args={[0.36, height, 0.36]}
        radius={0.06}
        smoothness={3}
        position={[0, height / 2, 0]}
        onPointerOver={(e) => {
          e.stopPropagation();
          onHover(index);
        }}
        onPointerOut={() => onHover(null)}
      >
        <meshPhysicalMaterial color={base} roughness={0.35} clearcoat={0.6} clearcoatRoughness={0.25} emissive={highlighted ? base : "#000000"} emissiveIntensity={highlighted ? 0.25 : 0} />
      </RoundedBox>
    </group>
  );
}

function Bars({ data, hovered, onHover, dark }: Props) {
  const group = useRef<Group>(null);
  const reduce = useReducedMotion();
  const max = Math.max(...data.map((d) => d.revenue), 1);

  useFrame((_, delta) => {
    if (group.current && !reduce && hovered === null) group.current.rotation.y += delta * 0.18;
  });

  return (
    <group ref={group} position={[0, -0.75, 0]}>
      {/* turquoise tile plinth, octagonal like a girih medallion */}
      <mesh position={[0, -0.06, 0]} receiveShadow>
        <cylinderGeometry args={[1.85, 1.9, 0.12, 8]} />
        <meshPhysicalMaterial color={dark ? "#0f595c" : "#139c8f"} roughness={0.2} clearcoat={1} clearcoatRoughness={0.1} />
      </mesh>
      {data.map((d, i) => (
        <Bar key={d.city} index={i} count={data.length} height={0.3 + (d.revenue / max) * 1.25} highlighted={hovered === i} leader={i === 0} dark={dark} onHover={onHover} />
      ))}
    </group>
  );
}

/** Default export so it can be code-split with next/dynamic({ ssr: false }). */
export default function CityBarsScene(props: Props) {
  return (
    <Canvas dpr={[1, 1.75]} camera={{ position: [0, 2.6, 5.4], fov: 34 }} gl={{ antialias: true, powerPreference: "low-power" }} aria-hidden>
      <ambientLight intensity={0.4} />
      <directionalLight position={[3, 5, 2]} intensity={1.4} />
      <Bars {...props} />
      <ContactShadows position={[0, -0.87, 0]} opacity={props.dark ? 0.6 : 0.35} scale={6} blur={2.4} far={2} resolution={256} />
      <Environment resolution={128} frames={1}>
        <Lightformer form="rect" intensity={2} position={[0, 4, 2]} scale={[6, 2, 1]} />
        <Lightformer form="ring" color="#e9a23b" intensity={1.2} position={[-4, 1, -2]} scale={2} />
      </Environment>
    </Canvas>
  );
}
