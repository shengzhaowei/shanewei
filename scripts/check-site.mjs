// 检查 build/ 里的成品页面。先 npm run build，再 npm test。
import { promises as fs } from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = path.resolve('build');
const ORIGIN = 'https://shengzhaowei.me';
const problems = [];
const report = (where, message) => problems.push(`${where}  ${message}`);

const decode = (text) => text
  .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(code))
  .replace(/&#x([\da-f]+);/gi, (_, code) => String.fromCodePoint(parseInt(code, 16)))
  .replaceAll('&quot;', '"').replaceAll('&#39;', "'").replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&amp;', '&');
const attributes = (tag) => Object.fromEntries([...tag.matchAll(/\s([\w:-]+)(?:="([^"]*)")?/g)].map(([, name, value = '']) => [name, decode(value)]));

const files = (await fs.readdir(ROOT, { recursive: true, withFileTypes: true }).catch(() => {
  console.error('没有 build/，先运行 npm run build');
  process.exit(1);
})).filter((entry) => entry.isFile()).map((entry) => path.relative(ROOT, path.join(entry.parentPath, entry.name)).split(path.sep).join('/'));
const published = new Set(files.map((file) => `/${file}`));

const pages = new Map(await Promise.all(files.filter((file) => file.endsWith('.html')).map(async (file) => {
  const url = file === 'index.html' ? '/' : `/${file.replace(/\.html$/, '')}`;
  const html = await fs.readFile(path.join(ROOT, file), 'utf8');
  const markup = html.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/g, '');
  const tags = (name) => [...markup.matchAll(new RegExp(`<${name}\\b(?:"[^"]*"|[^">])*>`, 'g'))].map(([tag]) => attributes(tag));
  const meta = Object.fromEntries(tags('meta').map((tag) => [tag.name || tag.property, tag.content]));
  return [url, {
    html, tags, meta,
    title: decode(markup.match(/<title>([^<]*)/)?.[1] || ''),
    canonical: tags('link').find((tag) => tag.rel === 'canonical')?.href,
    ids: new Set([...markup.matchAll(/\sid="([^"]+)"/g)].map(([, id]) => decode(id))),
    indexable: !meta.robots?.includes('noindex'),
  }];
})));

const redirects = new Set((await fs.readFile(path.join(ROOT, '_redirects'), 'utf8')).split('\n').map((line) => line.split(/\s+/)[0]).filter(Boolean));

/* 每页的标题、描述、规范网址、结构化数据、链接和图片 */
const seen = { title: new Map(), description: new Map() };
let links = 0;
for (const [url, page] of pages) {
  if (!page.title) report(url, '没有标题');
  if (!page.meta.description) report(url, '没有描述');
  if ((page.html.match(/<h1\b/g) || []).length !== 1) report(url, 'h1 不是正好一个');

  if (page.indexable) {
    const self = url === '/' ? `${ORIGIN}/` : ORIGIN + url;
    if (page.canonical !== self) report(url, `canonical 应为 ${self}，实际 ${page.canonical}`);
    if (page.meta['og:url'] !== self) report(url, `og:url 应为 ${self}`);
    for (const [key, value] of [['title', page.title], ['description', page.meta.description]]) {
      if (seen[key].has(value)) report(url, `${key} 与 ${seen[key].get(value)} 重复`);
      seen[key].set(value, url);
    }
    const blocks = [...page.html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
    if (!blocks.length) report(url, '没有结构化数据');
    for (const [, json] of blocks) {
      try {
        if (!JSON.parse(json)['@graph'].length) report(url, '结构化数据为空');
      } catch (error) {
        report(url, `结构化数据无法解析：${error.message}`);
      }
    }
  }

  for (const { href } of page.tags('a')) {
    if (!href) { report(url, '有链接缺少 href'); continue; }
    const target = new URL(href, ORIGIN + url);
    if (target.origin !== ORIGIN) continue;
    links += 1;
    const pathname = decodeURIComponent(target.pathname);
    if (published.has(pathname) || redirects.has(pathname)) continue;
    const destination = pages.get(pathname);
    if (!destination) report(url, `站内链接失效：${href}`);
    else if (target.hash && !destination.ids.has(decodeURIComponent(target.hash.slice(1)))) report(url, `锚点不存在：${href}`);
  }
  for (const image of page.tags('img')) {
    if (image.src?.startsWith('/') && !published.has(decodeURIComponent(image.src))) report(url, `图片不存在：${image.src}`);
    if (image.alt === undefined) report(url, `图片没有 alt：${image.src}`);
    if (image.src?.startsWith('/') && !(image.width && image.height)) report(url, `图片没有宽高：${image.src}`);
  }
}

/* 分享图：存在，且是 1200×630 */
await Promise.all([...pages].filter(([, page]) => page.indexable).map(async ([url, page]) => {
  const image = page.meta['og:image']?.replace(ORIGIN, '');
  if (!published.has(image)) return report(url, `分享图不存在：${image}`);
  const { width, height } = await sharp(path.join(ROOT, image)).metadata();
  if (width !== 1200 || height !== 630) report(url, `分享图尺寸是 ${width}×${height}`);
}));

/* sitemap 必须和可收录页面完全一致 */
const sitemap = await fs.readFile(path.join(ROOT, 'sitemap.xml'), 'utf8');
if ((sitemap.match(/<(loc|lastmod|url|urlset)\b/g) || []).length !== (sitemap.match(/<\/(loc|lastmod|url|urlset)>/g) || []).length) report('/sitemap.xml', '标签没有成对闭合');
const listed = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, loc]) => new URL(loc).pathname);
if (new Set(listed).size !== listed.length) report('/sitemap.xml', '有重复网址');
for (const url of listed) if (!pages.get(url)?.indexable) report('/sitemap.xml', `收录了不存在或不可收录的 ${url}`);
for (const [url, page] of pages) if (page.indexable && !listed.includes(url)) report('/sitemap.xml', `漏了 ${url}`);

if (problems.length) {
  console.error(`${problems.length} 个问题：\n${problems.sort().join('\n')}`);
  process.exit(1);
}
console.log(`通过：${pages.size} 个页面，${links} 条站内链接，${listed.length} 个收录网址。`);
