import type { ComponentType } from 'react';
import A1Welcome from './screens/A1Welcome';
import A2Photos from './screens/A2Photos';
import A3Privacy from './screens/A3Privacy';
import A4Contacts from './screens/A4Contacts';
import A5Pick from './screens/A5Pick';
import A6Review from './screens/A6Review';
import A7Sent from './screens/A7Sent';
import B1Text from './screens/B1Text';
import B2Landing from './screens/B2Landing';
import B3Profile from './screens/B3Profile';
import B4Suggest from './screens/B4Suggest';
import B5Sent from './screens/B5Sent';
import C1Welcome from './screens/C1Welcome';
import C2Profile from './screens/C2Profile';
import C3Invite from './screens/C3Invite';
import C4Suitor from './screens/C4Suitor';

export type ScreenRoute = {
  id: string;
  path: string;
  title: string;
  Component: ComponentType;
};

/**
 * Every screen in the invite-flow prototype.
 * A = single-first, B = a supporter answers the ask, C = supporter-first.
 */
export const screenRoutes: ScreenRoute[] = [
  { id: 'A1', path: '/a/welcome', title: 'Welcome', Component: A1Welcome },
  { id: 'A2', path: '/a/photos', title: 'Your photos', Component: A2Photos },
  { id: 'A3', path: '/a/privacy', title: 'You stay in control', Component: A3Privacy },
  { id: 'A4', path: '/a/contacts', title: 'Contacts permission', Component: A4Contacts },
  { id: 'A5', path: '/a/pick', title: 'Pick your people', Component: A5Pick },
  { id: 'A6', path: '/a/review', title: 'Review invite', Component: A6Review },
  { id: 'A7', path: '/a/sent', title: 'Your circle has been asked', Component: A7Sent },
  { id: 'B1', path: '/b/text', title: 'The text a supporter receives', Component: B1Text },
  { id: 'B2', path: '/b/landing', title: 'Invite landing', Component: B2Landing },
  { id: 'B3', path: '/b/profile', title: 'Supporter profile (quick)', Component: B3Profile },
  { id: 'B4', path: '/b/suggest', title: 'Who comes to mind', Component: B4Suggest },
  { id: 'B5', path: '/b/sent', title: 'Thank you', Component: B5Sent },
  { id: 'C1', path: '/c/welcome', title: 'Supporter welcome', Component: C1Welcome },
  { id: 'C2', path: '/c/profile', title: 'Supporter profile', Component: C2Profile },
  { id: 'C3', path: '/c/invite', title: 'Invite your single', Component: C3Invite },
  { id: 'C4', path: '/c/suitor', title: 'Suitor invite landing', Component: C4Suitor },
];
