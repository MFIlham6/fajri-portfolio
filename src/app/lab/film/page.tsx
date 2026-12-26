import { notFound } from "next/navigation";
import { FilmLoader } from "@/components/lab/film-loader";

export const dynamic = "force-dynamic";

/** Renders the hero tour's yard frames (see film-render.tsx). Only while running `npm run dev`. */
export default function FilmLab() {
  if (process.env.NODE_ENV !== "development") notFound();
  return <FilmLoader />;
}
