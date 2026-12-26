"use client";

import dynamic from "next/dynamic";

const Film = dynamic(() => import("./film-render"), { ssr: false });

export function FilmLoader() {
  return <Film />;
}
