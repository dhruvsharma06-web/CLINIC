"use client";

/**
 * 3D physio mannequin (three.js via @react-three/fiber). Loaded client-side only via
 * Mannequin3D.tsx, after first paint, so it never blocks LCP.
 *
 * - Glossy capsule limbs, glass torso with a visible spine, dark-teal joint spheres.
 * - Joints are clickable (mouse/touch enhancement). Keyboard users use the area tabs
 *   rendered by the parent, which drive the same `area` prop.
 * - Selected joints glow + pulse with an additive halo; the camera glides to the area.
 * - `reduced`: no idle sway, no particles drift, camera snaps instead of gliding.
 */
import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { ContactShadows, Environment, Grid, Lightformer, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import type { Treatment } from "@/content/clinic";

export type Area = Treatment["area"];

type Props = {
  area: Area | null;
  onSelect?: (a: Area) => void;
  reduced: boolean;
  /** "hero": slow showcase turn; "explore": steady, camera follows the selected area. */
  mode: "hero" | "explore";
  active: boolean;
};

const TEAL = new THREE.Color("#1b5961");
const GLOW = new THREE.Color("#5fd3c9");

/* ---------- geometry helpers ---------- */

function Limb({ from, to, r = 0.045 }: { from: [number, number, number]; to: [number, number, number]; r?: number }) {
  const { pos, quat, len } = useMemo(() => {
    const a = new THREE.Vector3(...from);
    const b = new THREE.Vector3(...to);
    const dir = new THREE.Vector3().subVectors(b, a);
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
    return { pos: a.clone().add(b).multiplyScalar(0.5), quat: q, len: dir.length() };
  }, [from, to]);
  return (
    <mesh position={pos} quaternion={quat} castShadow>
      <capsuleGeometry args={[r, Math.max(len - r * 2, 0.001), 8, 20]} />
      <meshPhysicalMaterial color="#f4f6f7" roughness={0.28} clearcoat={1} clearcoatRoughness={0.15} />
    </mesh>
  );
}

type JointDef = { id: string; area: Area; pos: [number, number, number]; r?: number };

const JOINTS: JointDef[] = [
  { id: "neck", area: "neck", pos: [0, 1.53, 0], r: 0.05 },
  { id: "sh-l", area: "shoulder", pos: [-0.24, 1.44, 0], r: 0.062 },
  { id: "sh-r", area: "shoulder", pos: [0.24, 1.44, 0], r: 0.062 },
  { id: "el-l", area: "other", pos: [-0.29, 1.15, 0.02], r: 0.048 },
  { id: "el-r", area: "other", pos: [0.29, 1.15, 0.02], r: 0.048 },
  { id: "wr-l", area: "other", pos: [-0.31, 0.88, 0.05], r: 0.04 },
  { id: "wr-r", area: "other", pos: [0.31, 0.88, 0.05], r: 0.04 },
  { id: "sp-1", area: "back", pos: [0, 1.3, -0.02], r: 0.034 },
  { id: "sp-2", area: "back", pos: [0, 1.17, -0.02], r: 0.036 },
  { id: "sp-3", area: "back", pos: [0, 1.04, -0.02], r: 0.038 },
  { id: "hip-l", area: "other", pos: [-0.12, 0.9, 0], r: 0.058 },
  { id: "hip-r", area: "other", pos: [0.12, 0.9, 0], r: 0.058 },
  { id: "kn-l", area: "knee", pos: [-0.12, 0.5, 0.01], r: 0.055 },
  { id: "kn-r", area: "knee", pos: [0.12, 0.5, 0.01], r: 0.055 },
  { id: "an-l", area: "sports", pos: [-0.12, 0.09, 0], r: 0.045 },
  { id: "an-r", area: "sports", pos: [0.12, 0.09, 0], r: 0.045 },
];

function Joint({
  def,
  selected,
  hovered,
  onOver,
  onOut,
  onClick,
  reduced,
}: {
  def: JointDef;
  selected: boolean;
  hovered: boolean;
  onOver: () => void;
  onOut: () => void;
  onClick: (e: ThreeEvent<MouseEvent>) => void;
  reduced: boolean;
}) {
  const mesh = useRef<THREE.Mesh>(null);
  const halo = useRef<THREE.Mesh>(null);
  const mat = useRef<THREE.MeshPhysicalMaterial>(null);
  const r = def.r ?? 0.05;

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const target = selected ? 1.25 + (reduced ? 0 : Math.sin(t * 4) * 0.08) : hovered ? 1.15 : 1;
    if (mesh.current) mesh.current.scale.lerp(new THREE.Vector3(target, target, target), 0.2);
    if (mat.current) {
      mat.current.emissiveIntensity = THREE.MathUtils.lerp(mat.current.emissiveIntensity, selected ? 1.6 : hovered ? 0.6 : 0, 0.15);
    }
    if (halo.current) {
      const s = selected ? 1 + ((t * 0.9) % 1) * 2.2 : 0.001;
      halo.current.scale.setScalar(reduced && selected ? 2 : s);
      (halo.current.material as THREE.MeshBasicMaterial).opacity = selected ? (reduced ? 0.25 : 0.45 * (1 - ((t * 0.9) % 1))) : 0;
    }
  });

  return (
    <group position={def.pos}>
      <mesh
        ref={mesh}
        castShadow
        onPointerOver={(e) => {
          e.stopPropagation();
          onOver();
        }}
        onPointerOut={onOut}
        onClick={onClick}
      >
        <sphereGeometry args={[r, 32, 32]} />
        <meshPhysicalMaterial
          ref={mat}
          color={TEAL}
          emissive={GLOW}
          emissiveIntensity={0}
          roughness={0.18}
          metalness={0.1}
          clearcoat={1}
          clearcoatRoughness={0.08}
        />
      </mesh>
      <mesh ref={halo}>
        <sphereGeometry args={[r * 1.05, 24, 24]} />
        <meshBasicMaterial color={GLOW} transparent opacity={0} depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>
    </group>
  );
}

