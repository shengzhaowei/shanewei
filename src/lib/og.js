// 每页一张 1200×630 的分享图：海图底，加一张写着标题的图签。
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import satori from 'satori';
import sharp from 'sharp';
import { LAND, coast } from './coast';

const W = 1200;
const H = 630;
const INK = '#1d2430';
const MAGENTA = '#b3187c';

const ring = (seed, cx, cy, radius, swell = 1) => {
  const points = Array.from({ length: 96 }, (_, i) => {
    const angle = (i / 96) * Math.PI * 2;
    const r = radius * (1 + coast(seed, angle) * swell);
    return `${(cx + Math.cos(angle) * r).toFixed(1)},${(cy + Math.sin(angle) * r * 0.86).toFixed(1)}`;
  });
  return `M${points.join('L')}Z`;
};

const island = (seed, cx, cy, radius, levels) => {
  const sea = [1.95, 1.62].map((k) => `<path d="${ring(seed, cx, cy, radius * k)}" fill="none" stroke="#3f86a6" stroke-width="2"/>`);
  const shoal = [['#b9dcec', 1.36], ['#8ec8e4', 1.19]].map(([fill, k]) => `<path d="${ring(seed, cx, cy, radius * k)}" fill="${fill}"/>`);
  const land = Array.from({ length: levels }, (_, i) => {
    const r = radius * (1 - i * (0.86 / levels));
    const y = cy - i * 13;
    return `<path d="${ring(seed, cx + 5, y + 13, r)}" fill="#5b441633"/><path d="${ring(seed, cx, y, r)}" fill="${LAND[i]}" stroke="#5b4416" stroke-opacity=".5" stroke-width="1.5"/>`;
  });
  return [...sea, ...shoal, ...land].join('');
};

const lighthouse = (x, y) => `<g transform="translate(${x} ${y})"><path d="M-8 0L-5-44H5L8 0Z" fill="#fff" stroke="${INK}" stroke-width="1.5"/><path d="M-7-14L-6-26H6L7-14Z" fill="${MAGENTA}"/><path d="M-9-52L0-64L9-52Z" fill="${MAGENTA}"/><rect x="-5" y="-52" width="10" height="8" fill="#fff3b0"/></g>`;
const boat = `<g transform="translate(905 505) rotate(-7)" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"><ellipse cx="6" cy="34" rx="84" ry="14" fill="#1d243022" stroke="none"/><path d="M-78-22L-36 30H40L82-22L0-2Z" fill="#fff"/><path d="M-78-22L0-2L-36 30Z" fill="#dfe4e6"/><path d="M-38-12L0-84L0-2Z" fill="#e9edee"/><path d="M0-84L38-12L0-2Z" fill="#fff"/><path d="M0-84V-112L-30-102L0-94" fill="${MAGENTA}"/></g>`;

const art = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="#dcecef"/>
<g stroke="${INK}" stroke-opacity=".16" stroke-width="1.5">${[150, 450, 750, 1050].map((x) => `<path d="M${x} 0V${H}"/>`).join('')}${[110, 330, 550].map((y) => `<path d="M0 ${y}H${W}"/>`).join('')}</g>
${island(11, 1010, 215, 150, 6)}${island(58, 60, 640, 120, 4)}
${lighthouse(1000, 140)}${lighthouse(1090, 235)}${lighthouse(930, 262)}
<path d="M560 640C680 560 760 600 828 540" fill="none" stroke="${MAGENTA}" stroke-width="5" stroke-dasharray="22 14"/>${boat}</svg>`;

const file = (name) => readFile(path.resolve('src/assets/fonts', name));
let base;
let font;

const box = (style, children) => ({ type: 'div', props: { style: { display: 'flex', ...style }, children } });

export async function renderCard({ title, label }) {
  base ||= sharp(Buffer.from(art)).png().toBuffer();
  font ||= file('og-serif-900.ttf');
  const size = title.length <= 12 ? 72 : title.length <= 24 ? 58 : 46;
  const card = await satori(
    box({ width: W, height: H, padding: '64px 0 0 64px', fontFamily: 'Serif', color: INK }, [
      box({ flexDirection: 'column', alignSelf: 'flex-start', width: 700, padding: 6, border: `3px solid ${INK}`, background: '#fffef9' }, [
        box({ flexDirection: 'column', padding: '34px 40px 36px', border: `2px solid ${INK}` }, [
          box({ fontSize: 26, color: MAGENTA, marginBottom: 20 }, label),
          box({ fontSize: size, lineHeight: 1.28 }, title),
          box({ fontSize: 26, marginTop: 34 }, 'shane wei · shengzhaowei.me'),
        ]),
      ]),
    ]),
    {
      width: W,
      height: H,
      fonts: [{ name: 'Serif', data: await font, weight: 900 }],
      // 只有字体里没有的字才会走到这里
      loadAdditionalAsset: async (_, text) => {
        console.warn(`[分享图]「${title}」里的「${text}」不在 og-serif-900.ttf 里，会显示成方框，需要重新裁剪字体`);
        return [];
      },
    },
  );
  return sharp(await base).composite([{ input: Buffer.from(card) }]).png({ palette: true, quality: 90 }).toBuffer();
}
