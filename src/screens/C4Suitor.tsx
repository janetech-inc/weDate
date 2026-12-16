import { Avatar, InfoCard, PrimaryButton, Wordmark } from '../components';
import { avatarColors } from '../data/sample';

/** C4 · Suitor invite landing */
export default function C4Suitor() {
  return (
    <div className="suitor">
      <header className="suitor-header">
        <Wordmark />
        <div className="suitor-inviter">
          <Avatar initial="L" color={avatarColors.blue} size={36} />
          <span className="suitor-inviter-label">Invited by Linda</span>
        </div>
      </header>

      <div className="suitor-copy">
        <h1>Linda thinks you might hit it off with someone she knows.</h1>
        <p className="suitor-sub">
          Make your own profile first, so any introduction goes both ways. Then you'll see who she
          has in mind.
        </p>
      </div>

      <InfoCard>
        <p>
          <strong>One person, not a feed.</strong> This is a personal suggestion, not a swipe deck.
        </p>
        <p>
          <strong>Private.</strong> Your profile is only shown to people your circle suggests.
        </p>
        <p>
          <strong>Your call.</strong> Say yes or no quietly. Linda is never told if you pass.
        </p>
      </InfoCard>

      <div className="suitor-actions">
        <PrimaryButton to="/a/photos">Create my profile</PrimaryButton>
        <span className="suitor-decline">Not for me</span>
      </div>
    </div>
  );
}
