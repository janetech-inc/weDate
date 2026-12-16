import { useState } from 'react';
import { BackLink, ContactRow, PrimaryButton, ProgressBar } from '../components';
import { suggestionContacts, suggestionDefaultSelected } from '../data/sample';

/** Button label for the number of people picked. */
export function inviteLabel(count: number): string {
  if (count === 0) return 'Skip for now';
  if (count === 1) return 'Invite 1 person';
  return `Invite ${count} people`;
}

/** B4 · Who comes to mind (hard-coded sample people; no real contacts) */
export default function B4Suggest() {
  const [selected, setSelected] = useState<string[]>(suggestionDefaultSelected);

  const toggle = (name: string) =>
    setSelected((prev) => (prev.includes(name) ? prev.filter((n) => n !== name) : [...prev, name]));

  return (
    <div className="suggest">
      <div className="suggest-top">
        <BackLink to="/b/profile" />
        <ProgressBar step={2} total={2} />
      </div>

      <div className="suggest-copy">
        <h1>Who comes to mind?</h1>
        <p className="suggest-sub">
          Pick single people you'd happily introduce. They get a private invite and are never told
          who it's for unless it's a mutual yes.
        </p>
      </div>

      <div className="suggest-list" role="group" aria-label="People to invite">
        {suggestionContacts.map((c) => (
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

      <div className="suggest-footer">
        <PrimaryButton to="/b/sent">{inviteLabel(selected.length)}</PrimaryButton>
      </div>
    </div>
  );
}
