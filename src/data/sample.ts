/**
 * Invented sample people for the prototype. None of these are real contacts.
 * Screens import from here so names stay consistent across flows.
 */

export type SampleContact = {
  name: string;
  sub: string;
  color: string;
};

/** Pastel/brand colors for avatars. */
export const avatarColors = {
  accent: '#B0245A',
  blue: '#3C6FD8',
  teal: '#2E9C8F',
  amber: '#D9902B',
  violet: '#7C5CC4',
  slate: '#5E5B6C',
  rose: '#D4567E',
} as const;

/** The single in every flow. */
export const single = { name: 'Mona', initial: 'M' } as const;

/** The supporter (Mona's mom) in flows B and C. */
export const supporter = { name: 'Linda', initial: 'L', relation: 'Her mom' } as const;

/** A5 · Mona picks supporters. Mom, Sarah and Mike start selected. */
export const supporterContacts: SampleContact[] = [
  { name: 'Mom', sub: 'Mobile', color: avatarColors.accent },
  { name: 'Sarah (sister)', sub: 'Mobile', color: avatarColors.rose },
  { name: 'Aunt Carol', sub: 'Home', color: avatarColors.amber },
  { name: 'Mike Reyes', sub: 'College roommate', color: avatarColors.blue },
  { name: 'Priya Nair', sub: 'Work', color: avatarColors.teal },
  { name: 'Dev Patel', sub: 'Mobile', color: avatarColors.violet },
  { name: 'Jordan Kim', sub: 'Neighbour', color: avatarColors.slate },
];
export const supporterDefaultSelected = ['Mom', 'Sarah (sister)', 'Mike Reyes'];

/** B4 · Linda suggests people. Daniel and Anita start selected. */
export const suggestionContacts: SampleContact[] = [
  { name: 'Daniel Okafor', sub: 'Mobile', color: avatarColors.blue },
  { name: 'Chris Walker', sub: 'Work', color: avatarColors.slate },
  { name: 'Anita Rao', sub: 'Mobile', color: avatarColors.teal },
  { name: 'Ben Fischer', sub: 'Church group', color: avatarColors.amber },
  { name: 'Sam Torres', sub: 'Neighbour', color: avatarColors.violet },
  { name: 'Elena Marks', sub: 'Book club', color: avatarColors.rose },
];
export const suggestionDefaultSelected = ['Daniel Okafor', 'Anita Rao'];

/** C3 · Linda chooses who she's helping. Mona starts selected. */
export const singleContacts: SampleContact[] = [
  { name: 'Mona', sub: 'Daughter', color: avatarColors.accent },
  { name: 'Jake', sub: 'Nephew', color: avatarColors.blue },
  { name: 'Nina Alvarez', sub: "Neighbour's daughter", color: avatarColors.teal },
  { name: 'Tom Hughes', sub: 'Friend', color: avatarColors.amber },
  { name: 'Rosa Lin', sub: 'Work', color: avatarColors.violet },
];
export const singleDefaultSelected = 'Mona';

/** B3 · relationship chips. */
export const relationChips = ['Her mom', 'Sister', 'Friend', 'Family', 'Neighbour'];
