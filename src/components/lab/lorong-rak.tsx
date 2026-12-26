"use client";

/* eslint-disable react-hooks/immutability -- three.js objects are mutated every frame inside useFrame. */

import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Bloom, EffectComposer, Vignette } from "@react-three/postprocessing";
import { seeded } from "../sites/portfolio/hero-3d-kit";

/* Prototype: walking down a warehouse rack aisle. The boxes in the right-hand rack are stacked by shipments
   per route from CASE 12 Rantai Pasok (simulated data, table "jalur"), one box per 250 shipments. As the
   camera turns and pulls back through the left rack, the rack fades out, the boxes light up and the aisle
   reads as a bar chart with the exact figures. Scroll drives the camera. */

const ROUTES: [string, number][] = [
  ["Jakarta ke Bogor", 1357],
  ["Jakarta ke Makassar", 1386],
  ["Surabaya ke Malang", 1386],
  ["Jakarta ke Medan", 1528],
  ["Surabaya ke Denpasar", 1599],
  ["Jakarta ke Semarang", 2085],
  ["Jakarta ke Surabaya", 2687],
  ["Jakarta ke Bandung", 3141],
];
const PER_BOX = 250;
const BAY = 2.8; // bay width along the aisle (z)
const LEVEL = 0.85; // beam pitch
const LEVELS = 13;
const RACK_X = 2.2; // aisle-side face of the data rack
const DEPTH = 1.1;
const Z0 = -4; // first bay (nearest the entrance)
const bayZ = (i: number) => Z0 - (i + 0.5) * BAY;
const Z_MID = bayZ((ROUTES.length - 1) / 2);
const RACK_TOP = LEVELS * LEVEL + 0.4;

const PURPLE = new THREE.Color("#a48bff");
const CARDBOARD = new THREE.Color("#b88a5c");
const smooth = (x: number, a: number, b: number) => THREE.MathUtils.smoothstep(x, a, b);
const fmt = (n: number) => n.toLocaleString("id-ID");

/* ---------- racks ---------- */

/** Steel uprights and orange beams for one rack face. `side` 1 = data rack (right), -1 = filler (left). */
function RackFrame({ side, fade }: { side: 1 | -1; fade: React.RefObject<number> }) {
  const uprights = useRef<THREE.InstancedMesh>(null);
  const beams = useRef<THREE.InstancedMesh>(null);
  const steel = useMemo(() => new THREE.MeshStandardMaterial({ color: "#2c3a52", roughness: 0.55, metalness: 0.6, transparent: true }), []);
  const orange = useMemo(() => new THREE.MeshStandardMaterial({ color: "#d9762a", roughness: 0.5, metalness: 0.3, transparent: true }), []);
  const bays = ROUTES.length;
  const x0 = side === 1 ? RACK_X : -RACK_X - DEPTH;
  useLayoutEffect(() => {
    const m = new THREE.Matrix4();
    let k = 0;
    for (let b = 0; b <= bays; b++)
      for (const dx of [0.05, DEPTH - 0.05]) {
        m.makeTranslation(x0 + dx, RACK_TOP / 2, Z0 - b * BAY);
        uprights.current!.setMatrixAt(k++, m);
      }
    uprights.current!.instanceMatrix.needsUpdate = true;
    k = 0;
    for (let b = 0; b < bays; b++)
      for (let l = 1; l <= LEVELS; l++)
        for (const dx of [0.05, DEPTH - 0.05]) {
          m.makeTranslation(x0 + dx, l * LEVEL - 0.06, bayZ(b));
          beams.current!.setMatrixAt(k++, m);
        }
    beams.current!.instanceMatrix.needsUpdate = true;
  }, [bays, x0]);
  useFrame(() => {
    const f = fade.current;
    steel.opacity = side === 1 ? 1 - 0.75 * f : 1 - f;
    orange.opacity = side === 1 ? 1 - 0.85 * f : 1 - f;
    steel.visible = orange.visible = steel.opacity > 0.01;
  });
  return (
    <group>
      <instancedMesh ref={uprights} args={[undefined, steel, (bays + 1) * 2]}>
        <boxGeometry args={[0.1, RACK_TOP, 0.1]} />
      </instancedMesh>
      <instancedMesh ref={beams} args={[undefined, orange, bays * LEVELS * 2]}>
        <boxGeometry args={[0.08, 0.12, BAY - 0.1]} />
      </instancedMesh>
    </group>
  );
}

