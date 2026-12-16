import { DarkButton, TextLink } from '../components';

const STEPS = [
  'Mom, Sarah and Mike get your text.',
  'They suggest people they know, privately.',
  'You see a small deck of vouched-for people. No like counts, no “who viewed you.”',
];

/** A7 · Your circle has been asked (visual only: nothing was sent) */
export default function A7Sent() {
  return (
    <div className="sent">
      <div className="sent-hero">
        <span className="sent-badge" aria-hidden="true">
          <svg width="44" height="44" viewBox="0 0 24 24" fill="none">
            <path
              d="M5 12.5l4.5 4.5L19 7.5"
              stroke="currentColor"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <h1>Your circle has been asked.</h1>
        <p className="sent-sub">
          Now we wait for them to think of someone. We'll tell you quietly when a first introduction is ready.
        </p>
      </div>

      <ol className="sent-steps">
        {STEPS.map((step, i) => (
          <li key={i} className="sent-step">
            <span className="sent-step-num">{i + 1}</span>
            <p>{step}</p>
          </li>
        ))}
      </ol>

      <div className="sent-actions">
        <DarkButton to="/b/text">See what Mom receives</DarkButton>
        <TextLink to="/a/welcome">Restart prototype</TextLink>
      </div>
    </div>
  );
}
