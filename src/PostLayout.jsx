import React from 'react';
import { Link } from './components/Link';
import { ThemeIcons } from './components/ThemeIcons';
import './styles/editorial.css';

/* ==========================================================================
   PostLayout —— 文章详情页通用布局
   参考 kevin-wu.ca 的论文式排版：
   - 宽屏（≥64rem）：左侧粘性目录栏 + 居中正文列
   - 窄屏：正文顶部折叠式目录（details）
   - 所有 h2/h3 标题带「#」锚点链接
   - 文末固定追加「参考文献与阅读」与「附录」两个区块（随目录）

   这里只输出静态 HTML，不写 hooks：页面不带 React 运行时。
   进度条、目录高亮、主题切换、灯箱等行为在 scripts/reader.js，
   靠 data-* 属性找到对应元素。
   ========================================================================== */

export const ReadingProgress = () => (
  <div className="ed-progress" aria-hidden="true">
    <div className="ed-progress-bar" data-progress style={{ transform: 'scaleX(0)' }} />
  </div>
);

export const BackToTop = () => (
  <button type="button" className="ed-to-top" data-to-top aria-label="回到顶部" title="回到顶部" tabIndex={-1}>
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 19V5m0 0-6 6m6-6 6 6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </button>
);

export const SiteHeader = ({ current }) => (
  <header className="ed-header" data-site-header>
    <Link className="ed-site-name" to="/">shane wei</Link>
    <div className="ed-header-side">
      <nav className="ed-nav" aria-label="主导航">
        <Link to="/about" aria-current={current === 'about' ? 'page' : undefined}>关于</Link>
        <Link to="/posts" aria-current={current === 'posts' ? 'page' : undefined}>专栏目录</Link>
        <Link to="/craftsail-book" aria-current={current === 'handbook' ? 'page' : undefined}>出海手册</Link>
        {/* 电子书下拉：悬停或聚焦由 CSS 打开，菜单始终在 HTML 里，爬虫能读到 */}
        <div className="ed-nav-drop">
          <button type="button" className="ed-nav-drop-btn" aria-haspopup="true">
            电子书
            <span className="ed-nav-drop-caret" aria-hidden="true">▾</span>
          </button>
          <div className="ed-nav-drop-menu">
            <Link to="/craftsail-book">
              <span className="ed-nav-drop-title">CraftSail 出海运营手册</span>
              <span className="ed-nav-drop-desc">增长 · SEO · 工程 · 译文（32 篇）</span>
            </Link>
            <Link to="/books/claude-code">
              <span className="ed-nav-drop-title">Claude Code 源码精读</span>
              <span className="ed-nav-drop-desc">实战 4 章 + 源码 8 章电子书</span>
            </Link>
          </div>
        </div>
      </nav>
      <button type="button" className="ed-theme-toggle" data-theme-toggle aria-label="切换深浅色" title="切换深浅色">
        <ThemeIcons />
      </button>
    </div>
  </header>
);

export const Footer = ({ note, href, label }) => (
  <footer className="ed-footer">
    <p>{note}</p>
    <a href={href}>{label}</a>
  </footer>
);

/* --------------------------------------------------------------------------
   标题组件：带「#」锚点链接
   <Heading id="task" level={2}>任务定义</Heading>
   -------------------------------------------------------------------------- */

export const HeadingLink = ({ id }) => (
  <a className="ed-heading-link" href={`#${id}`} aria-label={`链接到本节：${id}`}>
    #
  </a>
);

export const Heading = ({ id, level = 2, className, children }) => {
  const Tag = `h${level}`;
  return (
    <Tag id={id} className={className}>
      <span className="ed-heading-text">{children}</span>
      <HeadingLink id={id} />
    </Tag>
  );
};

/* --------------------------------------------------------------------------
   目录导航：条目带左侧竖线，激活项高亮；
   子目录（h3）仅在父章节处于阅读中时展开，保持列表短。
   -------------------------------------------------------------------------- */