/** The data rack's boxes: one column per route, one box per 250 shipments. */
function DataBoxes({ glow }: { glow: React.RefObject<number> }) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ color: CARDBOARD, roughness: 0.85, emissive: PURPLE, emissiveIntensity: 0 }), []);
  const boxes = useMemo(() => {
    const out: { x: number; y: number; z: number; tint: number }[] = [];
    const rnd = seeded(12);
    ROUTES.forEach(([, n], i) => {
      for (let l = 0; l < Math.round(n / PER_BOX); l++) out.push({ x: RACK_X + DEPTH / 2, y: l * LEVEL + 0.36 + 0.01, z: bayZ(i), tint: 0.85 + rnd() * 0.25 });
    });
    return out;
  }, []);
  useLayoutEffect(() => {
    const m = new THREE.Matrix4();
    const c = new THREE.Color();
    boxes.forEach((b, i) => {
      m.makeTranslation(b.x, b.y, b.z);
      mesh.current!.setMatrixAt(i, m);
      mesh.current!.setColorAt(i, c.copy(CARDBOARD).multiplyScalar(b.tint));
    });
    mesh.current!.instanceMatrix.needsUpdate = true;
    mesh.current!.instanceColor!.needsUpdate = true;
  }, [boxes]);
  useFrame(() => {
    const g = glow.current;
    mat.emissiveIntensity = 0.55 * g;
    mat.color.copy(CARDBOARD).lerp(PURPLE, 0.4 * g);
  });
  return (
    <instancedMesh ref={mesh} args={[undefined, mat, boxes.length]}>
      <boxGeometry args={[0.95, 0.72, BAY - 0.5]} />
    </instancedMesh>
  );
}

/** Ordinary stock in the left rack, so the aisle reads as a working warehouse before the turn. */
function FillerBoxes({ fade }: { fade: React.RefObject<number> }) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#a37a52", roughness: 0.9, transparent: true }), []);
  const boxes = useMemo(() => {
    const rnd = seeded(7);
    const out: [number, number, number, number][] = [];
    for (let b = 0; b < ROUTES.length; b++)
      for (let l = 0; l < LEVELS; l++) {
        if (rnd() < 0.3) continue;
        const pair = rnd() < 0.5;
        for (const off of pair ? [-0.65, 0.65] : [0]) out.push([-RACK_X - DEPTH / 2, l * LEVEL + 0.33, bayZ(b) + off, 0.8 + rnd() * 0.3]);
      }
    return out;
  }, []);
  useLayoutEffect(() => {
    const m = new THREE.Matrix4();
    const c = new THREE.Color();
    boxes.forEach(([x, y, z, t], i) => {
      m.makeTranslation(x, y, z);
      mesh.current!.setMatrixAt(i, m);
      mesh.current!.setColorAt(i, c.set("#a37a52").multiplyScalar(t));
    });
    mesh.current!.instanceMatrix.needsUpdate = true;
    mesh.current!.instanceColor!.needsUpdate = true;
  }, [boxes]);
  useFrame(() => {
    mat.opacity = 1 - fade.current;
    mat.visible = mat.opacity > 0.01;
  });
  return (
    <instancedMesh ref={mesh} args={[undefined, mat, boxes.length]}>
      <boxGeometry args={[0.95, 0.66, 1.15]} />
    </instancedMesh>
  );
}

/* ---------- hall ---------- */

function Hall({ dim }: { dim: React.RefObject<number> }) {
  const stripMat = useMemo(() => new THREE.MeshBasicMaterial({ color: "#ffe2b8", toneMapped: false }), []);
  const lamps = useRef<(THREE.PointLight | null)[]>([]);
  const lampZ = [-2, -10, -18, -26];
  useFrame(() => {
    const d = dim.current;
    stripMat.color.set("#ffe2b8").multiplyScalar(THREE.MathUtils.lerp(2.2, 0.35, d));
    lamps.current.forEach((l) => l && (l.intensity = THREE.MathUtils.lerp(38, 6, d)));
  });
  return (
    <group>
      {/* polished concrete floor with yellow aisle lines */}
      <mesh rotation-x={-Math.PI / 2} position={[0, 0, -14]}>
        <planeGeometry args={[80, 60]} />
        <meshStandardMaterial color="#1a2130" roughness={0.42} metalness={0.15} />
      </mesh>
      {[-1.85, 1.85].map((x) => (
        <mesh key={x} rotation-x={-Math.PI / 2} position={[x, 0.005, -14]}>
          <planeGeometry args={[0.1, 32]} />
          <meshBasicMaterial color="#c99a26" toneMapped={false} />
        </mesh>
      ))}
      {/* back wall and the wall behind the data rack */}
      <mesh position={[0, 7, -30]}>
        <planeGeometry args={[40, 14]} />
        <meshStandardMaterial color="#121a29" roughness={0.9} />
      </mesh>
      <mesh position={[4.2, 7, -14]} rotation-y={-Math.PI / 2}>
        <planeGeometry args={[34, 14]} />
        <meshStandardMaterial color="#0e1522" roughness={0.95} />
      </mesh>
      {/* ceiling light strips down the aisle */}
      {lampZ.map((z) => (
        <mesh key={z} position={[0, 12.6, z]} material={stripMat}>
          <boxGeometry args={[0.35, 0.08, 3]} />
        </mesh>
      ))}
      {lampZ.map((z, i) => (
        <pointLight key={`l${z}`} ref={(l) => void (lamps.current[i] = l)} position={[0, 11.5, z]} color="#ffd2a0" distance={22} decay={1.4} />
      ))}
      <hemisphereLight args={["#6f88bd", "#070b14", 0.55]} />
    </group>
  );
}

