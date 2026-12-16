import { useState } from 'react';
import { BackLink, ContactRow, PrimaryButton, ProgressBar } from '../components';
import { supporterContacts, supporterDefaultSelected } from '../data/sample';

function SearchIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="2" />
      <path d="M16 16l4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

/** A5 · Pick your people (hard-coded contacts; search is visual only) */
export default function A5Pick() {
  const [selected, setSelected] = useState<string[]>(supporterDefaultSelected);

  const toggle = (name: string) =>
    setSelected((prev) => (prev.includes(name) ? prev.filter((n) => n !== name) : [...prev, name]));

  const count = selected.length;

  return (
    <div className="pick">
      <div className="pick-top">
        <BackLink to="/a/contacts" />
        <ProgressBar step={4} total={5} />
      </div>

      <div className="pick-copy">
        <h1>Pick your people</h1>
        <p className="pick-sub">Choose the ones you trust to think of you. Start with two or three.</p>
      </div>

      <div className="pick-search" aria-hidden="true">
        <SearchIcon />
        <span>Search contacts</span>
      </div>

      <div className="pick-list" role="group" aria-label="Contacts">
        {supporterContacts.map((c) => (
          <ContactRow
            key={c.name}
            name={c.name}
            sub={c.sub}
            color={c.color}
            mode="check"
            selected={selected.includes(c.name)}
            onToggle={() => toggle(c.name)}
          />
        ))}
      </div>

      <div className="pick-footer">
        <p className="pick-count" aria-live="polite">
          {count} {count === 1 ? 'person' : 'people'} selected
        </p>
        <PrimaryButton to="/a/review">Review invites</PrimaryButton>
      </div>
    </div>
  );
}
