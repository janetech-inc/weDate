import { Avatar, BackLink, PersonSilhouette, PrimaryButton, ProgressBar } from '../components';

const BULLETS = [
  {
    title: 'No public link.',
    body: "Your profile can't be searched or shared outside weDate.",
  },
  {
    title: 'Only invited weDate members.',
    body: 'People your circle suggests see the thumbnail, and only after they join.',
  },
  {
    title: 'Full photos open on a mutual yes.',
    body: 'Until you both say yes, the rest stays hidden.',
  },
  {
    title: 'Pause anytime.',
    body: 'Remove anyone from your circle with one tap.',
  },
];

function CheckIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 12.5l4.5 4.5L19 7.5"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** A3 · You stay in control */
export default function A3Privacy() {
  return (
    <div className="privacy">
      <div className="privacy-top">
        <BackLink to="/a/photos" />
        <ProgressBar step={2} total={5} />
      </div>

      <div className="privacy-copy">
        <h1>You stay in control</h1>
        <p className="privacy-sub">Here is all anyone in your circle's suggestions can see of you.</p>
      </div>

      <div className="privacy-preview">
        <Avatar size={56}>
          <PersonSilhouette size={30} />
        </Avatar>
        <div className="privacy-preview-text">
          <div className="privacy-preview-name">Mona</div>
          <div className="privacy-preview-sub">Small thumbnail and first name only</div>
        </div>
      </div>

      <ul className="privacy-list">
        {BULLETS.map((b) => (
          <li key={b.title} className="privacy-item">
            <span className="privacy-check">
              <CheckIcon />
            </span>
            <p>
              <strong>{b.title}</strong> {b.body}
            </p>
          </li>
        ))}
      </ul>

      <div className="privacy-actions">
        <PrimaryButton to="/a/contacts">Sounds good</PrimaryButton>
      </div>
    </div>
  );
}
