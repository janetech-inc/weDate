import { BackLink, PrimaryButton, ProgressBar } from '../components';

/** C2 · Supporter profile */
export default function C2Profile() {
  return (
    <div className="profile">
      <div className="profile-top">
        <BackLink to="/c/welcome" />
        <ProgressBar step={1} total={3} />
      </div>

      <div className="profile-copy">
        <h1>Tell us about you</h1>
        <p className="profile-sub">
          People you suggest will see who is behind the introduction. Your photo is optional.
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
        <input className="field-input" type="text" defaultValue="Linda" autoComplete="given-name" />
      </label>

      <label className="field">
        <span className="field-label">What kind of person do you hope they meet?</span>
        <textarea
          className="field-input field-textarea"
          rows={4}
          placeholder="Someone kind, curious, and good with my family…"
        />
      </label>

      <div className="profile-actions">
        <PrimaryButton to="/c/invite">Continue</PrimaryButton>
      </div>
    </div>
  );
}
