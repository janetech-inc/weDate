import type { ReactNode } from 'react';

type ChipProps = {
  children: ReactNode;
  selected?: boolean;
  onClick?: () => void;
};

/** Selectable pill. Selected: accent border + accent-tint fill. */
export function Chip({ children, selected = false, onClick }: ChipProps) {
  return (
    <button
      type="button"
      className={`chip${selected ? ' is-selected' : ''}`}
      aria-pressed={selected}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
