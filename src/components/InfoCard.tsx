import type { ReactNode } from 'react';

/** White rounded card for explanatory copy. Use <strong> for bold lead-ins. */
export function InfoCard({ children }: { children: ReactNode }) {
  return <div className="info-card">{children}</div>;
}
