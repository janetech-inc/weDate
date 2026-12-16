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

describe('A2 · Your photos', () => {
  it('shows the copy, 2/5 starting count and routes', () => {
    const html = renderAt('/a/photos');
    expect(html).toContain('Show your real self');
    expect(html).toContain('href="/a/welcome"');
    expect(html).toContain('href="/a/privacy"');
    expect(html).toContain('aria-valuenow="1"');
    expect((html.match(/class="photo-tile is-filled"/g) ?? []).length).toBe(2);
    expect((html.match(/<button[^>]*class="photo-tile/g) ?? []).length).toBe(5);
    expect(html).toMatch(/2<!-- -->\/<!-- -->5/);
  });
});

describe('A3 · You stay in control', () => {
  it('shows the copy, step 2 progress and routes', () => {
    const html = renderAt('/a/privacy');
    expect(html).toContain('You stay in control');
    expect(html).toContain('Small thumbnail and first name only');
    expect(html).toContain('href="/a/photos"');
    expect(html).toContain('href="/a/contacts"');
    expect(html).toContain('Sounds good');
    expect(html).toContain('aria-valuenow="2"');
    expect((html.match(/class="privacy-item"/g) ?? []).length).toBe(4);
  });
});

describe('A4 · Contacts permission', () => {
  it('shows the copy, step 3 progress and routes', () => {
    const html = renderAt('/a/contacts');
    expect(html).toContain('Who should help you find your person?');
    expect(html).toContain('Nobody is messaged automatically.');
    expect(html).toContain('We don&#x27;t keep your address book.');
    expect(html).toContain('href="/a/privacy"');
    expect(html).toContain('Choose from my contacts');
    expect(html).toContain('I&#x27;ll type a name or number instead');
    expect((html.match(/href="\/a\/pick"/g) ?? []).length).toBe(2);
    expect(html).toContain('aria-valuenow="3"');
  });
});

describe('A5 · Pick your people', () => {
  it('shows the copy, step 4 progress, default selection and routes', () => {
    const html = renderAt('/a/pick');
    expect(html).toContain('Pick your people');
    expect(html).toContain('Choose the ones you trust to think of you. Start with two or three.');
    expect(html).toContain('Search contacts');
    expect(html).toContain('href="/a/contacts"');
    expect(html).toContain('href="/a/review"');
    expect(html).toContain('Review invites');
    expect(html).toContain('aria-valuenow="4"');
    for (const name of ['Mom', 'Sarah (sister)', 'Aunt Carol', 'Mike Reyes', 'Priya Nair', 'Dev Patel', 'Jordan Kim']) {
      expect(html).toContain(name);
    }
    expect((html.match(/role="checkbox"/g) ?? []).length).toBe(7);
    expect((html.match(/aria-checked="true"/g) ?? []).length).toBe(3);
    expect(html).toMatch(/3<!-- --> <!-- -->people<!-- --> selected/);
  });
});

describe('A6 · Review invite', () => {
  it('shows the copy, step 5 progress, preview card and routes', () => {
    const html = renderAt('/a/review');
    expect(html).toContain('Here&#x27;s what they&#x27;ll get');
    expect(html).toContain('A text from you, with a private link. Nothing goes out until you tap send.');
    expect(html).toContain('Mom, Sarah, Mike');
    expect(html).toContain('Message preview');
    expect(html).toContain('Mona is asking for your help finding someone special.');
    expect(html).toContain('nobody is told who you suggest.');
    expect(html).toContain('Your note');
    expect(html).toContain('“You all know me best. Who comes to mind?”');
    expect(html).toContain('They can say no thanks. You won&#x27;t be told who declined.');
    expect(html).toContain('href="/a/pick"');
    expect(html).toContain('href="/a/sent"');
    expect(html).toContain('Send to 3 people');
    expect(html).toContain('aria-valuenow="5"');
    expect((html.match(/class="avatar"/g) ?? []).length).toBe(3);
  });
});

describe('A7 · Your circle has been asked', () => {
  it('shows the copy, three steps and routes both links', () => {
    const html = renderAt('/a/sent');
    expect(html).toContain('Your circle has been asked.');
    expect(html).toContain('Now we wait for them to think of someone.');
    expect(html).toContain('We&#x27;ll tell you quietly when a first introduction is ready.');
    expect(html).toContain('Mom, Sarah and Mike get your text.');
    expect(html).toContain('They suggest people they know, privately.');
    expect(html).toContain('No like counts, no “who viewed you.”');
    expect((html.match(/class="sent-step"/g) ?? []).length).toBe(3);
    expect(html).toContain('class="btn btn-dark" href="/b/text"');
    expect(html).toContain('See what Mom receives');
    expect(html).toContain('href="/a/welcome"');
    expect(html).toContain('Restart prototype');
  });
});
