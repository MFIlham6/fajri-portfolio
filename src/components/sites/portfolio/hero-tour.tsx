"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { ANCHORS, ANCHORS_FROM } from "./hero-aisle-bars";
import { AISLE_FIT, AISLE_LABELS, CHAPTERS, CHAPTER_FADE, DISSOLVE, SEQUENCE, SEQUENCE_FRAMES, TOUR } from "./hero-3d-direction";

/* Scroll tour: a drone's flight from the hero wide shot, down round the corner of the warehouse and in through
   its loading dock, then down a rack aisle inside: past a pallet at floor level, close on a barcode, up the
   racks, over the top, and out to the side as the ordinary stock sinks away and the data rack is left standing
   as a bar chart (see SEQUENCE). The last yard frame is the first aisle frame, seen through the door.
   Both parts are pre-rendered image sequences drawn on a canvas by scroll position, so they are as sharp and
   smooth as video and run backwards when scrolling up; between two frames the canvas blends them. The yard
   part follows the theme (day or night) and the screen shape; the aisle has one version for all. On portrait
   screens the aisle eases out to fit its width as the chart comes in, so the whole chart shows. The chart's
   value labels are HTML, pinned to each bar's top by anchors exported with the render.
   The loop film and the opening text give way as the tour starts, and each scene's caption takes the
   headline's place while the camera is on it. The end dissolves into the About background. Frames load
   after the page is idle, nearest-first; until a frame is in, the nearest loaded one shows. The frames around
   the camera are decoded ahead into bitmaps (and released once far behind), so scrolling never waits on a
   decode; the canvas is never larger than the frames themselves. */

gsap.registerPlugin(ScrollTrigger);

type Look = "day" | "night";
type Shape = "wide" | "tall";

const N = SEQUENCE_FRAMES;
/** Frames either side of the camera kept decoded, and the largest canvas worth drawing (the frames are
    1600x900 wide and 720x1280 tall). */
const DECODED = 10;
const MAX_CANVAS = { w: 1600, h: 1280 };
const frameUrl = (look: Look, shape: Shape, i: number) =>
  i < SEQUENCE.yard
    ? `/video/tour-${look}-${shape}/${String(i).padStart(3, "0")}.webp`
    : `/video/aisle-wide/${String(i - SEQUENCE.yard).padStart(3, "0")}.webp`;
const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

