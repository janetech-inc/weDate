import { OutlineButton, PrimaryButton, Wordmark } from '../components';

/** Six pastel "people" orbiting the accent "You" circle. */
const ORBIT = [
  { x: 160, y: 34, r: 24, fill: '#F6D6C8' },
  { x: 268, y: 86, r: 20, fill: '#D9E7D3' },
  { x: 262, y: 196, r: 24, fill: '#D6E2F3' },
  { x: 160, y: 246, r: 20, fill: '#EBDDF3' },
  { x: 56, y: 196, r: 22, fill: '#F7E7BF' },
  { x: 54, y: 86, r: 22, fill: '#FBE7EF' },
];
const CENTER = { x: 160, y: 140, r: 46 };

function CircleIllustration() {
  return (
    <svg
      className="welcome-illustration"
      viewBox="0 0 320 280"
      width="100%"
      role="img"
      aria-label="You, surrounded by six people who know you"
    >
      {ORBIT.map((p, i) => (
        <line
          key={`l${i}`}
          x1={CENTER.x}
          y1={CENTER.y}
          x2={p.x}
          y2={p.y}
          stroke="var(--border)"
          strokeWidth="1.5"
        />
      ))}
      {ORBIT.map((p, i) => (
        <circle key={`c${i}`} cx={p.x} cy={p.y} r={p.r} fill={p.fill} />
      ))}
      <circle cx={CENTER.x} cy={CENTER.y} r={CENTER.r} fill="var(--accent)" />
      <text
        x={CENTER.x}
        y={CENTER.y}
        textAnchor="middle"
        dominantBaseline="central"
        fill="#fff"
        fontFamily="var(--font-heading)"
        fontWeight="700"
        fontSize="20"
      >
        You
      </text>
    </svg>
  );
}

/** A1 · Welcome */
export default function A1Welcome() {
  return (
    <div className="welcome">
      <header className="welcome-header">
        <Wordmark />
      </header>

      <div className="welcome-art">
        <CircleIllustration />
      </div>

      <div className="welcome-copy">
        <h1>Let the people who love you do the introducing.</h1>
        <p className="welcome-sub">
          No strangers and no endless swiping. Friends and family suggest people they actually know.
        </p>
      </div>

      <div className="welcome-actions">
        <PrimaryButton to="/a/photos">I'm looking to meet someone</PrimaryButton>
        <OutlineButton to="/c/welcome">I want to help someone I love</OutlineButton>
      </div>
    </div>
  );
}
