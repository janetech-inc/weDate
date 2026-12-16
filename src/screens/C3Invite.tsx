import { useState } from 'react';
import { BackLink, ContactRow, InfoCard, PrimaryButton, ProgressBar } from '../components';
import { singleContacts, singleDefaultSelected } from '../data/sample';

/** C3 · Invite your single */
export default function C3Invite() {
  const [selected, setSelected] = useState<string>(singleDefaultSelected);
  const firstName = selected.split(' ')[0];

  return (
    <div className="profile">
      <div className="profile-top">
        <BackLink to="/c/profile" />
        <ProgressBar step={2} total={3} />
      </div>

      <div className="profile-copy">
        <h1>Who are you helping?</h1>
        <p className="profile-sub">
          Choose one person from your contacts. We'll send them a private invite from you.
        </p>
      </div>

      <div className="invite-list" role="radiogroup" aria-label="Who are you helping?">
        {singleContacts.map((c) => (
          <ContactRow
            key={c.name}
            name={c.name}
            sub={c.sub}
            color={c.color}
            mode="radio"
            selected={selected === c.name}
            onToggle={() => setSelected(c.name)}
          />
        ))}
      </div>

      <InfoCard>
        Nothing about them is shown to anyone until they accept and choose who can see them.
      </InfoCard>

      <div className="profile-actions">
        <PrimaryButton to="/b/suggest">Send invite to {firstName}</PrimaryButton>
      </div>
    </div>
  );
}
