// RSS feed of 보안뉴스 and 보안사고 write-ups, for Naver Search Advisor (RSS submission), feed readers and other
// crawlers. Korean only; our own titles and summaries, never an article's sentences (same text as the pages).
import { vulns, security, vulnTitle, vulnDescription } from '../data/news';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// YYYY-MM-DD or YYYY-MM -> noon KST that day, as an RFC 822 date
const rfc = (d) => new Date(`${d.length === 7 ? `${d}-01` : d}T12:00:00+09:00`).toUTCString();

export function GET({ site }) {
  const abs = (p) => new URL(p, site).href;
  const items = [
    ...vulns.map((v) => ({ date: v.date, title: vulnTitle(v, 'ko'), link: abs(`/news/vulnerabilities/${v.slug}`), desc: vulnDescription(v, 'ko') })),
    ...security.filter((n) => n.slug && !n.youtube).map((n) => ({ date: n.date, title: n.title, link: abs(`/news/press/${n.slug}`), desc: n.summary ?? n.title })),
  ]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 50);
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>신영이노베이션 보안뉴스</title>
<link>${abs('/news')}</link>
<description>신영이노베이션이 정리한 보안 취약점 소식과 보안사고 분석</description>
<language>ko</language>
<atom:link href="${abs('/rss.xml')}" rel="self" type="application/rss+xml" />
${items.map((i) => `<item>
<title>${esc(i.title)}</title>
<link>${i.link}</link>
<guid isPermaLink="true">${i.link}</guid>
<pubDate>${rfc(i.date)}</pubDate>
<description>${esc(i.desc)}</description>
</item>`).join('\n')}
</channel>
</rss>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
