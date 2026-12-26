import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

/** Saves one rendered tour frame to models-src/tour/<set>/<frame>.webp (a folder git ignores), so a render
    never overwrites the site's own frames. Local tool: only while running `npm run dev`. */
export async function POST(request: Request) {
  if (process.env.NODE_ENV !== "development") return new Response(null, { status: 404 });
  const q = new URL(request.url).searchParams;
  const set = q.get("set") ?? "", name = q.get("name") ?? "";
  if (!/^[a-z0-9-]+$/.test(set) || !/^[a-z0-9-]+$/.test(name)) return new Response("bad name", { status: 400 });
  const dir = path.join(process.cwd(), "models-src", "tour", set);
  await mkdir(dir, { recursive: true });
  const bytes = Buffer.from(await request.arrayBuffer());
  await writeFile(path.join(dir, `${name}.webp`), bytes);
  return Response.json({ bytes: bytes.length });
}
