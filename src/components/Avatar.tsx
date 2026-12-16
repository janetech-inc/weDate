import type { ReactNode } from 'react';

type AvatarProps = {
  /** Letter shown in the circle. Ignored when `children` is given (e.g. an icon). */
  initial?: string;
  /** Background color; defaults to the accent token. */
  color?: string;
  size?: number;
  children?: ReactNode;
};

export function Avatar({ initial, color = 'var(--accent)', size = 44, children }: AvatarProps) {
  return (
    <span
      className="avatar"
      style={{ width: size, height: size, background: color, fontSize: Math.round(size * 0.42) }}
      aria-hidden={children ? true : undefined}
    >
      {children ?? initial}
    </span>
  );
}

/** White person silhouette, for avatars and photo placeholders. */
export function PersonSilhouette({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="#fff" aria-hidden="true">
      <circle cx="12" cy="8.5" r="4.5" />
      <path d="M3.5 21c0-4.4 3.8-7.5 8.5-7.5s8.5 3.1 8.5 7.5z" />
    </svg>
  );
}
