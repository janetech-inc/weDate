# weDate

Invite-flow clickable prototype: 16 mobile screens (390×844) in three flows.
Visuals only — no backend, auth, network calls or real contacts.

## Stack

React 18 + Vite + TypeScript + react-router. Chosen because the repo was empty and the
prototype is a set of routed static screens: Vite gives instant dev reloads, react-router
maps one URL per screen, and TypeScript keeps shared component props honest across cards.

## Commands

```bash
npm install
npm run dev      # http://localhost:5173 — `/` redirects to /a/welcome
npm run build    # type-check + production build into dist/
npm run preview  # serve dist/
npm test         # vitest: every route renders inside the phone frame
```

## Route map

| Flow | ID | Path | Screen |
| --- | --- | --- | --- |
| A · single-first | A1 | `/a/welcome` | Welcome |
| | A2 | `/a/photos` | Your photos |
| | A3 | `/a/privacy` | You stay in control |
| | A4 | `/a/contacts` | Contacts permission |
| | A5 | `/a/pick` | Pick your people |
| | A6 | `/a/review` | Review invite |
| | A7 | `/a/sent` | Your circle has been asked |
| B · supporter answers the ask | B1 | `/b/text` | The text a supporter receives |
| | B2 | `/b/landing` | Invite landing |
| | B3 | `/b/profile` | Supporter profile (quick) |
| | B4 | `/b/suggest` | Who comes to mind |
| | B5 | `/b/sent` | Thank you |
| C · supporter-first | C1 | `/c/welcome` | Supporter welcome |
| | C2 | `/c/profile` | Supporter profile |
| | C3 | `/c/invite` | Invite your single |
| | C4 | `/c/suitor` | Suitor invite landing |

Unbuilt screens render a placeholder ("A3 · coming in its card").

## Structure

```
src/
  main.tsx            BrowserRouter + global styles
  App.tsx             PhoneFrame + routes (each screen wrapped in data-screen="<ID>")
  routes.tsx          the 16-screen route table (id, path, title, component)
  routes.test.tsx     renders every route
  components/         shared UI (see below), re-exported from components/index.ts
  screens/            one file per screen: A1Welcome.tsx … C4Suitor.tsx
  data/sample.ts      invented sample names, contact lists and default selections
  styles/tokens.css   design tokens (CSS variables) + base type
  styles/components.css
```

## Conventions

- **Tokens** (CSS variables in `styles/tokens.css`): `--bg #F7F5F1`, `--ink #1C1B29`,
  `--accent #B0245A`, `--accent-tint #FBE7EF`, `--accent-dark #8E1C48`, `--card #FFFFFF`,
  `--border #E4E1DA`, `--muted #5E5B6C`, `--body-muted #4A4858`. Use the variables, not hex.
- **Fonts:** Inter for body, Space Grotesk for headings and the wordmark (Google Fonts, in `index.html`).
- **Shared components** (`import { … } from '../components'`):
  - `PhoneFrame` — 390×844 centered on desktop, full-bleed under 480px wide.
  - `PrimaryButton` (56px, 16px radius, accent), `OutlineButton`, `DarkButton` (ink, for
    confirmation screens), `TextLink`, `BackLink` — pass `to` to route, or `onClick`.
  - `ProgressBar({ step, total })`
  - `Avatar({ initial, color, size })`, `PersonSilhouette`
  - `ContactRow({ name, sub, selected, mode: 'check' | 'radio', onToggle })`
  - `Chip({ selected, onClick })`, `InfoCard`, `Wordmark`, `Placeholder`
- **Screens:** one default-exported component per file in `src/screens/`. Replace the
  placeholder body; the route is already registered. Keep state local (`useState`).
- **Sample data:** all names are invented and live in `src/data/sample.ts`.
- **Branches:** each card's work lives on `vibee/<cardId>` and its PR targets the base branch named on the card.
