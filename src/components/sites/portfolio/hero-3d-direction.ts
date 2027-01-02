/* Direction for the hero films: every camera, timing and look setting in one place.
   The hero shows pre-rendered films of the 3D yard (hero-3d-scene.tsx) from public/video: a seamless loop
   and a scroll tour, each wide and tall, day and night. The scene renders them frame by frame at a fixed
   canvas size; the page only plays them (hero-video.tsx, hero-tour.tsx).
   Positions are world units (metres); the yard: warehouse window wall around (-10, 4, -20), its loading dock
   around (5, 2, -20.5) facing right and away from the opening camera, truck nose around (10.5, 1.9, 5.7),
   crane leg and container stack from around (15, 0, -33) back. */

export type Vec3 = [number, number, number];

/* ---------- Films ---------- */
/** Render size of the films, in pixels: wide for landscape screens, tall for portrait ones. */
export const FILM_SIZE = { wide: [2560, 1440], tall: [1080, 1920] } as const;

/** One seamless loop of the hero wide shot: length in seconds, frame rate, and the camera's slow move
    (sideways drift and rise in metres, push-in as a fraction of the distance to the subject).
    `shift` moves the camera left on landscape frames, so the yard sits right of the headline. */
export const LOOP_SHOT = { seconds: 12, fps: 30, drift: 1.6, rise: 0.12, push: 0.05, shift: 7 } as const;

/** The scroll tour of the yard: the flight below as an image sequence (public/video/tour-<look>-<shape>/),
    played by scroll in hero-tour.tsx. It starts on the loop's first frame, so the hand-over is seamless.
    `seconds` is the scene time that passes over it (the hoist, the water). `handover` is the scroll fraction
    over which the loop and the headline give way to the tour. */
export const TOUR = { frames: 165, seconds: 16.5, handover: 0.045, bloom: 0.95 } as const;

/** Portrait screens, wide shot only (eases out over the first shot): aim sideways (metres), raise or lower
    the aim point (negative lifts the yard up the frame, clear of the headline), and pull back (fraction). */
export const PORTRAIT = { x: 3, lookY: -4.5, pullBack: 0.5 } as const;

/** Handheld sway, in degrees, and the tiny position drift with it, in metres. It settles before the dock. */
export const SWAY = { deg: 0.12, drift: 0.05 } as const;

/* ---------- The loading dock ---------- */
/** Where the warehouse stands; its own axes are used for everything built onto it. */
export const WAREHOUSE = { position: [-13, 0, -24] as Vec3, yaw: -Math.PI / 2 + 0.42 } as const;
/** A point in the warehouse's axes (x across the dock wall, z into the hall), in world units. */
export function inWarehouse(x: number, y: number, z: number): Vec3 {
  const c = Math.cos(WAREHOUSE.yaw), s = Math.sin(WAREHOUSE.yaw), [px, py, pz] = WAREHOUSE.position;
  return [px + x * c + z * s, py + y, pz - x * s + z * c];
}
/** The open dock door, in the warehouse's axes: x from..to, its height, the wall's z, and the hall floor.
    `eye` is where the flight ends, just inside; `fov` is the lens of the aisle's first frame (20 mm on 36 mm,
    16:9). What shows through the door is the Blender hall (models-src/lorong), rendered from this very camera
    frame by frame, so the hall has its true size from outside and the last yard frame is the first aisle
    frame: the cut is never seen. */
export const DOCK = { x: [8, 13], top: 3.38, wall: -15.4, floor: 0.38, eye: [10.5, 2.08, -15.2] as Vec3, fov: 53.72 } as const;
/* ---------- The flight ---------- */
/** One continuous drone move, as [when (0..1), camera, aim, lens]: down to the truck and past its nose, round
    the corner of the warehouse with the dock in sight, then level and straight in through the door. A smooth
    curve joins the keys (hero-3d-scene.tsx), at rest at both ends. */
