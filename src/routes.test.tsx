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
