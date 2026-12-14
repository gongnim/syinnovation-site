// Content-Security-Policy (user, 2026-12-11): the browser may load scripts, frames and data only from the places named
// here. GitHub Pages cannot send headers, so it goes into each built page as a <meta>, in place of the marker
// <meta name="csp"> in Base.astro. Inline scripts are allowed by their fingerprints, taken from the built page, so
// editing one needs nothing here. A new outside service (video host, form, font) has to be added below.
// A <meta> cannot stop other sites framing ours; that needs a real header.
import { createHash } from 'node:crypto';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Google Analytics also reports to google.com (and, with signals on, doubleclick); without them visits go missing unnoticed
const ga = 'https://*.google-analytics.com https://*.googletagmanager.com https://www.google.com https://www.google.co.kr https://*.g.doubleclick.net';

function policy(html) {
  const hashes = new Set();
  for (const [, attrs, body] of html.matchAll(/<script(?![^>]*\ssrc=)([^>]*)>([\s\S]*?)<\/script>/g)) {
    if (attrs.includes('application/ld+json')) continue; // data, never run
    // the browser reads CRLF as LF before it takes the fingerprint
    hashes.add(`'sha256-${createHash('sha256').update(body.replace(/\r\n?/g, '\n')).digest('base64')}'`);
  }
  return [
    "default-src 'self'",
    ["script-src 'self' https://*.googletagmanager.com", ...hashes].join(' '),
    // style attributes are used all over the pages, so inline styles stay allowed
    "style-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net https://fonts.googleapis.com",
    "font-src 'self' https://cdn.jsdelivr.net https://fonts.gstatic.com",
    `img-src 'self' data: https://i.ytimg.com ${ga}`,
    `connect-src 'self' https://api.web3forms.com https://*.analytics.google.com ${ga}`,
    'frame-src https://www.youtube-nocookie.com https://www.google.com',
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
  ].join('; ');
}

export default () => ({
  name: 'csp',
  hooks: {
    'astro:build:done': async ({ dir, logger }) => {
      const root = fileURLToPath(dir);
      let pages = 0;
      for (const name of await readdir(root, { recursive: true })) {
        if (!name.endsWith('.html')) continue;
        const file = join(root, name);
        const html = await readFile(file, 'utf8');
        if (!html.includes('<meta name="csp">')) continue;
        await writeFile(file, html.replace('<meta name="csp">', () => `<meta http-equiv="Content-Security-Policy" content="${policy(html)}">`));
        pages++;
      }
      if (!pages) throw new Error('no page carries <meta name="csp">: the policy was not added');
      logger.info(`Content-Security-Policy added to ${pages} pages`);
    },
  },
});
