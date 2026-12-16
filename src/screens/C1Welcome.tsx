import { BackLink, PrimaryButton, Wordmark } from '../components';

const STEPS = [
  'Make a quick supporter profile',
  'Invite your daughter, son, niece or friend',
  'Suggest people you know who might click',
];

/** C1 · Supporter welcome */
export default function C1Welcome() {
  return (
    <div className="supporter-welcome">
      <header className="supporter-welcome-header">
        <BackLink to="/a/welcome" />
        <Wordmark />
      </header>

      <div className="supporter-welcome-copy">
        <h1>Help someone you love find their person.</h1>
        <p className="supporter-welcome-sub">
          You know them better than any app. Invite them, then suggest people from your own
          circle.
        </p>
      </div>

      <ol className="steps">
        {STEPS.map((step, i) => (
          <li key={step} className="step">
            <span className="step-num" aria-hidden="true">
              {i + 1}
            </span>
            <span className="step-text">{step}</span>
          </li>
        ))}
      </ol>

      <div className="supporter-welcome-actions">
        <PrimaryButton to="/c/profile">Get started</PrimaryButton>
      </div>
    </div>
  );
}