/** The chart's baseline and the figures, which appear once the aisle reads as a chart. The figures are plain
    DOM labels outside the canvas (`labels`: value then route name per bay), placed here every frame. */
const ANCHORS = ROUTES.flatMap(([, n], i) => [
  new THREE.Vector3(RACK_X, Math.round(n / PER_BOX) * LEVEL + 0.55, bayZ(i)),
  new THREE.Vector3(RACK_X, -0.6, bayZ(i)),
]);
function ChartLayer({ show, labels }: { show: React.RefObject<number>; labels: React.RefObject<(HTMLDivElement | null)[]> }) {
  const line = useRef<THREE.MeshBasicMaterial>(null);
  const { camera, size } = useThree();
  const v = useMemo(() => new THREE.Vector3(), []);
  useFrame(() => {
    const s = show.current;
    if (line.current) line.current.opacity = s;
    labels.current.forEach((el, i) => {
      if (!el) return;
      el.style.opacity = String(s);
      if (s <= 0) return;
      v.copy(ANCHORS[i]).project(camera);
      el.style.transform = `translate(-50%, -50%) translate(${((v.x + 1) / 2) * size.width}px, ${((1 - v.y) / 2) * size.height}px)`;
    });
  });
  return (
    <mesh position={[RACK_X - 0.02, 0.02, Z0 - (ROUTES.length * BAY) / 2]}>
      <boxGeometry args={[0.04, 0.04, ROUTES.length * BAY]} />
      <meshBasicMaterial ref={line} color={PURPLE} transparent opacity={0} toneMapped={false} />
    </mesh>
  );
}

/* ---------- camera ---------- */

/* Walk down the aisle, turn at its far end to look back along the data rack (the stacks step down from the
   tallest), then back out through the left rack until the whole rack faces the camera as a chart. */
const POS = new THREE.CatmullRomCurve3([
  new THREE.Vector3(0, 1.7, 4),
  new THREE.Vector3(-0.2, 2, -6),
  new THREE.Vector3(-0.6, 2.5, -15),
  new THREE.Vector3(-1.2, 3.2, -23),
  new THREE.Vector3(-1.7, 4.2, -28.5),
  new THREE.Vector3(-9, 5.8, Z_MID - 3),
  new THREE.Vector3(-20, 6.2, Z_MID),
]);
const LOOK = new THREE.CatmullRomCurve3([
  new THREE.Vector3(0.4, 2.6, -20),
  new THREE.Vector3(0.6, 3, -24),
  new THREE.Vector3(1, 3.4, -30),
  new THREE.Vector3(RACK_X, 4.6, -26),
  new THREE.Vector3(RACK_X, 5, -15),
  new THREE.Vector3(RACK_X, 6.2, Z_MID),
  new THREE.Vector3(RACK_X, 6.6, Z_MID),
]);

function Rig({ target, s, fade, reveal }: { target: React.RefObject<number>; s: React.RefObject<number>; fade: React.RefObject<number>; reveal: React.RefObject<number> }) {
  const { camera, size } = useThree();
  const p = useMemo(() => new THREE.Vector3(), []);
  const l = useMemo(() => new THREE.Vector3(), []);
  useFrame((state, dt) => {
    s.current += (target.current - s.current) * Math.min(1, dt * 4);
    const t = s.current;
    // The left rack clears before the camera backs through it; then the boxes light up as bars.
    fade.current = smooth(t, 0.62, 0.72);
    reveal.current = smooth(t, 0.74, 0.93);
    POS.getPoint(t, p);
    LOOK.getPoint(t, l);
    const cam = camera as THREE.PerspectiveCamera;
    cam.fov = THREE.MathUtils.lerp(55, 38, smooth(t, 0.6, 1));
    // On narrow screens the final framing pulls back further, so all eight bays fit.
    const aspect = size.width / size.height;
    if (aspect < 1.6) {
      const hfov = 2 * Math.atan(Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)) * aspect);
      const need = Math.min(60, (ROUTES.length * BAY) / 2 / Math.tan(hfov / 2) + 2);
      p.x = THREE.MathUtils.lerp(p.x, RACK_X - need, smooth(t, 0.75, 1));
    }
    // handheld sway while walking
    const sway = 1 - reveal.current;
    p.x += Math.sin(state.clock.elapsedTime * 1.3) * 0.03 * sway;
    p.y += Math.sin(state.clock.elapsedTime * 2.1) * 0.02 * sway;
    cam.position.copy(p);
    cam.lookAt(l);
    cam.updateProjectionMatrix();
  });
  return null;
}

