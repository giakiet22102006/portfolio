import type { ReactNode } from "react";

/**
 * Re-mounts on every route navigation so `.pf-page-enter` plays a calm 220ms
 * compositor entrance. Animation runs strictly inside `prefers-reduced-motion: no-preference`
 * with `backwards` fill so content can never stall at opacity 0.
 */
export default function Template({
  children,
}: Readonly<{ children: ReactNode }>) {
  return <div className="pf-page-enter">{children}</div>;
}
