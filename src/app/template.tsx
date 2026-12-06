import type { ReactNode } from "react";

/**
 * Subtle route-change entrance (better-motion: 8px rise, 300ms ease-precision, zero layout shift)
 */
export default function Template({ children }: { children: ReactNode }) {
  return <div className="animate-page-enter">{children}</div>;
}
