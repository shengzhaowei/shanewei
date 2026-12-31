// 构建后处理图片：正文里的 PNG/JPG 换成同名 WebP，并补上宽高，避免图片加载时页面跳动。
// 原图照常发布，旧的图片网址不会失效。写文章时只管引用 PNG/JPG。
// 找不到的图片会从页面里去掉并在构建日志里警告，补上文件后自动恢复。
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const MAX_WIDTH = 1600; // 正文栏约 42rem，两倍屏也够用
const CACHE = path.resolve('node_modules/.cache/site-images');

const mapLimit = async (items, limit, run) => {
  const queue = [...items];
  await Promise.all(Array.from({ length: limit }, async () => {
    while (queue.length) await run(queue.shift());
  }));
};

export default function optimizeImages() {
  return {
    name: 'optimize-images',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        const files = (await fs.readdir(root, { recursive: true })).filter((file) => file.endsWith('.html'));
        const pages = await Promise.all(files.map(async (file) => [file, await fs.readFile(path.join(root, file), 'utf8')]));
        const tag = /<img\b[^>]*>/g;
        const source = /\ssrc="(\/[^"?]+\.(?:png|jpe?g|svg))"/;
        const used = new Set(pages.flatMap(([, html]) => (html.match(tag) || []).map((img) => img.match(source)?.[1]).filter(Boolean)));
        const info = new Map();
        const missing = [];
        await fs.mkdir(CACHE, { recursive: true });

        await mapLimit(used, 6, async (src) => {
          const input = await fs.readFile(path.join(root, src)).catch(() => null);
          if (!input) return missing.push(src);
          const { width, height } = await sharp(input).metadata();
          if (src.endsWith('.svg')) return info.set(src, { src, width, height });
          const cached = path.join(CACHE, `${createHash('sha1').update(input).digest('hex')}-${MAX_WIDTH}.webp`);
          const output = await fs.readFile(cached).catch(async () => {
            const webp = await sharp(input).resize({ width: MAX_WIDTH, withoutEnlargement: true }).webp({ quality: 82 }).toBuffer();
            await fs.writeFile(cached, webp);
            return webp;
          });
          const target = src.replace(/\.\w+$/, '.webp');
          await fs.writeFile(path.join(root, target), output);
          info.set(src, { src: target, width, height, before: input.length, after: output.length });
        });

        // React 会给每张图自动加一条指向原图的预加载，留着就会把原图和 WebP 各下载一遍
        const preload = /<link rel="preload" as="image"[^>]*>/g;
        await Promise.all(pages.map(async ([file, html]) => {
          let count = 0;
          const next = html.replace(preload, '').replace(tag, (img) => {
            const src = img.match(source)?.[1];
            if (missing.includes(src)) return '';
            const image = info.get(src);
            if (!image) return img;
            let out = img.replace(source, ` src="${image.src}"`);
            if (!/\swidth=/.test(out)) out = out.replace('<img', `<img width="${image.width}" height="${image.height}"`);
            // 页面第一张图立即加载，其余滚到附近再加载
            out = out.replace(/\sloading="\w+"/, '');
            if (count++) out = out.replace('<img', '<img loading="lazy"');
            return out;
          });
          if (next !== html) await fs.writeFile(path.join(root, file), next);
        }));

        if (missing.length) logger.warn(`${missing.length} 张图片不存在，页面里已去掉：\n  ${missing.sort().join('\n  ')}`);
        const sum = (key) => [...info.values()].reduce((total, image) => total + (image[key] || 0), 0) / 1e6;
        logger.info(`${info.size} 张图片：${sum('before').toFixed(1)} MB → ${sum('after').toFixed(1)} MB`);
      },
    },
  };
}
