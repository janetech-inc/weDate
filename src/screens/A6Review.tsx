import { Avatar, BackLink, PrimaryButton, ProgressBar } from '../components';
import { avatarColors } from '../data/sample';

const RECIPIENTS = [
  { initial: 'M', color: avatarColors.accent },
  { initial: 'S', color: avatarColors.rose },
  { initial: 'M', color: avatarColors.blue },
];

/** A6 · Review invite (visual only: nothing is sent) */
export default function A6Review() {
  return (
    <div className="review">
      <div className="review-top">
        <BackLink to="/a/pick" />
        <ProgressBar step={5} total={5} />
      </div>

      <div className="review-copy">
        <h1>Here's what they'll get</h1>
        <p className="review-sub">A text from you, with a private link. Nothing goes out until you tap send.</p>
      </div>

      <div className="review-recipients">
        <div className="review-stack" aria-hidden="true">
          {RECIPIENTS.map((r, i) => (
            <Avatar key={i} initial={r.initial} color={r.color} size={40} />
          ))}
        </div>
        <span className="review-names">Mom, Sarah, Mike</span>
      </div>

      <div className="review-card">
        <div className="review-label">Message preview</div>
        <p className="review-message">
          Mona is asking for your help finding someone special. She thinks you might know a person who'd be a great
          match for her.
        </p>
        <p className="review-message-muted">It's private: no public profiles, and nobody is told who you suggest.</p>
        <hr className="review-divider" />
        <div className="review-label">Your note</div>
        <p className="review-note">“You all know me best. Who comes to mind?”</p>
      </div>

      <div className="review-actions">
        <p className="review-helper">They can say no thanks. You won't be told who declined.</p>
        <PrimaryButton to="/a/sent">Send to 3 people</PrimaryButton>
      </div>
    </div>
  );
}
