import { useState } from 'react';
import { BackLink, PersonSilhouette, PrimaryButton, ProgressBar } from '../components';

/** Solid placeholder colors for the five photo tiles. */
const TILE_COLORS = ['#D98A9E', '#9DB5D6', '#A9C4A0', '#E3B98A', '#B9A3D1'];
const TOTAL = TILE_COLORS.length;

function PlusIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

/** A2 · Your photos */
export default function A2Photos() {
  // Start with the first two tiles filled. No real uploads.
  const [filled, setFilled] = useState<boolean[]>(() =>
    TILE_COLORS.map((_, i) => i < 2),
  );
  const count = filled.filter(Boolean).length;

  const toggle = (i: number) =>
    setFilled((prev) => prev.map((on, j) => (j === i ? !on : on)));

  return (
    <div className="photos">
      <div className="photos-top">
        <BackLink to="/a/welcome" />
        <ProgressBar step={1} total={5} />
      </div>

      <div className="photos-copy">
        <h1>Show your real self</h1>
        <p className="photos-sub">
          Add five photos. Only people in your circle's suggestions will ever see them.
        </p>
      </div>

      <div className="photo-grid">
        {TILE_COLORS.map((color, i) => {
          const on = filled[i];
          return (
            <button
              key={i}
              type="button"
              className={`photo-tile${on ? ' is-filled' : ''}`}
              style={on ? { background: color } : undefined}
              aria-pressed={on}
              aria-label={on ? `Photo ${i + 1}, tap to remove` : `Add photo ${i + 1}`}
              onClick={() => toggle(i)}
            >
              {on ? <PersonSilhouette size={56} /> : <PlusIcon />}
            </button>
          );
        })}
        <div className="photo-tile photo-count" aria-live="polite">
          <span className="photo-count-num">
            {count}/{TOTAL}
          </span>
          <span className="photo-count-label">added</span>
        </div>
      </div>

      <p className="photos-caption">Prototype: tap a tile to add or remove a placeholder photo.</p>

      <div className="photos-actions">
        <PrimaryButton to="/a/privacy">Continue</PrimaryButton>
      </div>
    </div>
  );
}
