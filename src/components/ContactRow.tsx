import { Avatar } from './Avatar';

type ContactRowProps = {
  name: string;
  sub: string;
  selected: boolean;
  /** `check` for multi-select lists, `radio` for single-select. */
  mode: 'check' | 'radio';
  color?: string;
  onToggle?: () => void;
};

export function ContactRow({ name, sub, selected, mode, color, onToggle }: ContactRowProps) {
  return (
    <button
      type="button"
      className={`contact-row${selected ? ' is-selected' : ''}`}
      role={mode === 'radio' ? 'radio' : 'checkbox'}
      aria-checked={selected}
      onClick={onToggle}
    >
      <Avatar initial={name.charAt(0)} color={color} size={40} />
      <span className="contact-row-text">
        <span className="contact-row-name" style={{ display: 'block' }}>
          {name}
        </span>
        <span className="contact-row-sub" style={{ display: 'block' }}>
          {sub}
        </span>
      </span>
      <span className={`contact-mark ${mode}`} aria-hidden="true">
        {selected && mode === 'check' && (
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <path
              d="M5 12.5l4.5 4.5L19 7.5"
              stroke="#fff"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
        {selected && mode === 'radio' && <span className="radio-dot" />}
      </span>
    </button>
  );
}
