import React from 'react';
import { Link } from '../components/Link';
import { ThemeIcons } from '../components/ThemeIcons';
import { BOOK, CHAPTERS, ALL_CHAPTERS } from './claudeCodeBookData';

/* ==========================================================================
   电子书通用布局 —— 照搬 dg-ai-notes Pi Agent Book 的 ModuleLayout：
   ProgressRail（顶部进度条）+ TopBar（品牌 / 面包屑 / 沉浸式 / 主题 / 作者）
   + LeftTOC（双轨章节列表）+ RightOutline（本页大纲，可收起，状态进 localStorage）
   + PrevNextNav（上下章卡片）。主题沿用本站的 data-theme + localStorage('theme')，
   和文章页的切换完全同步。这里只输出静态 HTML，行为在 scripts/reader.js。
   ========================================================================== */

export const chapterUrl = (id) => `/books/claude-code/${id}`;
export const bookHomeUrl = '/books/claude-code';

export const BookTopBar = ({ crumb }) => (
  <header className="bk-topbar">
    <Link className="bk-brand" to={bookHomeUrl}>
      {BOOK.brand} <span className="bk-brand-accent">·</span> Book
    </Link>
    <nav className="bk-crumb" aria-label="breadcrumb">
      {crumb || BOOK.crumb}
    </nav>
    <div className="bk-actions">
      <button
        className="bk-immersive-toggle"
        type="button"
        data-immersive
        aria-pressed="false"
        aria-label="切换沉浸式阅读"
        title="沉浸式阅读（F）"
      >
        <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path d="M3 4.5h5v11H3zM12 4.5h5v11h-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M7.5 10h5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="1.5 2" />
        </svg>
        <span className="bk-immersive-toggle-label">沉浸式阅读</span>
      </button>
      <button type="button" className="bk-theme-toggle" data-theme-toggle aria-label="切换深浅色" title="切换深浅色">
        <ThemeIcons />
      </button>
      <a
        className="bk-author"
        href="https://github.com/shengzhaowei"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="访问shane wei的 GitHub"
      >
        <span className="bk-author-avatar">S</span>
        <span className="bk-author-text">
          <span className="bk-author-name">shane wei</span>
          <span className="bk-author-bio">记录工作、项目与学习</span>
        </span>
      </a>
    </div>
  </header>
);

export const BookProgress = () => (
  <div className="bk-progress" aria-hidden="true">
    <div className="bk-progress-bar" data-progress style={{ transform: 'scaleX(0)' }} />
  </div>
);

export const BookLeftToc = ({ currentId }) => (
  <aside className="bk-toc-left" aria-label="全书目录">
    <p className="bk-toc-left-title">全书目录</p>
    {BOOK.tracks.map((track) => (
      <React.Fragment key={track.id}>
        <p className="bk-toc-track">
          {track.roman} · {track.label}
        </p>
        <ul>
          {CHAPTERS.filter((c) => c.track === track.id)
            .sort((a, b) => a.code.localeCompare(b.code))
            .map((chapter) => (
            <li key={chapter.id}>
              <Link
                to={chapterUrl(chapter.id)}
                className={currentId === chapter.id ? 'is-active' : undefined}
                aria-current={currentId === chapter.id ? 'location' : undefined}
              >
                {chapter.code} {chapter.title}
              </Link>
            </li>
          ))}
        </ul>
      </React.Fragment>
    ))}
    <p className="bk-toc-track">附录</p>
    <ul>
      <li>
        <Link
          to={chapterUrl('appendix')}
          className={currentId === 'appendix' ? 'is-active' : undefined}
          aria-current={currentId === 'appendix' ? 'location' : undefined}
        >
          附录 数字核对与速查表
        </Link>
      </li>
    </ul>
  </aside>
);

/* 窄屏用的折叠目录，放在正文顶部 */
export const BookMobileToc = ({ currentId }) => (
  <details className="bk-toc-mobile">
    <summary>全书目录</summary>
    <nav aria-label="全书目录">
      <BookLeftToc currentId={currentId} />
    </nav>
  </details>
);

export const BookRightOutline = ({ outline }) => {
  if (!outline.length) return null;

  return (
    <aside className="bk-outline" data-collapse="bk-outline-collapsed" aria-label="本页大纲">
      <button
        type="button"
        className="bk-outline-toggle"
        data-collapse-toggle
        aria-expanded="true"
        aria-controls="bk-outline-nav"
      >
        <span className="bk-outline-toggle-bar" aria-hidden="true" />
        <span className="bk-outline-toggle-label">本页大纲</span>
        <svg className="bk-outline-caret" width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
          <path d="M2.5 3.5L5 6.5L7.5 3.5" stroke="currentColor" fill="none" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <nav className="bk-outline-nav" id="bk-outline-nav">
        <ul data-spy>
          {outline.map((item) => (
            <li key={item.id}>
              <a href={`#${item.id}`}>{item.label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};

export const BookPrevNext = ({ currentId }) => {
  const index = ALL_CHAPTERS.findIndex((c) => c.id === currentId);
  const prev = index > 0 ? ALL_CHAPTERS[index - 1] : null;
  const next = index >= 0 && index < ALL_CHAPTERS.length - 1 ? ALL_CHAPTERS[index + 1] : null;

  return (
    <nav className="bk-prevnext" aria-label="上下章导航">
      {prev ? (
        <Link className="bk-prevnext-card" to={chapterUrl(prev.id)}>
          <span className="bk-prevnext-label">← 上一章 · {prev.code}</span>
          <span className="bk-prevnext-title">{prev.title}</span>
        </Link>
      ) : (
        <span className="bk-prevnext-card bk-prevnext-placeholder" aria-hidden="true" />
      )}
      {next ? (
        <Link className="bk-prevnext-card is-next" to={chapterUrl(next.id)}>
          <span className="bk-prevnext-label">{next.code} · 下一章 →</span>
          <span className="bk-prevnext-title">{next.title}</span>
        </Link>
      ) : (
        <span className="bk-prevnext-card bk-prevnext-placeholder" aria-hidden="true" />
      )}
    </nav>
  );
};
