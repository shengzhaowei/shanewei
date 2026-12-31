import { useEffect, useState } from 'react';

// 构建时还不知道容器多宽，先按正文栏的常见宽度画一张，图就在 HTML 里了。
const STATIC_WIDTH = 720;

// 跟随容器宽度重绘 SVG。宽度取整，避免亚像素抖动触发无限重绘。
export function useElementWidth(ref) {
  const [width, setWidth] = useState(STATIC_WIDTH);

  useEffect(() => {
    const element = ref.current;
    if (!element) return undefined;

    const apply = (next) => {
      const rounded = Math.round(next);
      if (!rounded) return;
      setWidth((prev) => (prev === rounded ? prev : rounded));
    };

    apply(element.clientWidth);
    if (typeof ResizeObserver === 'undefined') return undefined;

    const observer = new ResizeObserver((entries) => {
      apply(entries[0].contentRect.width);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref]);

  return width;
}

export function clampTipLeft(hostWidth, tipWidth, anchorX, gap = 12) {
  const maxLeft = Math.max(0, hostWidth - tipWidth);
  let left = anchorX + gap;
  if (left + tipWidth > hostWidth) left = anchorX - gap - tipWidth;
  return Math.max(0, Math.min(left, maxLeft));
}
