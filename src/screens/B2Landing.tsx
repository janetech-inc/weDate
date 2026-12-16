import { Avatar, InfoCard, PrimaryButton, Wordmark } from '../components';

const POINTS = [
  {
    title: 'Private and quiet.',
    body: 'No public profiles, and no one is told who you suggest.',
  },
  {
    title: "You don't need to be single.",
    body: "You're here as a trusted supporter.",
  },
  {
    title: 'No pressure.',
    body: 'Mona is never told if you pass.',
  },
];

/** B2 · Invite landing (what a supporter sees after tapping the link) */
export default function B2Landing() {
  return (
    <div className="landing">
      <header className="landing-header">
        <Wordmark />
      </header>

      <div className="landing-from">
        <Avatar initial="M" size={44} />
        <span className="landing-from-caption">From your daughter</span>
      </div>

      <div className="landing-copy">
        <h1>Mona is asking for your help.</h1>
        <p className="landing-sub">
          She'd love a nudge from someone who knows her. If anyone you know comes to mind, you can
          suggest them in two minutes.
        </p>
      </div>

      <InfoCard>
        {POINTS.map((p) => (
          <p key={p.title}>
            <strong>{p.title}</strong> {p.body}
          </p>
        ))}
      </InfoCard>

      <div className="landing-actions">
        <PrimaryButton to="/b/profile">I'll help Mona</PrimaryButton>
        <span className="landing-decline">Not right now</span>
      </div>
    </div>
  );
}
