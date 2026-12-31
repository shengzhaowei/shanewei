import { POSTS, directoryOf } from '../lib/posts';
import { SITE, absolute } from '../lib/site';

const escape = (text) => text.replace(/[<>&'"]/g, (char) => `&#${char.charCodeAt(0)};`);
const date = (day) => new Date(`${day}T08:00:00+08:00`).toUTCString();

export const GET = () => new Response(`<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>shane wei 的原创专栏</title>
    <link>${SITE.url}/posts</link>
    <description>${escape(SITE.description)}</description>
    <language>${SITE.lang}</language>
    <lastBuildDate>${date(POSTS[0].dateTime)}</lastBuildDate>
    <atom:link href="${SITE.url}/rss.xml" rel="self" type="application/rss+xml" />
${POSTS.map((post) => `    <item>
      <title>${escape(post.title)}</title>
      <link>${absolute(post.path)}</link>
      <guid isPermaLink="true">${absolute(post.path)}</guid>
      <pubDate>${date(post.dateTime)}</pubDate>
      <category>${escape(directoryOf(post).name)}</category>
      <description>${escape(post.metaDescription)}</description>
    </item>`).join('\n')}
  </channel>
</rss>
`, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