export type Key = { at: number; pos: Vec3; look: Vec3; fov: number };
export const FLIGHT: Key[] = [
  { at: 0, pos: [3, 9.5, 41], look: [3, 5.6, 0], fov: 38 },
  { at: 0.2, pos: [10, 5.6, 23], look: [7, 2.8, 2], fov: 38 },
  { at: 0.38, pos: [18.6, 3.7, 7], look: [8.5, 2.6, -8], fov: 40 },
  { at: 0.54, pos: [18.8, 3.5, -9.5], look: [4.8, 2.3, -20.6], fov: 42 },
  { at: 0.76, pos: inWarehouse(10.8, 2.7, -25), look: inWarehouse(10.4, 2.2, -12), fov: 46 },
  { at: 1, pos: inWarehouse(...DOCK.eye), look: inWarehouse(DOCK.eye[0], DOCK.eye[1], -5), fov: DOCK.fov },
];

/* ---------- The tour as played ---------- */
/** What the scroll plays: the drone's flight over the yard and in through the loading dock, then the rack
    aisle inside: in at floor level past a pallet, close on a barcode, up the racks, over the top, and out to
    the side as the ordinary stock sinks away and the data rack is left standing as a bar chart. The aisle is
    rendered in Blender (models-src/lorong/build_lorong.py) at 1600x900, one version for both themes and
    shapes, into public/video/aisle-wide/.
    `hold`: the scroll fraction where the camera arrives on the chart; the rest of the scroll holds it. */
export const SEQUENCE = { yard: TOUR.frames, aisle: 160, scroll: "480svh", hold: 0.92 } as const;
export const SEQUENCE_FRAMES = SEQUENCE.yard + SEQUENCE.aisle;
/** Path fraction of an aisle frame (1-based, as rendered). */
const aisle = (frame: number) => (SEQUENCE.yard + frame - 1) / (SEQUENCE_FRAMES - 1);

/** When each scene's caption shows, as path fractions: the barcode (stock), down the aisle (orders and
    schedules), over the racks (capacity), and the stock sinking away (data), gone before the chart's own
    labels come in. The captions' text is hero.chapters in i18n.ts, in the same order. Each fades in and out
    over CHAPTER_FADE. */
export const CHAPTERS = [
  { from: aisle(20), to: aisle(52) },
  { from: aisle(58), to: aisle(88) },
  { from: aisle(92), to: aisle(112) },
  { from: aisle(116), to: aisle(137) },
] as const;
export const CHAPTER_FADE = 0.025;

/** Aisle frames over which, on portrait screens, the frame eases from cover to fitting the chart's width
    (`span`, the fraction of the frame width the bars take, centred), so the whole chart shows; and over which
    the chart's value labels fade in. */
export const AISLE_FIT = { from: 116, to: 148, span: 0.66 } as const;
export const AISLE_LABELS = { from: 138, to: 148 } as const;

/** The dissolve into the About background, as fractions of the tour's scroll. */
export const DISSOLVE = { from: 0.965, to: 1 } as const;

/* ---------- Look ---------- */
export const LOOK = {
  vignetteOffset: 0.32,
  vignetteDarkness: 0.5,
  /** Colour grade: lifted blacks, teal-navy shadows, warm highlights, gentle S-curve. */
  grade: {
    lift: 0.03,
    shadowTint: [-0.015, 0.02, 0.045] as Vec3,
    highlightTint: [0.05, 0.025, -0.035] as Vec3,
    sCurve: 0.22,
  },
} as const;

/* ---------- Live state ---------- */
/** What the scene reads every frame; the film renders set it per frame. */
export type Direction = {
  /** Position along the tour path, 0 to 1. */
  s: number;
  /** Time of day: 0 day, 0.5 dusk, 1 night. Lamps come on through dusk. */
  night: number;
  /** The hall through the dock door for this frame, seen from the scene's camera (film renders set it). */
  hall?: import("three").Texture;
};
