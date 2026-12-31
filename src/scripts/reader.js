// 阅读页的全部交互。文章页、手册、电子书共用，不依赖任何框架。
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const root = document.documentElement;
const store = {
  get(key) {
    try { return localStorage.getItem(key); } catch { return null; }
  },
  set(key, value) {
    try { localStorage.setItem(key, value); } catch { /* 隐私模式下无法存储时忽略 */ }
  },
};

/* 主题 */
const paintTheme = () => {
  const dark = root.dataset.theme === 'dark';
  $('meta[name="theme-color"]')?.setAttribute('content', dark ? '#1c1a17' : '#fffdf8');
  $$('[data-theme-toggle]').forEach((button) => {
    const label = dark ? '切换到浅色模式' : '切换到深色模式';
    button.setAttribute('aria-label', label);
    button.title = label;
  });
};
$$('[data-theme-toggle]').forEach((button) => button.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  store.set('theme', root.dataset.theme);
  paintTheme();
}));
paintTheme();

/* 滚动：进度条、页眉底色、回到顶部、目录高亮 */
const bars = $$('[data-progress]');
const header = $('[data-site-header]');
const toTop = $('[data-to-top]');
const spies = $$('[data-spy]').map((list) => $$(':scope > li', list).map((item) => {
  const link = $(':scope > a', item);
  return { item, link, target: document.getElementById(decodeURIComponent(link.hash.slice(1))) };
}));

const onFrame = () => {
  const max = root.scrollHeight - innerHeight;
  const progress = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
  bars.forEach((bar) => { bar.style.transform = `scaleX(${progress})`; });
  header?.classList.toggle('is-scrolled', scrollY > 8);
  if (toTop) {
    toTop.classList.toggle('is-visible', scrollY > 480);
    toTop.tabIndex = scrollY > 480 ? 0 : -1;
  }
  // 触发线取视口中心，靠后的短章节也能被高亮；滚到页底时高亮最后一节。
  const atBottom = innerHeight + scrollY >= root.scrollHeight - 4;
  spies.forEach((entries) => {
    let current = entries[0];
    entries.forEach((entry) => {
      if (entry.target && entry.target.getBoundingClientRect().top <= innerHeight / 2) current = entry;
    });
    if (atBottom) current = entries[entries.length - 1];
    entries.forEach((entry) => {
      const active = entry === current;
      entry.item.classList.toggle('is-open', active);
      entry.link.classList.toggle('is-active', active);
      if (active) entry.link.setAttribute('aria-current', 'location');
      else entry.link.removeAttribute('aria-current');
    });
  });
};
let frame = 0;
const schedule = () => {
  if (!frame) frame = requestAnimationFrame(() => { frame = 0; onFrame(); });
};
addEventListener('scroll', schedule, { passive: true });
addEventListener('resize', schedule);
onFrame();
toTop?.addEventListener('click', () => scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' }));

/* 可收起的大纲，状态记到 localStorage */
$$('[data-collapse]').forEach((panel) => {
  const button = $('[data-collapse-toggle]', panel);
  const apply = (collapsed) => {
    panel.classList.toggle('is-collapsed', collapsed);
    button.setAttribute('aria-expanded', String(!collapsed));
  };
  apply(store.get(panel.dataset.collapse) === 'true');
  button.addEventListener('click', () => {
    const next = !panel.classList.contains('is-collapsed');
    store.set(panel.dataset.collapse, String(next));
    apply(next);
  });
});

/* 沉浸式阅读：按钮或 F 键 */
const immersive = $('[data-immersive]');
if (immersive) {
  const toggle = () => immersive.setAttribute('aria-pressed', String($('.book').classList.toggle('book-immersive')));
  immersive.addEventListener('click', toggle);
  document.addEventListener('keydown', (event) => {
    if (event.key.toLowerCase() !== 'f' || event.metaKey || event.ctrlKey || event.altKey) return;
    if (event.target.closest?.('input, textarea, [contenteditable]')) return;
    toggle();
  });
}

/* 正文图片灯箱：点图放大，点空白处、按 Esc 或点 × 关闭 */
$$('.ed-post img').forEach((image) => {
  if (image.closest('a, button')) return;
  image.style.cursor = 'zoom-in';
  image.title ||= '点击放大';
  image.addEventListener('click', () => {
    const box = document.createElement('div');
    box.className = 'ed-lightbox';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-label', image.alt || '放大查看图片');
    const close = document.createElement('button');
    close.type = 'button';
    close.className = 'ed-lightbox-close';
    close.setAttribute('aria-label', '关闭大图');
    close.textContent = '×';
    const large = document.createElement('img');
    large.className = 'ed-lightbox-img';
    large.src = image.currentSrc || image.src;
    large.alt = image.alt;
    box.append(close, large);
    if (image.alt) {
      const caption = document.createElement('p');
      caption.className = 'ed-lightbox-caption';
      caption.textContent = image.alt;
      box.append(caption);
    }
    const overflow = document.body.style.overflow;
    const dismiss = () => {
      box.remove();
      document.body.style.overflow = overflow;
      document.removeEventListener('keydown', onKey);
    };
    const onKey = (event) => { if (event.key === 'Escape') dismiss(); };
    box.addEventListener('click', (event) => { if (event.target !== large) dismiss(); });
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    document.body.append(box);
    close.focus();
  });
});

/* 交互图：滚到附近才加载 React，没有图的文章一个字节都不多下 */
const figures = $$('[data-figure]');
if (figures.length) {
  const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    observer.unobserve(entry.target);
    import('./figures.js').then(({ mountFigure }) => mountFigure(entry.target.closest('[data-figure]')));
  }), { rootMargin: '400px' });
  // 外壳是 display: contents，没有尺寸，要观察里面的图
  figures.forEach((figure) => observer.observe(figure.firstElementChild));
}
