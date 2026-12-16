import type { ReactNode } from 'react';

/** 390×844 phone canvas, centered on desktop and full-bleed on a phone. */
export function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div className="phone-stage">
      <div className="phone-frame">
        <div className="phone-screen">{children}</div>
      </div>
    </div>
  );
}