function Figure({ area, onSelect, reduced, mode }: Omit<Props, "active">) {
  const group = useRef<THREE.Group>(null);
  const [hover, setHover] = useState<string | null>(null);
  const { pointer } = useThree();
  // Never leave a pointer cursor behind if the scene unmounts mid-hover.
  useEffect(() => () => void (document.body.style.cursor = ""), []);

  useFrame(({ clock }, dt) => {
    if (!group.current) return;
    const t = clock.getElapsedTime();
    let targetY = 0;
    if (!reduced) {
      targetY = mode === "hero" ? Math.sin(t * 0.35) * 0.55 + pointer.x * 0.25 : pointer.x * 0.35;
      group.current.position.y = Math.sin(t * 1.1) * 0.012;
    }
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, targetY, 3, dt);
  });

  const L = (a: [number, number, number], b: [number, number, number], r?: number) => <Limb from={a} to={b} r={r} />;

  return (
    <group ref={group}>
      {/* head + neck */}
      <mesh position={[0, 1.71, 0]} castShadow>
        <sphereGeometry args={[0.115, 48, 48]} />
        <meshPhysicalMaterial color="#f4f6f7" roughness={0.25} clearcoat={1} clearcoatRoughness={0.12} />
      </mesh>
      {L([0, 1.6, 0], [0, 1.52, 0], 0.035)}
      {/* shoulder bar + hip bar */}
      {L([-0.24, 1.44, 0], [0.24, 1.44, 0], 0.038)}
      {L([-0.12, 0.9, 0], [0.12, 0.9, 0], 0.04)}
      {/* glass torso */}
      <mesh position={[0, 1.17, 0]}>
        <cylinderGeometry args={[0.2, 0.13, 0.5, 40, 1, true]} />
        <meshPhysicalMaterial
          color="#dff3f0"
          roughness={0.08}
          transmission={0.6}
          thickness={0.2}
          transparent
          opacity={0.55}
          side={THREE.DoubleSide}
          clearcoat={1}
        />
      </mesh>
      {/* spine */}
      {L([0, 1.42, -0.02], [0, 0.95, -0.02], 0.012)}
      {/* arms */}
      {L([-0.24, 1.44, 0], [-0.29, 1.15, 0.02], 0.04)}
      {L([-0.29, 1.15, 0.02], [-0.31, 0.88, 0.05], 0.034)}
      {L([0.24, 1.44, 0], [0.29, 1.15, 0.02], 0.04)}
      {L([0.29, 1.15, 0.02], [0.31, 0.88, 0.05], 0.034)}
      {/* legs */}
      {L([-0.12, 0.9, 0], [-0.12, 0.5, 0.01], 0.05)}
      {L([-0.12, 0.5, 0.01], [-0.12, 0.09, 0], 0.044)}
      {L([0.12, 0.9, 0], [0.12, 0.5, 0.01], 0.05)}
      {L([0.12, 0.5, 0.01], [0.12, 0.09, 0], 0.044)}
      {/* feet */}
      {L([-0.12, 0.05, 0], [-0.12, 0.04, 0.12], 0.035)}
      {L([0.12, 0.05, 0], [0.12, 0.04, 0.12], 0.035)}

      {JOINTS.map((j) => (
        <Joint
          key={j.id}
          def={j}
          reduced={reduced}
          selected={area != null && j.area === area}
          hovered={hover === j.id}
          onOver={() => {
            setHover(j.id);
            document.body.style.cursor = onSelect ? "pointer" : "";
          }}
          onOut={() => {
            setHover(null);
            document.body.style.cursor = "";
          }}
          onClick={(e) => {
            e.stopPropagation();
            onSelect?.(j.area);
          }}
        />
      ))}
    </group>
  );
}

