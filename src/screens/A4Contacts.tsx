import { BackLink, InfoCard, PrimaryButton, ProgressBar, TextLink } from '../components';

function ContactCardIcon() {
  return (
    <svg width="30" height="30" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="4.5" width="18" height="15" rx="3" stroke="currentColor" strokeWidth="1.9" />
      <circle cx="9" cy="10.5" r="2.3" stroke="currentColor" strokeWidth="1.9" />
      <path
        d="M5.6 16.2c.6-1.6 1.9-2.4 3.4-2.4s2.8.8 3.4 2.4"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <path d="M14.5 9.5h3.5M14.5 13h3.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
    </svg>
  );
}

/** A4 · Contacts permission (priming only — no real contacts access) */
export default function A4Contacts() {
  return (
    <div className="contacts">
      <div className="contacts-top">
        <BackLink to="/a/privacy" />
        <ProgressBar step={3} total={5} />
      </div>

      <div className="contacts-tile">
        <ContactCardIcon />
      </div>

      <div className="contacts-copy">
        <h1>Who should help you find your person?</h1>
        <p className="contacts-sub">
          Pick the people who know you best from your contacts: Mom, your sister, a close friend.
        </p>
      </div>

      <InfoCard>
        <p>
          <strong>Nobody is messaged automatically.</strong> You review and approve each invite.
        </p>
        <p>
          <strong>We don't keep your address book.</strong> Contacts are only used to let you
          choose.
        </p>
      </InfoCard>

      <div className="contacts-actions">
        <PrimaryButton to="/a/pick">Choose from my contacts</PrimaryButton>
        <TextLink to="/a/pick">I'll type a name or number instead</TextLink>
      </div>
    </div>
  );
}
