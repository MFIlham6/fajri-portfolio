import { notFound } from "next/navigation";
import { LorongLoader } from "@/components/lab/lorong-loader";

export const dynamic = "force-dynamic";

/** Prototype of one hero scene (the rack aisle that reads as a chart). Only while running `npm run dev`. */
export default function GudangLab() {
  if (process.env.NODE_ENV !== "development") notFound();
  return <LorongLoader />;
}
