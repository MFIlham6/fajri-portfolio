"use client";

import dynamic from "next/dynamic";

const Lorong = dynamic(() => import("./lorong-rak"), { ssr: false });

export function LorongLoader() {
  return <Lorong />;
}
