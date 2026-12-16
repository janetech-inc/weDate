import { describe, expect, it } from 'vitest';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import App from './App';
import { screenRoutes } from './routes';
import { inviteLabel } from './screens/B4Suggest';

const expectedPaths = [
  '/a/welcome',
  '/a/photos',
  '/a/privacy',
  '/a/contacts',
  '/a/pick',
  '/a/review',
  '/a/sent',
  '/b/text',
  '/b/landing',
  '/b/profile',
  '/b/suggest',
  '/b/sent',
  '/c/welcome',
  '/c/profile',
  '/c/invite',
  '/c/suitor',
];

function renderAt(path: string) {
  return renderToString(
    <StaticRouter location={path}>
      <App />
    </StaticRouter>,
  );
}

describe('route map', () => {
  it('registers all 16 screens with unique paths', () => {
    expect(screenRoutes.map((r) => r.path)).toEqual(expectedPaths);
    expect(new Set(screenRoutes.map((r) => r.id)).size).toBe(16);
  });

  it.each(screenRoutes.map((r) => [r.path, r.id] as const))('%s renders screen %s', (path, id) => {
    const html = renderAt(path);
    expect(html).toContain('phone-frame');
    expect(html).toContain(`data-screen="${id}"`);
  });
});

describe('B1 · text a supporter receives', () => {
  it('shows the SMS copy and links the card to /b/landing', () => {
    const html = renderAt('/b/text');
    expect(html).toContain('Text message · Today 4:12 PM');
    expect(html).toContain('Hi Linda, it&#x27;s weDate on behalf of your daughter Mona.');
    expect(html).toContain('Help Mona find her person');
    expect(html).toContain('wedate.app/h/k3x9 · private link');
    expect(html).toContain('href="/b/landing"');
    expect(html).toContain('Prototype: tap the link card');
  });
});

describe('B2 · invite landing', () => {
  it('shows the ask, the three reassurances and routes to /b/profile', () => {
    const html = renderAt('/b/landing');
    expect(html).toContain('From your daughter');
    expect(html).toContain('Mona is asking for your help.');
    expect(html).toContain('Private and quiet.');
    expect(html).toContain('You don&#x27;t need to be single.');
    expect(html).toContain('No pressure.');
    expect(html).toContain('href="/b/profile"');
    expect(html).toContain('I&#x27;ll help Mona');
    expect(html).toContain('Not right now');
    expect(html).not.toContain('coming in its card');
  });
});

describe('B3 · supporter profile (quick)', () => {
  it('shows the quick profile form and routes to /b/suggest', () => {
    const html = renderAt('/b/profile');
    expect(html).toContain('href="/b/landing"');
    expect(html).toContain('aria-valuenow="1"');
    expect(html).toContain('aria-valuemax="2"');
    expect(html).toContain('A quick profile');
    expect(html).toContain('About one minute.');
    expect(html).toContain('Add a photo (optional)');
    expect(html).toContain('value="Linda"');
    expect(html).toContain('How do you know Mona?');
    for (const r of ['Her mom', 'Sister', 'Friend', 'Family', 'Neighbour']) {
      expect(html).toContain(`>${r}</button>`);
    }
    expect(html.match(/aria-pressed="true"/g)).toHaveLength(1);
    expect(html).toMatch(/class="chip is-selected" aria-pressed="true">Her mom</);
    expect(html).toContain('Mona in a sentence');
    expect(html).toContain('href="/b/suggest"');
    expect(html).toContain('Continue');
    expect(html).not.toContain('coming in its card');
  });
});

describe('B4 · who comes to mind', () => {
  it('shows the copy, step 2 of 2, default selection and routes', () => {
    const html = renderAt('/b/suggest');
    expect(html).toContain('href="/b/profile"');
    expect(html).toContain('aria-valuenow="2"');
    expect(html).toContain('aria-valuemax="2"');
    expect(html).toContain('Who comes to mind?');
    expect(html).toContain('Pick single people you&#x27;d happily introduce.');
    expect(html).toContain('unless it&#x27;s a mutual yes.');
    for (const name of ['Daniel Okafor', 'Chris Walker', 'Anita Rao', 'Ben Fischer', 'Sam Torres', 'Elena Marks']) {
      expect(html).toContain(name);
    }
    for (const sub of ['Work', 'Church group', 'Neighbour', 'Book club']) {
      expect(html).toContain(sub);
    }
    expect((html.match(/role="checkbox"/g) ?? []).length).toBe(6);
    expect((html.match(/aria-checked="true"/g) ?? []).length).toBe(2);
    expect(html).toContain('href="/b/sent"');
    expect(html).toContain('Invite 2 people');
    expect(html).not.toContain('coming in its card');
  });

  it('labels the button for zero, one and many people', () => {
    expect(inviteLabel(0)).toBe('Skip for now');
    expect(inviteLabel(1)).toBe('Invite 1 person');
    expect(inviteLabel(2)).toBe('Invite 2 people');
    expect(inviteLabel(6)).toBe('Invite 6 people');
  });
});

describe('B5 · thank you (suggestions sent)', () => {
  it('shows the confirmation copy and routes to /c/suitor and /b/suggest', () => {
    const html = renderAt('/b/sent');
    expect(html).toContain('sent-check');
    expect(html).toContain('Thank you, Linda.');
    expect(html).toContain('Your suggestions have been sent a private invite.');
    expect(html).toContain('Mona isn&#x27;t told who you picked.');
    expect(html).toContain('info-card');
    expect(html).toContain('we&#x27;ll introduce them and show that you made the connection.');
    expect(html).toMatch(/class="btn btn-dark" href="\/c\/suitor">See what Daniel receives</);
    expect(html).toMatch(/class="text-link" href="\/b\/suggest">Suggest someone else</);
    expect(html).not.toContain('coming in its card');
  });
});
