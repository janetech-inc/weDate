import { describe, expect, it } from 'vitest';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import App from './App';
import { screenRoutes } from './routes';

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

describe('C1 · Supporter welcome', () => {
  it('shows the copy, three steps and routes both links', () => {
    const html = renderAt('/c/welcome');
    expect(html).toContain('Help someone you love find their person.');
    expect(html).toContain('Make a quick supporter profile');
    expect(html).toContain('Invite your daughter, son, niece or friend');
    expect(html).toContain('Suggest people you know who might click');
    expect(html).toContain('href="/a/welcome"');
    expect(html).toContain('href="/c/profile"');
  });
});

describe('C2 · Supporter profile', () => {
  it('shows the copy, fields and routes back and continue', () => {
    const html = renderAt('/c/profile');
    expect(html).toContain('Tell us about you');
    expect(html).toContain(
      'People you suggest will see who is behind the introduction. Your photo is optional.',
    );
    expect(html).toContain('Add a photo (optional)');
    expect(html).toContain('First name');
    expect(html).toContain('value="Linda"');
    expect(html).toContain('What kind of person do you hope they meet?');
    expect(html).toContain('placeholder="Someone kind, curious, and good with my family…"');
    expect(html).toContain('aria-valuenow="1"');
    expect(html).toContain('aria-valuemax="3"');
    expect(html).toContain('href="/c/welcome"');
    expect(html).toContain('href="/c/invite"');
    expect(html).toContain('>Continue<');
  });
});

describe('C3 · Invite your single', () => {
  it('shows the copy, five radio contacts with Mona selected, and routes back and send', () => {
    const html = renderAt('/c/invite');
    expect(html).toContain('Who are you helping?');
    expect(html).toContain(
      'Choose one person from your contacts. We&#x27;ll send them a private invite from you.',
    );
    for (const name of ['Mona', 'Jake', 'Nina Alvarez', 'Tom Hughes', 'Rosa Lin']) {
      expect(html).toContain(name);
    }
    expect(html.match(/role="radio"/g)).toHaveLength(5);
    expect(html.match(/aria-checked="true"/g)).toHaveLength(1);
    expect(html).toContain(
      'Nothing about them is shown to anyone until they accept and choose who can see them.',
    );
    expect(html).toContain('aria-valuenow="2"');
    expect(html).toContain('aria-valuemax="3"');
    expect(html).toContain('href="/c/profile"');
    expect(html).toContain('href="/b/suggest"');
    expect(html).toMatch(/Send invite to (<!-- -->)?Mona/);
  });
});