const TocList = ({ items }) => (
  <ul data-spy>
    {items.map((item) => (
      <li key={item.id}>
        <a href={`#${item.id}`}>{item.label}</a>
        {item.children && item.children.length > 0 && (
          <ul className="ed-toc-sub">
            {item.children.map((child) => (
              <li key={child.id}>
                <a href={`#${child.id}`}>{child.label}</a>
              </li>
            ))}
          </ul>
        )}
      </li>
    ))}
  </ul>
);

/* --------------------------------------------------------------------------
   固定末尾区块：参考文献与阅读 / 附录
   -------------------------------------------------------------------------- */

export const ReferencesSection = ({ items }) => (
  <section className="ed-references" aria-labelledby="references">
    <h2 id="references">
      <span className="ed-heading-text">参考文献与阅读</span>
      <HeadingLink id="references" />
    </h2>
    <ul className="ed-references-list">
      {items.map((item) => (
        <li key={item.href}>
          <a href={item.href} target="_blank" rel="noopener noreferrer">
            {item.label}
          </a>
          {item.note && <span className="ed-reference-note"> —— {item.note}</span>}
        </li>
      ))}
    </ul>
  </section>
);

export const AppendixSection = ({ sections }) => (
  <section className="ed-appendix" aria-labelledby="appendix">
    <h2 id="appendix">
      <span className="ed-heading-text">附录</span>
      <HeadingLink id="appendix" />
    </h2>
    {sections.map((section) => (
      <div className="ed-appendix-block" key={section.id}>
        <Heading id={section.id} level={3}>{section.title}</Heading>
        {section.body}
      </div>
    ))}
  </section>
);

/* --------------------------------------------------------------------------
   PostLayout 主组件
   -------------------------------------------------------------------------- */

export function PostLayout({
  title,
  dek,
  dateTime,
  date,
  readingTime,
  link,
  toc = [],
  references,
  appendixSections = [],
  current = 'posts',
  children,
}) {
  // 目录 = 正文章节 + 固定追加的「参考文献与阅读」与「附录」
  const tocItems = [...toc];
  if (references && references.length > 0) {
    tocItems.push({ id: 'references', label: '参考文献与阅读' });
  }
  if (appendixSections.length > 0) {
    tocItems.push({
      id: 'appendix',
      label: '附录',
      children: appendixSections.map(({ id, title: label }) => ({ id, label })),
    });
  }

  return (
    <div className="editorial">
      <ReadingProgress />
      <a className="ed-skip" href="#ed-article">跳到正文</a>
      <div className="ed-page ed-blog ed-has-toc">
        <SiteHeader current={current} />

        <main className="ed-post-layout">
          <header className="ed-post-header">
            <h1>{title}</h1>
            <p className="ed-dek">{dek}</p>
            <p className="ed-status">
              <time dateTime={dateTime}>{date}</time>
              {readingTime && <span>{readingTime}</span>}
              {link && (
                <a href={link.href} target="_blank" rel="noopener noreferrer">
                  {link.label}
                </a>
              )}
            </p>
          </header>

          {/* 宽屏左侧目录（sticky），窄屏隐藏 */}
          <aside className="ed-toc-side" aria-label="文章目录">
            <nav className="ed-toc-nav">
              <p className="ed-toc-title">目录</p>
              <TocList items={tocItems} />
            </nav>
          </aside>


          <article className="ed-post" id="ed-article">
            {/* 窄屏行内折叠目录，宽屏隐藏 */}
            <details className="ed-toc">
              <summary>本文目录</summary>
              <nav className="ed-toc-nav" aria-label="文章目录">
                <TocList items={tocItems} />
              </nav>
            </details>


            {children}

            {references && references.length > 0 && (
              <ReferencesSection items={references} />
            )}

            {appendixSections.length > 0 && (
              <AppendixSection sections={appendixSections} />
            )}

            <footer className="ed-post-footer">
              <a href="/posts">← 返回所有文章</a>
            </footer>
          </article>
        </main>

        <Footer note="© 2026 shane wei" href="/" label="返回首页 →" />
      </div>
      <BackToTop />
    </div>
  );
}

export default PostLayout;