/** Camera rig: glides toward the selected area (snaps under reduced motion). */
const VIEWS: Record<Area | "all", { pos: [number, number, number]; look: [number, number, number] }> = {
  all: { pos: [0, 0.96, 3.85], look: [0, 0.92, 0] },
  neck: { pos: [0.55, 1.62, 2.05], look: [0, 1.48, 0] },
  shoulder: { pos: [0.95, 1.52, 2.3], look: [0, 1.36, 0] },
  back: { pos: [-1.25, 1.28, -2.05], look: [0, 1.15, 0] },
  knee: { pos: [0.75, 0.72, 2.15], look: [0, 0.5, 0] },
  sports: { pos: [0.95, 0.48, 2.05], look: [0, 0.22, 0] },
  other: { pos: [1.05, 1.12, 3.4], look: [0, 0.95, 0] },
};

function Rig({ area, reduced, mode }: { area: Area | null; reduced: boolean; mode: Props["mode"] }) {
  const look = useRef(new THREE.Vector3(...VIEWS.all.look));
  useFrame(({ camera }, dt) => {
    const v = mode === "hero" || area == null ? VIEWS.all : VIEWS[area];
    const p = new THREE.Vector3(...v.pos);
    const l = new THREE.Vector3(...v.look);
    if (reduced) {
      camera.position.copy(p);
      look.current.copy(l);
    } else {
      camera.position.x = THREE.MathUtils.damp(camera.position.x, p.x, 2.4, dt);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, p.y, 2.4, dt);
      camera.position.z = THREE.MathUtils.damp(camera.position.z, p.z, 2.4, dt);
      look.current.x = THREE.MathUtils.damp(look.current.x, l.x, 2.4, dt);
      look.current.y = THREE.MathUtils.damp(look.current.y, l.y, 2.4, dt);
      look.current.z = THREE.MathUtils.damp(look.current.z, l.z, 2.4, dt);
    }
    camera.lookAt(look.current);
  });
  return null;
}

export default function MannequinScene(props: Props) {
  const { area, onSelect, reduced, mode, active } = props;
  return (
    <Canvas
      shadows
      dpr={[1, 1.75]}
      frameloop={active ? "always" : "never"}
      camera={{ position: VIEWS.all.pos, fov: 32, near: 0.05, far: 50 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      onPointerMissed={() => (document.body.style.cursor = "")}
      aria-hidden
    >
      <ambientLight intensity={0.55} />
      <hemisphereLight args={["#ffffff", "#cfe3df", 0.6]} />
      <directionalLight position={[2.5, 4, 3]} intensity={1.6} castShadow shadow-mapSize={[1024, 1024]} />
      <pointLight position={[-2, 1.5, -1.5]} intensity={6} color="#8fe0d6" />

      {/* Studio reflections built from light shapes: no network fetch, CSP-safe. */}
      <Environment resolution={128} frames={1}>
        <Lightformer form="rect" intensity={2.2} position={[0, 3, 2]} scale={[6, 2, 1]} />
        <Lightformer form="rect" intensity={1.2} color="#bfe9e3" position={[-3, 1, 1]} rotation-y={Math.PI / 2} scale={[4, 2, 1]} />
        <Lightformer form="ring" intensity={1.5} position={[3, 2, -1]} scale={2} />
      </Environment>

      <Rig area={area} reduced={reduced} mode={mode} />
      <Figure area={area} onSelect={onSelect} reduced={reduced} mode={mode} />

      {/* VFX: soft drifting motes around the figure */}
      {!reduced && <Sparkles count={40} scale={[2.2, 2.2, 1.6]} position={[0, 1, 0]} size={2.2} speed={0.25} color="#5f9c97" opacity={0.55} />}

      <ContactShadows position={[0, 0.001, 0]} opacity={0.38} scale={4} blur={2.6} far={1.5} />
      <Grid
        position={[0, 0, 0]}
        args={[10, 10]}
        cellSize={0.25}
        cellThickness={0.6}
        cellColor="#c6ddd8"
        sectionSize={1}
        sectionThickness={1}
        sectionColor="#97c1bb"
        fadeDistance={6}
        fadeStrength={2.2}
        infiniteGrid
      />
    </Canvas>
  );
}