export function HeroTour() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const fade = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cv = canvas.current;
    const hero = cv?.closest<HTMLElement>(".hero");
    const track = cv?.closest<HTMLElement>(".hero-track");
    if (!cv || !hero || !track) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = cv.getContext("2d")!;
    const root = document.documentElement;
    const tall = window.matchMedia("(max-aspect-ratio: 1/1)");
    const film = hero.querySelector<HTMLElement>(".hero__film");
    // The opening text gives way to the scene captions as the tour starts.
    const content = hero.querySelectorAll<HTMLElement>(".hero__content, .hero__cue");
    const chapters = hero.querySelectorAll<HTMLElement>(".hero__chapter");
    const bars = hero.querySelector<HTMLElement>(".hero__bars");
    const barLabels = hero.querySelectorAll<HTMLElement>(".hero__bar");

    let files: (Blob | undefined)[] = [];
    const bitmaps = new Map<number, ImageBitmap>();
    const decoding = new Set<number>();
    let key = "";
    let look: Look = "night";
    let alive = true;

    let at = 0; // exact position on the sequence, in frames
    let current = 0; // nearest frame, which loading starts from
    let drawn = "";
    const ready = (i: number) => bitmaps.has(i);
    const drop = (i: number) => {
      bitmaps.get(i)?.close();
      bitmaps.delete(i);
    };
    // Decode the frames around the camera ahead of time (off the main thread); release the ones well behind.
    const decodeAround = () => {
      for (const i of [...bitmaps.keys()]) if (Math.abs(i - current) > DECODED + 4) drop(i);
      for (let i = Math.max(0, current - DECODED); i <= Math.min(N - 1, current + DECODED); i++) {
        const file = files[i];
        if (!file || bitmaps.has(i) || decoding.has(i)) continue;
        decoding.add(i);
        createImageBitmap(file)
          .then((bm) => {
            decoding.delete(i);
            if (!alive || files[i] !== file || Math.abs(i - current) > DECODED + 4) return bm.close();
            bitmaps.set(i, bm);
            if (Math.abs(i - at) <= 1.5 || !drawn) draw(true);
          })
          .catch(() => decoding.delete(i));
      }
    };
    const nearest = (i: number) => {
      for (let d = 0; d <= DECODED + 4; d++) {
        if (ready(i - d)) return i - d;
        if (ready(i + d)) return i + d;
      }
      let best = -1;
      for (const j of bitmaps.keys()) if (best < 0 || Math.abs(j - i) < Math.abs(best - i)) best = j;
      return best;
    };
    /** Position in the aisle, in its rendered frames (1-based); below 1 while still in the yard. */
    const aisleAt = () => at - SEQUENCE.yard + 1;

    /** Where a frame of size iw x ih lands on a w x h box: cover, easing on portrait screens to fit the
        chart's width as the chart comes in. */
    const place = (iw: number, ih: number, w: number, h: number, inAisle: boolean) => {
      const cover = Math.max(w / iw, h / ih);
      const chart = w / (iw * AISLE_FIT.span);
      const fit = tall.matches && inAisle ? smooth(AISLE_FIT.from, AISLE_FIT.to, aisleAt()) : 0;
      const s = cover > chart ? cover + (chart - cover) * fit : cover;
      return { s, x: (w - iw * s) / 2, y: (h - ih * s) / 2 };
    };

    // Cover-fit draw: the two frames around the position, blended; or the nearest loaded one.
    const draw = (force = false) => {
      const lo = Math.floor(at), hi = Math.min(N - 1, lo + 1), mix = at - lo;
      const both = ready(lo) && ready(hi);
      const a = both ? lo : nearest(Math.round(at));
      if (a < 0) return;
      const sig = both ? `${lo}:${mix.toFixed(2)}` : `${a}`;
      if (sig === drawn && !force) return;
      drawn = sig;
      const k = Math.min(devicePixelRatio, 2, MAX_CANVAS.w / cv.clientWidth, MAX_CANVAS.h / cv.clientHeight);
      const w = Math.round(cv.clientWidth * k);
      const h = Math.round(cv.clientHeight * k);
      if (cv.width !== w || cv.height !== h) Object.assign(cv, { width: w, height: h });
      ctx.globalAlpha = 1;
      ctx.fillStyle = "#020306";
      ctx.fillRect(0, 0, w, h);
      const paint = (i: number, alpha: number) => {
        const img = bitmaps.get(i)!;
        const iw = img.width, ih = img.height;
        const p = place(iw, ih, w, h, i >= SEQUENCE.yard);
        ctx.globalAlpha = alpha;
        ctx.drawImage(img, p.x, p.y, iw * p.s, ih * p.s);
      };
      paint(a, 1);
      if (both && mix > 0.01) paint(hi, mix);
      ctx.globalAlpha = 1;
    };

    // The chart's value labels: pinned to the bar tops of the frame under them, faded in with the chart.
    const placeBars = () => {
      if (!bars) return;
      const show = smooth(AISLE_LABELS.from, AISLE_LABELS.to, aisleAt());
      bars.style.setProperty("--show", show.toFixed(3));
      if (show <= 0) return;
      const f = Math.min(ANCHORS.length - 1, Math.max(0, aisleAt() - ANCHORS_FROM));
      const r0 = ANCHORS[Math.floor(f)], r1 = ANCHORS[Math.min(ANCHORS.length - 1, Math.floor(f) + 1)], m = f - Math.floor(f);
      const w = cv.clientWidth, h = cv.clientHeight;
      const p = place(1600, 900, w, h, true);
      barLabels.forEach((el, i) => {
        const x = r0[i][0] + (r1[i][0] - r0[i][0]) * m, y = r0[i][1] + (r1[i][1] - r0[i][1]) * m;
        el.style.transform = `translate(${(p.x + x * 1600 * p.s).toFixed(1)}px, ${(p.y + y * 900 * p.s).toFixed(1)}px)`;
      });
    };

    // Fetch the sequence for the current theme and shape, nearest-first, once the page is idle. Only the
    // compressed files are kept; decodeAround turns the ones near the camera into bitmaps.
    const load = () => {
      look = root.dataset.theme === "dark" ? "night" : "day";
      const shape: Shape = tall.matches ? "tall" : "wide";
      if (`${look}-${shape}` === key) return;
      const keepAisle = files;
      key = `${look}-${shape}`;
      // The aisle is the same for every theme and shape: keep what is already in.
      files = Array.from({ length: N }, (_, i) => (i >= SEQUENCE.yard ? keepAisle[i] : undefined));
      for (let i = 0; i < SEQUENCE.yard; i++) drop(i);
      drawn = "";
      const missing = new Set(Array.from({ length: N }, (_, i) => i).filter((i) => !files[i]));
      const mine = key;
      let busy = 0;
      const pump = () => {
        if (!alive || mine !== key) return;
        while (busy < 6 && missing.size) {
          // The one nearest the camera as it is now, so a jump along the page is caught up with first.
          let i = -1;
          for (const j of missing) if (i < 0 || Math.abs(j - current) < Math.abs(i - current)) i = j;
          missing.delete(i);
          busy++;
          fetch(frameUrl(look, shape, i))
            .then((r) => (r.ok ? r.blob() : undefined))
            .then((b) => {
              if (!b || !alive || mine !== key) return;
              files[i] = b;
              if (Math.abs(i - current) <= DECODED) decodeAround();
            })
            .catch(() => {})
            .finally(() => {
              busy--;
              pump();
            });
        }
      };
      if ("requestIdleCallback" in window) requestIdleCallback(pump, { timeout: 2500 });
      else setTimeout(pump, 1200);
    };
    load();
    const mo = new MutationObserver(() => {
      load();
      draw(true);
    });
    mo.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
    tall.addEventListener("change", load);
    const onResize = () => {
      draw(true);
      placeBars();
    };
    window.addEventListener("resize", onResize);

    // Smooth scrolling, so the scrubbed frames glide instead of stepping with the wheel.
    const lenis = new Lenis({ anchors: true });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const trigger = ScrollTrigger.create({
      trigger: track,
      start: "top top",
      end: "bottom bottom",
      onUpdate: ({ progress: p }) => {
        // Linear up to the chart (each shot carries its own easing), then the chart holds.
        const path = Math.min(1, p / SEQUENCE.hold);
        at = path * (N - 1);
        const was = current;
        current = Math.round(at);
        if (current !== was) decodeAround();
        draw();
        placeBars();
        // Hand-over from the loop to the tour, and the headline out, over the first stretch of scroll.
        const hand = gsap.utils.clamp(0, 1, p / TOUR.handover);
        cv.style.opacity = String(hand);
        if (film) {
          film.style.opacity = String(1 - hand);
          // The loop film is hidden once the tour has taken over: stop decoding it.
          film.querySelectorAll("video").forEach((v) => (hand >= 1 ? !v.paused && v.pause() : v.paused && void v.play().catch(() => {})));
        }
        content.forEach((el) => (el.style.opacity = String(1 - gsap.utils.clamp(0, 1, p / (TOUR.handover * 0.8)))));
        chapters.forEach((el, i) => {
          const c = CHAPTERS[i];
          const show = c ? Math.min(gsap.utils.clamp(0, 1, (path - c.from) / CHAPTER_FADE), gsap.utils.clamp(0, 1, (c.to - path) / CHAPTER_FADE)) : 0;
          el.style.setProperty("--show", show.toFixed(3));
        });
        const f = gsap.utils.clamp(0, 1, (p - DISSOLVE.from) / (DISSOLVE.to - DISSOLVE.from));
        if (fade.current) fade.current.style.opacity = String(f * f * (3 - 2 * f));
      },
    });

    return () => {
      alive = false;
      for (const i of [...bitmaps.keys()]) drop(i);
      trigger.kill();
      mo.disconnect();
      tall.removeEventListener("change", load);
      window.removeEventListener("resize", onResize);
      gsap.ticker.remove(tick);
      gsap.ticker.lagSmoothing(500, 33);
      lenis.destroy();
    };
  }, []);

  return (
    <>
      <canvas ref={canvas} className="hero__tour" aria-hidden="true" />
      <div ref={fade} className="hero__fade" aria-hidden="true" />
    </>
  );
}
