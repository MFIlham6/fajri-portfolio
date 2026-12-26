import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Lab adegan",
  robots: { index: false, follow: false },
};

/** Separate root layout: scene prototypes for the hero, a local tool like /admin, not part of the site. */
export default function LabLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body style={{ margin: 0, background: "#04070d", color: "#e8edf7", fontFamily: "system-ui, sans-serif" }}>{children}</body>
    </html>
  );
}
