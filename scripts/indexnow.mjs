// Tells search engines that use IndexNow (Bing, Naver, Yandex, Seznam) which pages are new or changed, right after a
// deploy (user, 2026-12-08). It compares the sitemap just built (dist/sitemap-0.xml) with the one that was live before
// the deploy (old-sitemap.xml, saved by the workflow): a page is sent when it is new or its lastmod changed.
// usage: node scripts/indexnow.mjs [--all] [--dry]   (--all: every page in the sitemap, for the first run)
// The key is also served as a file at https://syinnovation.net/<key>.txt, which is how the engines check it is ours.
import fs from 'node:fs';

const KEY = '5ea980401d4c8aab81b415f6e8958db5';
const HOST = 'syinnovation.net';
const all = process.argv.includes('--all');
const dry = process.argv.includes('--dry');

const entries = (file) => {
  if (!fs.existsSync(file)) return new Map();
  const xml = fs.readFileSync(file, 'utf8');
  return new Map([...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(([, b]) => [b.match(/<loc>([^<]+)<\/loc>/)?.[1], b.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1] ?? '']).filter(([u]) => u));
};
const now = entries('dist/sitemap-0.xml');
const before = entries('old-sitemap.xml');
const urls = [...now].filter(([u, m]) => all || !before.has(u) || before.get(u) !== m).map(([u]) => u);
console.log(`${urls.length} of ${now.size} pages are new or changed`);
if (!urls.length || dry) { urls.slice(0, 10).forEach((u) => console.log(' ', u)); process.exit(0); }

for (let i = 0; i < urls.length; i += 500) {
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: urls.slice(i, i + 500) }),
  });
  console.log('IndexNow answered', res.status, await res.text().then((t) => t.slice(0, 200)));
  if (res.status >= 400) process.exitCode = 1; // 200 and 202 are fine
}