/* ---------- page ---------- */

function Scene({ target, s, labels }: { target: React.RefObject<number>; s: React.RefObject<number>; labels: React.RefObject<(HTMLDivElement | null)[]> }) {
  const fade = useRef(0);
  const reveal = useRef(0);
  const show = useRef(0);
  useFrame(() => void (show.current = smooth(s.current, 0.88, 0.97)));
  return (
    <>
      <color attach="background" args={["#05080f"]} />
      <fogExp2 attach="fog" args={["#070b15", 0.022]} />
      <Rig target={target} s={s} fade={fade} reveal={reveal} />
      <Hall dim={reveal} />
      <RackFrame side={1} fade={reveal} />
      <RackFrame side={-1} fade={fade} />
      <DataBoxes glow={reveal} />
      <FillerBoxes fade={fade} />
      <ChartLayer show={show} labels={labels} />
      <EffectComposer multisampling={0}>
        <Bloom intensity={0.9} luminanceThreshold={0.6} luminanceSmoothing={0.25} mipmapBlur />
        <Vignette offset={0.3} darkness={0.55} />
      </EffectComposer>
    </>
  );
}

const CAPTIONS = [
  { from: 0.03, to: 0.6, title: "Perencanaan", sub: "Stok di rak, dibaca per jalur kiriman" },
  { from: 0.9, to: 1.01, title: "Kiriman per jalur", sub: "CASE 12 Rantai Pasok, data simulasi. Satu kardus = 250 kiriman" },
];

const LABEL: React.CSSProperties = { position: "absolute", left: 0, top: 0, opacity: 0, pointerEvents: "none", whiteSpace: "nowrap" };

export default function LorongRak() {
  const target = useRef(0);
  const s = useRef(0);
  const caps = useRef<(HTMLDivElement | null)[]>([]);
  const labels = useRef<(HTMLDivElement | null)[]>([]);
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      target.current = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    let raf = 0;
    const tick = () => {
      caps.current.forEach((el, i) => {
        if (!el) return;
        const c = CAPTIONS[i];
        const v = s.current;
        el.style.opacity = String(Math.min(smooth(v, c.from, c.from + 0.04), 1 - smooth(v, c.to - 0.04, c.to)));
      });
      raf = requestAnimationFrame(tick);
    };
    tick();
    return () => {
      removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <div style={{ height: "420svh" }}>
      <div style={{ position: "sticky", top: 0, height: "100svh" }}>
        <Canvas dpr={[1, 1.5]} flat camera={{ fov: 55, near: 0.1, far: 200, position: [0, 1.7, 4] }} gl={{ antialias: false, powerPreference: "high-performance", stencil: false }}>
          <Scene target={target} s={s} labels={labels} />
        </Canvas>
        {ROUTES.flatMap(([name, n], i) => [
          <div key={`v${name}`} ref={(el) => void (labels.current[i * 2] = el)} style={{ ...LABEL, color: "#fff", font: "600 15px system-ui", textShadow: "0 1px 6px #000" }}>
            {fmt(n)}
          </div>,
          <div key={`n${name}`} ref={(el) => void (labels.current[i * 2 + 1] = el)} style={{ ...LABEL, color: "#c9c0ff", font: "500 11px system-ui", textAlign: "center", width: 84, lineHeight: 1.25, whiteSpace: "normal" }}>
            {name}
          </div>,
        ])}
        {CAPTIONS.map((c, i) => (
          <div key={c.title} ref={(el) => void (caps.current[i] = el)} style={{ position: "absolute", left: "5vw", top: "8vh", opacity: 0, pointerEvents: "none", maxWidth: 420 }}>
            <div style={{ font: "600 13px system-ui", letterSpacing: "0.12em", textTransform: "uppercase", color: i === 0 ? "#5fd4c4" : "#a48bff" }}>{c.title}</div>
            <div style={{ marginTop: 6, font: "400 15px system-ui", color: "#c9d2e3" }}>{c.sub}</div>
          </div>
        ))}
        <div style={{ position: "absolute", right: 16, bottom: 12, font: "400 11px system-ui", color: "#6b7891" }}>prototipe, scroll untuk berjalan</div>
      </div>
    </div>
  );
}
