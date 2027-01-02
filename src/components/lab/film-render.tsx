"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { advance, type RootState } from "@react-three/fiber";
import { TO_WAREHOUSE } from "@/components/sites/portfolio/hero-3d-dock";
import HeroScene from "@/components/sites/portfolio/hero-3d-scene";
import { FILM_SIZE, TOUR, type Direction } from "@/components/sites/portfolio/hero-3d-direction";

/* Renders the hero tour's yard frames, one at a time, and saves them through ./save. Open /lab/film?shape=wide
   (or tall) while `npm run dev` runs, then from the console:
     await film.shot("night", 0.5, "preview", "a")          one frame at a path fraction
     await film.tour("night", 0, TOUR.frames - 1, "night-wide")   a run of numbered frames
   The hall through the dock door comes from Blender, rendered from the same cameras. After changing the
   flight, first run  await film.cameras()  (writes models-src/tour/cameras/<shape>.json), then the `door` shot
   of models-src/lorong/build_lorong.py, which fills models-src/tour/door-<shape>/ for the frames here.
   Frames are drawn at the film size and saved at the size the site plays (OUT). */

type Look = "day" | "night";
const OUT = { wide: [1600, 900], tall: [720, 1280] } as const;
const QUALITY = 0.82;

export default function FilmRender() {
  const shape = new URLSearchParams(location.search).get("shape") === "tall" ? "tall" : "wide";
  const [w, h] = FILM_SIZE[shape];
  const [loaded, setLoaded] = useState(0);
  const dir = useMemo<Direction>(() => ({ s: 0, night: 1 }), []);
  const state = useRef<RootState>(null);
  const mode = useMemo(() => ({ tour: true }), []);

  useEffect(() => {
    const [ow, oh] = OUT[shape];
    const out = Object.assign(document.createElement("canvas"), { width: ow, height: oh });
    const ctx = out.getContext("2d")!;
    ctx.imageSmoothingQuality = "high";
    let warm = false;
    const hall = new THREE.Texture();
    hall.colorSpace = THREE.SRGBColorSpace;
    hall.generateMipmaps = false;
    hall.minFilter = THREE.LinearFilter;
    const door = async (s: number) => {
      const r = await fetch(`/lab/film/save?set=door-${shape}&name=${String(Math.round(s * (TOUR.frames - 1))).padStart(3, "0")}`);
      dir.hall = undefined;
      if (!r.ok) return;
      hall.image = await createImageBitmap(await r.blob(), { imageOrientation: "flipY" });
      hall.flipY = false;
      hall.needsUpdate = true;
      dir.hall = hall;
    };
    /** Every frame's camera in the warehouse's axes, for the Blender hall. */
    const cameras = async () => {
      const camera = state.current!.camera as THREE.PerspectiveCamera;
      const frames = [];
      for (let i = 0; i < TOUR.frames; i++) {
        dir.s = i / (TOUR.frames - 1);
        advance(dir.s * TOUR.seconds);
        const m = new THREE.Matrix4().multiplyMatrices(TO_WAREHOUSE, camera.matrixWorld);
        const e = m.elements;
        frames.push({ pos: [e[12], e[13], e[14]], up: [e[4], e[5], e[6]], forward: [-e[8], -e[9], -e[10]], fov: camera.fov });
      }
      await fetch(`/lab/film/save?set=cameras&name=${shape}&type=json`, { method: "POST", body: JSON.stringify(frames) });
      return frames;
    };
    const shot = async (look: Look, s: number, set: string, name: string, scale = 1) => {
      await door(s);
      dir.s = s;
      dir.night = look === "night" ? 1 : 0;
      const time = s * TOUR.seconds;
      // The first frames compile shaders and fill the mirrors; draw a few before keeping one.
      for (let i = warm ? 1 : 4; i > 0; i--) advance(time);
      warm = true;
      const gl = document.querySelector<HTMLCanvasElement>("#film canvas")!;
      const cw = Math.round(ow * scale), ch = Math.round(oh * scale);
      if (out.width !== cw || out.height !== ch) Object.assign(out, { width: cw, height: ch });
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(gl, 0, 0, cw, ch);
      const blob = await new Promise<Blob>((ok) => out.toBlob((b) => ok(b!), "image/webp", QUALITY));
      await fetch(`/lab/film/save?set=${set}&name=${name}`, { method: "POST", body: blob });
      return blob.size;
    };
    const tour = async (look: Look, from: number, to: number, set: string, scale = 1, step = 1) => {
      let bytes = 0;
      for (let i = from; i <= to; i += step) bytes += await shot(look, i / (TOUR.frames - 1), set, String(i).padStart(3, "0"), scale);
      return bytes;
    };
    Object.assign(window, { film: { shot, tour, cameras, dir } });
  }, [dir, shape]);

  return (
    <>
      <p style={{ position: "fixed", zIndex: 1, margin: 12 }} data-loaded={loaded}>
        {shape} {w}x{h}, {Math.round(loaded)}%
      </p>
      <div id="film" style={{ width: w, height: h }}>
        <HeroScene dir={dir} mode={mode} onLoad={setLoaded} onState={(s) => void (state.current = s)} />
      </div>
    </>
  );
}
