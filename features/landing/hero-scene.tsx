"use client";

import { ContactShadows, Environment, Float, Lightformer, RoundedBox } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import type { MotionValue } from "framer-motion";
import { useMemo, useRef } from "react";
import { ExtrudeGeometry, MathUtils, type Group } from "three";
import { girihStarShape } from "@/lib/three/girih";

/* Palette from DESIGN.md */
const ZAFERAN = "#e9a23b";
const FIROUZEH = "#139c8f";
const LAJVARD = "#233a8c";
const GOLD = "#e3b65c";

function useGirihGeometry(depth = 0.16) {
  return useMemo(
    () =>
      new ExtrudeGeometry(girihStarShape(1, 0.66), {
        depth,
        bevelEnabled: true,
        bevelThickness: 0.05,
        bevelSize: 0.05,
        bevelSegments: 4,
        curveSegments: 1,
      }).center(),
    [depth],
  );
}

/** Saffron paper shopping bag with lapis cord handles and a turquoise girih seal. */
function ShoppingBag() {
  const seal = useGirihGeometry(0.06);
  return (
    <group>
      <RoundedBox args={[1.5, 1.75, 0.62]} radius={0.045} smoothness={4} castShadow>
        <meshPhysicalMaterial color={ZAFERAN} roughness={0.48} sheen={0.7} sheenColor="#fff1d6" clearcoat={0.18} clearcoatRoughness={0.4} />
      </RoundedBox>
      {/* folded rim */}
      <RoundedBox args={[1.52, 0.16, 0.64]} radius={0.03} smoothness={3} position={[0, 0.8, 0]}>
        <meshPhysicalMaterial color="#c47f22" roughness={0.6} />
      </RoundedBox>
      {[0.2, -0.2].map((z) => (
        <mesh key={z} position={[0, 0.88, z]} castShadow>
          <torusGeometry args={[0.34, 0.032, 16, 48, Math.PI]} />
          <meshStandardMaterial color={LAJVARD} roughness={0.45} />
        </mesh>
      ))}
      <mesh geometry={seal} position={[0, 0.02, 0.33]} scale={0.34}>
        <meshPhysicalMaterial color={FIROUZEH} roughness={0.12} clearcoat={1} clearcoatRoughness={0.05} />
      </mesh>
    </group>
  );
}

function GirihTile({ color, position, rotation, scale = 0.5, speed = 1.2 }: { color: string; position: [number, number, number]; rotation: [number, number, number]; scale?: number; speed?: number }) {
  const geometry = useGirihGeometry();
  return (
    <Float speed={speed} rotationIntensity={0.9} floatIntensity={1.1}>
      <mesh geometry={geometry} position={position} rotation={rotation} scale={scale} castShadow>
        <meshPhysicalMaterial color={color} roughness={0.14} clearcoat={1} clearcoatRoughness={0.06} reflectivity={0.6} />
      </mesh>
    </Float>
  );
}

function Coin({ position, rotation, speed }: { position: [number, number, number]; rotation: [number, number, number]; speed: number }) {
  return (
    <Float speed={speed} rotationIntensity={1.4} floatIntensity={0.8}>
      <mesh position={position} rotation={rotation} castShadow>
        <cylinderGeometry args={[0.3, 0.3, 0.06, 48]} />
        <meshStandardMaterial color={GOLD} metalness={1} roughness={0.24} />
      </mesh>
    </Float>
  );
}

function Rig({ progress, reduceMotion }: { progress: MotionValue<number>; reduceMotion: boolean }) {
  const group = useRef<Group>(null);
  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    const p = progress.get();
    // pointer parallax (subtle) + scroll-linked turn and lift
    const px = reduceMotion ? 0 : state.pointer.x;
    const py = reduceMotion ? 0 : state.pointer.y;
    g.rotation.y = MathUtils.damp(g.rotation.y, -0.35 + px * 0.25 + p * 0.9, 4, delta);
    g.rotation.x = MathUtils.damp(g.rotation.x, 0.08 - py * 0.12, 4, delta);
    g.position.y = MathUtils.damp(g.position.y, p * 1.1, 4, delta);
  });

  const speed = reduceMotion ? 0 : 1;
  return (
    <group ref={group}>
      <Float speed={1.1 * speed} rotationIntensity={0.25} floatIntensity={0.5}>
        <ShoppingBag />
      </Float>
      <GirihTile color={FIROUZEH} position={[-1.65, 0.95, 0.1]} rotation={[0.4, 0.5, 0.2]} scale={0.55} speed={1.3 * speed} />
      <GirihTile color={LAJVARD} position={[1.7, -0.55, 0.5]} rotation={[-0.3, -0.6, 0.4]} scale={0.46} speed={1.0 * speed} />
      <GirihTile color="#f2f4f7" position={[1.45, 1.35, -0.8]} rotation={[0.8, 0.1, -0.3]} scale={0.32} speed={1.6 * speed} />
      <GirihTile color={FIROUZEH} position={[-1.2, -1.2, 0.9]} rotation={[-0.6, 0.3, 0.1]} scale={0.28} speed={1.4 * speed} />
      <Coin position={[-1.9, -0.35, -0.4]} rotation={[1.2, 0.2, 0.3]} speed={1.8 * speed} />
      <Coin position={[0.95, 1.55, 0.6]} rotation={[0.9, -0.4, 0.2]} speed={1.5 * speed} />
      <Coin position={[1.85, 0.2, -0.9]} rotation={[1.4, 0.6, -0.2]} speed={2 * speed} />
    </group>
  );
}

interface HeroSceneProps {
  progress: MotionValue<number>;
  reduceMotion: boolean;
  active: boolean;
}

/** Default export → code-split via next/dynamic({ ssr: false }). Procedural geometry only; no HDRI or GLTF downloads. */
export default function HeroScene({ progress, reduceMotion, active }: HeroSceneProps) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      frameloop={active ? "always" : "never"}
      camera={{ position: [0, 0.25, 7.8], fov: 32 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      aria-hidden
    >
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 6, 5]} intensity={1.3} color="#fff6e6" />
      <Rig progress={progress} reduceMotion={reduceMotion} />
      <ContactShadows position={[0, -1.75, 0]} opacity={0.55} scale={9} blur={2.6} far={3.2} resolution={512} color="#050a1c" />
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={2.6} position={[0, 5, 3]} scale={[10, 3, 1]} />
        <Lightformer form="rect" color="#ffd9a0" intensity={1.6} position={[-5, 1, 2]} scale={[3, 5, 1]} rotation-y={Math.PI / 2} />
        <Lightformer form="rect" color="#7fd6cc" intensity={1.2} position={[5, -1, 1]} scale={[3, 4, 1]} rotation-y={-Math.PI / 2} />
        <Lightformer form="ring" color="#9eabdb" intensity={0.8} position={[0, 0, -6]} scale={5} />
      </Environment>
    </Canvas>
  );
}
