import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

/** The file a request names: models-src/tour/<set>/<name> (a folder git ignores). */
function target(request: Request) {
  const q = new URL(request.url).searchParams;
  const set = q.get("set") ?? "", name = q.get("name") ?? "";
  if (!/^[a-z0-9-]+$/.test(set) || !/^[a-z0-9-]+$/.test(name)) return null;
  return { dir: path.join(process.cwd(), "models-src", "tour", set), name, json: q.get("type") === "json" };
}

/** Reads a picture of the hall through the door, rendered by models-src/lorong/build_lorong.py. */
export async function GET(request: Request) {
  // Written out in each handler, so the production build drops the file access below it.
  if (process.env.NODE_ENV !== "development") return new Response(null, { status: 404 });
  const to = target(request);
  const file = to && (await readFile(path.join(to.dir, `${to.name}.webp`)).catch(() => null));
  return file ? new Response(new Uint8Array(file), { headers: { "content-type": "image/webp", "cache-control": "no-store" } }) : new Response(null, { status: 404 });
}

/** Saves one rendered tour frame (or, with type=json, the flight's cameras), so a render never overwrites the
    site's own frames. Local tool: only while running `npm run dev`. */
export async function POST(request: Request) {
  if (process.env.NODE_ENV !== "development") return new Response(null, { status: 404 });
  const to = target(request);
  if (!to) return new Response(null, { status: 404 });
  const { dir, name, json } = to;
  await mkdir(dir, { recursive: true });
  const bytes = Buffer.from(await request.arrayBuffer());
  await writeFile(path.join(dir, `${name}.${json ? "json" : "webp"}`), bytes);
  return Response.json({ bytes: bytes.length });
}
