import { useState } from 'react';
import { BackLink, Chip, PrimaryButton, ProgressBar } from '../components';

const RELATIONS = ['Her mom', 'Sister', 'Friend', 'Family', 'Neighbour'] as const;

/** B3 · Supporter profile (quick) */
export default function B3Profile() {
  const [relation, setRelation] = useState<string>('Her mom');

  return (
    <div className="profile">
      <div className="profile-top">
        <BackLink to="/b/landing" />
        <ProgressBar step={1} total={2} />
      </div>

      <div className="profile-copy">
        <h1>A quick profile</h1>
        <p className="profile-sub">
          So the people you suggest know who's behind it. About one minute.
        </p>
      </div>

      <button type="button" className="photo-add">
        <span className="photo-add-circle" aria-hidden="true">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
        </span>
        <span className="photo-add-label">Add a photo (optional)</span>
      </button>

      <label className="field">
        <span className="field-label">First name</span>
        <input className="field-input" type="text" defaultValue="Linda" />
      </label>

      <fieldset className="field">
        <legend className="field-label">How do you know Mona?</legend>
        <div className="chip-group">
          {RELATIONS.map((r) => (
            <Chip key={r} selected={relation === r} onClick={() => setRelation(r)}>
              {r}
            </Chip>
          ))}
        </div>
      </fieldset>

      <label className="field">
        <span className="field-label">Mona in a sentence</span>
        <textarea
          className="field-input field-textarea"
          rows={3}
          placeholder="Warm, funny, and always the one who organises the hike…"
        />
      </label>

      <div className="profile-actions">
        <PrimaryButton to="/b/suggest">Continue</PrimaryButton>
      </div>
    </div>
  );
}
