"use client";

import { useContext, useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { Effect, EffectAttribute, EffectPass } from "postprocessing";
import { Day, Haze, WARM } from "./hero-3d-kit";
import { DOCK, WAREHOUSE, type Direction } from "./hero-3d-direction";

/* The warehouse's loading dock, where the tour flies in: an open roll-up door with its frame, lamps, bumpers,
   ramp and sign. What shows through it is the Blender hall, rendered from the same camera. Drawn in the warehouse's own axes (x across the wall, z into the hall). */

const [X0, X1] = DOCK.x;
const MID = (X0 + X1) / 2;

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

export function Dock() {
  const day = useContext(Day);
  const hazard = useMemo(() => hazardTexture(), []);
  const sign = useMemo(() => signTexture(), []);
  const signMat = useRef<THREE.MeshStandardMaterial>(null);
  const strips = useRef<(THREE.MeshStandardMaterial | null)[]>([]);
  const lamp = useRef<THREE.SpotLight>(null);
  const target = useMemo(() => new THREE.Object3D(), []);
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
    </group>
  );
}

/** Paints the hall over everything that is seen through the open door, after the grade, so its colours are the
    aisle's own. The hall was rendered from this camera, so each pixel takes the same pixel of that picture;
    once the camera is through the door, that is all of them. */
class HallEffect extends Effect {
  constructor() {
    super(
      "Hall",
      `uniform sampler2D picture; uniform float has; uniform mat4 toDock; uniform vec3 eye; uniform vec4 door; uniform float wall; uniform vec3 gain;
       void mainImage(const in vec4 inputColor, const in vec2 uv, const in float depth, out vec4 outputColor) {
         vec4 h = toDock * vec4(vec3(uv, depth) * 2.0 - 1.0, 1.0);
         vec3 p = h.xyz / h.w;
         vec2 q = mix(eye, p, (wall - eye.z) / (p.z - eye.z)).xy;
         float through = step(wall + 0.02, p.z) * step(door.x, q.x) * step(q.x, door.y) * step(door.z, q.y) * step(q.y, door.w);
         bool inside = eye.z > wall && eye.z < wall + 1.0 && eye.x > door.x && eye.x < door.y && eye.y < door.w;
         float on = inside ? 1.0 : eye.z < wall ? through : 0.0;
         vec3 seen = mix(vec3(0.02), texture2D(picture, uv).rgb * gain, has);
         outputColor = vec4(mix(inputColor.rgb, seen, on), inputColor.a);
       }`,
      {
        attributes: EffectAttribute.DEPTH,
        uniforms: new Map<string, THREE.Uniform>([
          ["picture", new THREE.Uniform(null)],
          ["has", new THREE.Uniform(0)],
          ["toDock", new THREE.Uniform(new THREE.Matrix4())],
          ["eye", new THREE.Uniform(new THREE.Vector3())],
          ["door", new THREE.Uniform(new THREE.Vector4(X0, X1, DOCK.floor, DOCK.top))],
          ["wall", new THREE.Uniform(DOCK.wall)],
          ["gain", new THREE.Uniform(new THREE.Vector3(1, 1, 1))],
        ]),
      },
    );
  }
}

/** World to the warehouse's axes. */
export const TO_WAREHOUSE = new THREE.Matrix4().makeRotationY(WAREHOUSE.yaw).setPosition(...WAREHOUSE.position).invert();

/** From outside at night the hall glows a little warmer through the door; that settles as the camera nears. */
const GLOW = new THREE.Vector3(1.5, 1.3, 1.08);

/** The pass that paints it. A pass of its own: merged with the grade, a depth effect is sorted to run first. */
export function useHall(dir: Direction) {
  const day = useContext(Day);
  const { camera } = useThree();
  const effect = useMemo(() => new HallEffect(), []);
  const pass = useMemo(() => new EffectPass(camera, effect), [camera, effect]);
  useFrame(() => {
    const u = effect.uniforms;
    u.get("picture")!.value = dir.hall ?? null;
    u.get("has")!.value = dir.hall ? 1 : 0;
    (u.get("toDock")!.value as THREE.Matrix4).multiplyMatrices(TO_WAREHOUSE, camera.matrixWorld).multiply(camera.projectionMatrixInverse);
    (u.get("eye")!.value as THREE.Vector3).setFromMatrixPosition(camera.matrixWorld).applyMatrix4(TO_WAREHOUSE);
    const glow = day.lamps * (1 - THREE.MathUtils.smoothstep(dir.s, 0.66, 0.96));
    (u.get("gain")!.value as THREE.Vector3).set(1, 1, 1).lerp(GLOW, glow);
  });
  return pass;
}
