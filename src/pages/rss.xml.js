// RSS feed of 보안뉴스 and 보안사고 write-ups, for Naver Search Advisor (RSS submission), feed readers and other
// crawlers. Naver asks for the whole text with image links in the feed (user, 2026-12-08): each item carries our own
// page text in content:encoded and its picture as an <img> and an enclosure. Korean only; our own wording, never an
// article's sentences (the same text as the pages).
import fs from 'node:fs';
import path_ from 'node:path';
import { vulns, security, fmt, vulnTitle, vulnSummary, vulnDescription, howFor, howKeys, stepOf } from '../data/news';
import { lessonFor } from '../data/security-lessons';
import storiesJson from '../data/security-stories.json';

const stories = storiesJson;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const cdata = (html) => `<![CDATA[${html.replaceAll(']]>', ']]&gt;')}]]>`;
// YYYY-MM-DD or YYYY-MM -> noon KST that day, as an RFC 822 date
const rfc = (d) => new Date(`${d.length === 7 ? `${d}-01` : d}T12:00:00+09:00`).toUTCString();
const p = (list) => list.map((t) => `<p>${esc(t)}</p>`).join('');
const ul = (list) => `<ul>${list.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>`;
const src = (list) => `<ul>${list.map((o) => `<li><a href="${esc(o.url)}">${esc(o.name)}</a></li>`).join('')}</ul>`;
const MIME = { jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp' };

export function GET({ site }) {
  const abs = (path) => new URL(path, site).href;
  // a picture on our own site: its address, type and size (the size an enclosure needs); none when the file is missing
  const picture = (path) => {
    if (!path) return undefined;
    const file = path_.join(process.cwd(), 'public', path); // the build runs from the project folder
    if (!fs.existsSync(file)) return undefined;
    return { url: abs(path), type: MIME[path.split('.').pop().toLowerCase()] ?? 'image/jpeg', length: fs.statSync(file).size };
  };

  const vulnItem = (v) => {
    const img = v.youtube ? picture(`/images/news/shorts/${v.slug}.jpg`) : undefined;
    const steps = [...howKeys(v).flatMap((k) => howFor(k, 'ko').steps), ...(v.workaround ?? [])].map((s) => stepOf(s));
    const outlets = [{ name: v.source, url: v.url }, ...(v.sources ?? []).map((o) => ({ name: o.source, url: o.url }))];
    const html = [
      img ? `<p><img src="${img.url}" alt="${esc(vulnTitle(v, 'ko'))}" /></p>` : '',
      p(vulnSummary(v, 'ko')),
      steps.length ? `<h2>해결 방법</h2><ol>${steps.map((s) => `<li>${esc(s.t)}${s.code ? ` <code>${esc(s.code)}</code>` : ''}</li>`).join('')}</ol>` : '',
      v.youtube ? `<p>1분 영상으로 보기: <a href="https://www.youtube.com/shorts/${v.youtube}">YouTube Shorts</a></p>` : '',
      `<h2>원문 기사</h2>${src(outlets)}`,
      '<p>이 글은 위 보도와 공식 공지를 바탕으로 신영이노베이션이 직접 정리했습니다.</p>',
    ].join('');
    return { date: v.date, title: vulnTitle(v, 'ko'), link: abs(`/news/vulnerabilities/${v.slug}`), desc: vulnDescription(v, 'ko'), html, img };
  };

  const pressItem = (n) => {
    const s = stories[n.slug] ?? {};
    const lesson = lessonFor(n.type);
    const img = picture(n.image);
    const sources = s.sources?.length ? s.sources : [{ outlet: n.source, date: n.date, url: n.url }];
    const note = n.credit ? `사진은 Pexels의 자료 사진(${n.credit.name})으로, 실제 현장 사진이 아닙니다.` : n.image ? '이미지는 이해를 돕기 위해 만든 것으로, 실제 현장 사진이 아닙니다.' : '';
    const html = [
      img ? `<p><img src="${img.url}" alt="${esc(n.title)}" /></p>` : '',
      n.summary ? `<p><strong>${esc(n.summary)}</strong></p>` : '',
      `<h2>사고 개요</h2>${p(s.overview?.length ? s.overview : [n.summary ?? n.title])}`,
      s.timeline?.length ? `<h2>진행 경과</h2><ul>${s.timeline.map((t) => `<li>${esc(fmt(t.date))} ${esc(t.event)}</li>`).join('')}</ul>` : '',
      s.impact?.length ? `<h2>피해 규모</h2>${ul(s.impact)}` : '',
      s.cause?.length ? `<h2>알려진 원인</h2>${p(s.cause)}` : '',
      s.response?.length ? `<h2>회사와 당국의 대응</h2>${p(s.response)}` : '',
      `<h2>이런 사고를 줄이려면</h2><p>${esc(lesson.intro)}</p>${ul(lesson.checks)}`,
      `<h2>참고한 보도</h2>${src(sources.map((o) => ({ name: o.outlet, url: o.url })))}`,
      `<p>이 글은 위 보도에 나온 사실을 바탕으로 신영이노베이션이 직접 정리했습니다. ${esc(note)}</p>`,
    ].join('');
    return { date: n.date, title: n.title, link: abs(`/news/press/${n.slug}`), desc: n.summary ?? n.title, html, img };
  };

  const items = [
    ...vulns.map(vulnItem),
    ...security.filter((n) => n.slug && !n.youtube).map(pressItem),
  ]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 50);

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:dc="http://purl.org/dc/elements/1.1/">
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
<dc:creator>신영이노베이션</dc:creator>
<description>${esc(i.desc)}</description>
<content:encoded>${cdata(i.html)}</content:encoded>${i.img ? `
<enclosure url="${i.img.url}" length="${i.img.length}" type="${i.img.type}" />` : ''}
</item>`).join('\n')}
</channel>
</rss>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
