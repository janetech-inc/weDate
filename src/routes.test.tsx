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

describe('A1 · Welcome', () => {
  it('shows the copy and routes both buttons', () => {
    const html = renderAt('/a/welcome');
    expect(html).toContain('Let the people who love you do the introducing.');
    expect(html).toContain('href="/a/photos"');
    expect(html).toContain('href="/c/welcome"');
    expect(html).toContain('>You</text>');
  });
});
