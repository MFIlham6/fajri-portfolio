"use client";

import { useContext, useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import { Effect, EffectAttribute, EffectPass } from "postprocessing";
import { Day, Haze, WARM } from "./hero-3d-kit";
import { DOCK, inWarehouse, WAREHOUSE, type Direction } from "./hero-3d-direction";

/* The warehouse's loading dock, where the tour flies in: an open roll-up door with its frame, lamps, bumpers,
   ramp and sign, and behind it the rack aisle, as a picture of the aisle's first frame that fills the lens
   exactly when the camera arrives. Drawn in the warehouse's own axes (x across the wall, z into the hall). */

const [X0, X1] = DOCK.x;
const MID = (X0 + X1) / 2;
/** The picture of the aisle: where it hangs and its size. */
const CARD = { z: DOCK.eye[2] + DOCK.depth, h: 2 * DOCK.depth * Math.tan(THREE.MathUtils.degToRad(DOCK.fov) / 2), w: 0 };
CARD.w = (CARD.h * 16) / 9;

/** Yellow and black warning stripes. */
function hazardTexture() {
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 256;
  const g = c.getContext("2d")!;
  g.fillStyle = "#e0ac22";
  g.fillRect(0, 0, 64, 256);
  g.fillStyle = "#16181c";
  for (let y = -64; y < 256; y += 64) {
    g.beginPath();
    g.moveTo(0, y + 64);
    g.lineTo(64, y);
    g.lineTo(64, y + 32);
    g.lineTo(0, y + 96);
    g.fill();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function signTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 128;
  const g = c.getContext("2d")!;
  g.fillStyle = "#0b1626";
  g.fillRect(0, 0, 512, 128);
  g.fillStyle = "#ffe2b8";
  g.font = "600 72px ui-monospace, Menlo, Consolas, monospace";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText("DOCK 01", 256, 68);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** A flat four-cornered panel, seen from both sides. */
function quad(points: [number, number, number][]) {
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(points.flat(), 3));
  g.setIndex([0, 1, 2, 0, 2, 3]);
  g.computeVertexNormals();
  return g;
}

export function Dock() {
  const day = useContext(Day);
  const hazard = useMemo(() => hazardTexture(), []);
  const sign = useMemo(() => signTexture(), []);
  const signMat = useRef<THREE.MeshStandardMaterial>(null);
  const strips = useRef<(THREE.MeshStandardMaterial | null)[]>([]);
  const lamp = useRef<THREE.SpotLight>(null);
  const target = useMemo(() => new THREE.Object3D(), []);
  // Dark panels from the door's edges to past the picture's: nothing of the old hall shows around it.
  const tunnel = useMemo(() => {
    const z0 = DOCK.wall - 0.05, z1 = CARD.z + 0.25;
    const l = MID - CARD.w / 2 - 0.05, r = MID + CARD.w / 2 + 0.05, top = DOCK.eye[1] + CARD.h / 2 + 0.05;
    return [
      quad([[X0, 0, z0], [X0, DOCK.top, z0], [l, top, z1], [l, 0, z1]]),
      quad([[X1, 0, z0], [X1, DOCK.top, z0], [r, top, z1], [r, 0, z1]]),
      quad([[X0, DOCK.top, z0], [X1, DOCK.top, z0], [r, top, z1], [l, top, z1]]),
    ];
  }, []);
  useFrame(() => {
    // The door's lamps burn by day too, dimmer; the forecourt light only comes on with the others.
    strips.current.forEach((m) => m && (m.emissiveIntensity = 1.1 + 2.4 * day.lamps));
    if (signMat.current) signMat.current.emissiveIntensity = 0.25 + 1.3 * day.lamps;
    if (lamp.current) lamp.current.intensity = 260 * day.lamps;
  });
  const out = DOCK.wall - 0.3; // the outer face of the frame
  return (
    <group>
      {/* frame: two posts and the housing of the rolled-up shutter */}
      {[X0 - 0.14, X1 + 0.14].map((x) => (
        <mesh key={x} position={[x, DOCK.top / 2, DOCK.wall - 0.12]} castShadow receiveShadow>
          <boxGeometry args={[0.28, DOCK.top, 0.5]} />
          <meshStandardMaterial color="#3b4350" roughness={0.6} metalness={0.4} />
        </mesh>
      ))}
      <mesh position={[MID, DOCK.top + 0.22, DOCK.wall - 0.2]} castShadow receiveShadow>
        <boxGeometry args={[X1 - X0 + 0.7, 0.48, 0.62]} />
        <meshStandardMaterial color="#4a5463" roughness={0.5} metalness={0.5} />
      </mesh>
      {/* lamp strips down both posts and under the housing */}
      {[X0 + 0.03, X1 - 0.03].map((x, i) => (
        <mesh key={x} position={[x, DOCK.top / 2 + 0.3, out]}>
          <boxGeometry args={[0.06, DOCK.top - 0.9, 0.05]} />
          <meshStandardMaterial ref={(m) => void (strips.current[i] = m)} color="#fff1dc" emissive="#ffd9a8" emissiveIntensity={0} />
        </mesh>
      ))}
      <mesh position={[MID, DOCK.top - 0.03, out]}>
        <boxGeometry args={[X1 - X0 - 0.2, 0.06, 0.05]} />
        <meshStandardMaterial ref={(m) => void (strips.current[2] = m)} color="#fff1dc" emissive="#ffd9a8" emissiveIntensity={0} />
      </mesh>
      {/* warning posts either side, and a steel ramp up to the hall floor */}
      {[X0 - 0.45, X1 + 0.45].map((x) => (
        <mesh key={x} position={[x, 0.6, DOCK.wall - 0.95]} castShadow receiveShadow>
          <cylinderGeometry args={[0.13, 0.13, 1.2, 16]} />
          <meshStandardMaterial map={hazard} roughness={0.6} />
        </mesh>
      ))}
      <mesh position={[MID, DOCK.floor / 2 - 0.04, DOCK.wall - 1.35]} rotation-x={-Math.atan2(DOCK.floor, 2.6)} castShadow receiveShadow>
        <boxGeometry args={[X1 - X0 - 0.3, 0.08, 2.66]} />
        <meshStandardMaterial color="#5b636e" roughness={0.55} metalness={0.5} />
      </mesh>
      {/* painted lane up to the door */}
      {[X0 + 0.25, X1 - 0.25].map((x) => (
        <mesh key={x} rotation-x={-Math.PI / 2} position={[x, 0.03, DOCK.wall - 7.2]} receiveShadow>
          <planeGeometry args={[0.14, 9]} />
          <meshStandardMaterial color="#d9a92e" roughness={0.75} />
        </mesh>
      ))}
      <mesh position={[MID, DOCK.top + 0.95, DOCK.wall - 0.32]} rotation-y={Math.PI}>
        <planeGeometry args={[2.8, 0.7]} />
        <meshStandardMaterial ref={signMat} map={sign} emissive="#ffffff" emissiveMap={sign} emissiveIntensity={0} roughness={0.5} />
      </mesh>
      <spotLight ref={lamp} position={[MID, 5.4, DOCK.wall - 1.6]} target={target} color={WARM} angle={0.95} penumbra={0.9} distance={18} decay={2} intensity={0} />
      <primitive object={target} position={[MID, 0, DOCK.wall - 4.5]} />
      <Haze position={[MID, 5.3, DOCK.wall - 1.5]} size={2.2} opacity={0.35} />
      {/* the picture's place in the depth of the scene; DockFrameEffect paints it */}
      <mesh position={[MID, DOCK.eye[1], CARD.z]} rotation-y={Math.PI}>
        <planeGeometry args={[CARD.w, CARD.h]} />
        <meshBasicMaterial color="#0b0d11" />
      </mesh>
      {/* the hall's floor between the door and the picture, in the aisle's grey */}
      <mesh rotation-x={-Math.PI / 2} position={[MID, DOCK.floor + 0.012, (DOCK.wall + CARD.z) / 2]} receiveShadow>
        <planeGeometry args={[CARD.w + 0.1, CARD.z - DOCK.wall]} />
        <meshStandardMaterial color="#50545b" roughness={0.7} />
      </mesh>
      {tunnel.map((g, i) => (
        <mesh key={i} geometry={g}>
          <meshStandardMaterial color="#1a1d22" roughness={0.9} side={THREE.DoubleSide} />
        </mesh>
      ))}
    </group>
  );
}

/** Paints the aisle's first frame over its card after the grade, so its colours are the aisle's own: where
    the depth of a pixel lies on the card, it shows the picture at that point of the card. */
class DockFrameEffect extends Effect {
  constructor() {
    super(
      "DockFrame",
      `uniform sampler2D picture; uniform mat4 toCard; uniform vec2 card; uniform vec3 gain;
       vec3 onCard(vec2 uv, float d) { vec4 p = toCard * vec4(vec3(uv, d) * 2.0 - 1.0, 1.0); return p.xyz / p.w; }
       void mainImage(const in vec4 inputColor, const in vec2 uv, const in float depth, out vec4 outputColor) {
         vec3 a = onCard(uv, 0.0), b = onCard(uv, 0.9), here = onCard(uv, depth);
         vec2 at = mix(a, b, a.z / (a.z - b.z)).xy / card + 0.5;
         vec3 seen = texture2D(picture, at).rgb * gain;
         float on = step(abs(here.z), 0.08) * step(0.0, at.x) * step(at.x, 1.0) * step(0.0, at.y) * step(at.y, 1.0);
         outputColor = vec4(mix(inputColor.rgb, seen, on), inputColor.a);
       }`,
      {
        attributes: EffectAttribute.DEPTH,
        uniforms: new Map<string, THREE.Uniform>([
          ["picture", new THREE.Uniform(null)],
          ["toCard", new THREE.Uniform(new THREE.Matrix4())],
          ["card", new THREE.Uniform(new THREE.Vector2(CARD.w, CARD.h))],
          ["gain", new THREE.Uniform(new THREE.Vector3(1, 1, 1))],
        ]),
      },
    );
  }
}

/** From outside at night the hall glows warm through the door; the glow settles as the camera reaches it. */
const GLOW = new THREE.Vector3(3.2, 2.5, 1.75);

/** The pass that paints it. A pass of its own: merged with the grade, a depth effect is sorted to run first. */
export function useDockFrame(dir: Direction) {
  const picture = useTexture(DOCK.frame, (t) => {
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    t.needsUpdate = true;
  });
  const day = useContext(Day);
  const { camera } = useThree();
  const effect = useMemo(() => new DockFrameEffect(), []);
  const pass = useMemo(() => new EffectPass(camera, effect), [camera, effect]);
  const world = useMemo(() => {
    const m = new THREE.Matrix4().makeRotationY(WAREHOUSE.yaw + Math.PI);
    return m.setPosition(...inWarehouse(MID, DOCK.eye[1], CARD.z)).invert();
  }, []);
  useFrame(() => {
    const u = effect.uniforms;
    u.get("picture")!.value = picture;
    (u.get("toCard")!.value as THREE.Matrix4).multiplyMatrices(world, camera.matrixWorld).multiply(camera.projectionMatrixInverse);
    const glow = day.lamps * (1 - THREE.MathUtils.smoothstep(dir.s, 0.72, 0.97));
    (u.get("gain")!.value as THREE.Vector3).set(1, 1, 1).lerp(GLOW, glow);
  });
  return pass;
}
