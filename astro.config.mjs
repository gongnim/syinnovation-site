import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import csp from './csp.mjs';
import { readFileSync } from 'node:fs';

// news dates for the sitemap's lastmod (the same JSON files the pages are built from)
const json = (f) => JSON.parse(readFileSync(new URL(f, import.meta.url), 'utf8'));
const vulns = json('./src/data/vuln-news.json').filter((v) => !v.hidden);
const press = json('./src/data/security-news.json').filter((n) => !n.hidden && n.slug);
const day = (d) => (d.length === 7 ? d + '-01' : d);
const newest = [...vulns, ...press].map((n) => day(n.date)).sort().at(-1);
const bySlug = new Map([...vulns.map((v) => ['/news/vulnerabilities/' + v.slug, day(v.date)]), ...press.map((n) => ['/news/press/' + n.slug, day(n.date)])]);
function lastmodOf(url) {
  const path = new URL(url).pathname.replace(/^\/en(?=\/|$)/, '').replace(/\/$/, '') || '/';
  if (bySlug.has(path)) return bySlug.get(path);
  if (path === '/' || path === '/news' || path === '/news/vulnerabilities' || path === '/news/press') return newest;
  return undefined;
}

export default defineConfig({
  // the live address (www.syinnovation.net already redirects here); canonical links, hreflang and the sitemap use it
  site: 'https://syinnovation.net',
  // one address per page, without the trailing slash, as every link on the site is written (vercel.json matches)
  trailingSlash: 'never',
  // consulting.html, not consulting/index.html: GitHub Pages (syinnovation.net, user 2026-11-17) serves /consulting from
  // the .html file as it is, but sends a folder to /consulting/; vercel.json's cleanUrls does the same on Vercel
  build: { format: 'file' },
  // the consulting page moved when 'AI컨설팅' became 'IT 컨설팅·개발'; old links still land on it. The -ko pages are the
  // old site's Korean addresses (index-ko.html etc.); its English privacy.html and terms.html now open the Korean ones
  redirects: { '/ai-consulting': '/consulting', '/index-ko': '/', '/privacy-ko': '/privacy', '/terms-ko': '/terms' },
  // the dev toolbar's floating badge read as a "ChatGPT mark" in the review meeting (2026-11-16); it only ever showed on the dev server
  devToolbar: { enabled: false },
  integrations: [
    csp(),
    // sitemap-index.xml with each page's Korean and English addresses side by side; redirect stubs and 404 left out
    sitemap({
      i18n: { defaultLocale: 'ko', locales: { ko: 'ko', en: 'en' } },
      filter: (page) => !/\/(ai-consulting|index-ko|privacy-ko|terms-ko|404)$/.test(page.replace(/\/$/, '')),
      // lastmod only where we know it: news pages carry their own date, the news lists and the home page the newest news date
      serialize: (item) => { const d = lastmodOf(item.url); return d ? { ...item, lastmod: d } : item; },
    }),
  ],
});
