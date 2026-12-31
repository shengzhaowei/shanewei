import React from 'react';
import { Link } from '../components/Link';
import '../styles/editorial.css';
import {
  BackToTop,
  SiteHeader,
  Footer,
  PostLayout,
} from '../PostLayout';
import {
  CRAFTSAIL_BOOK_CATEGORIES,
  ALL_CRAFTSAIL_ARTICLES,
  findCraftsailCategory,
  getCraftsailArticleNeighbors,
} from './catalog';
import { MarkdownRenderer, extractMarkdownToc } from './MarkdownRenderer';

const REPO_URL = 'https://github.com/craftsail/craftsail-book';

export function CraftsailBookHome() {
  return (
    <div className="editorial">
      <a className="ed-skip" href="#ed-main">跳到正文</a>
      <div className="ed-page ed-home">
        <SiteHeader current="handbook" />

        <main id="ed-main">
          <section className="ed-handbook-hero">
            <div className="ed-handbook-hero-text">
              <p className="ed-eyebrow">CRAFTSAIL HANDBOOK · {ALL_CRAFTSAIL_ARTICLES.length} 篇实操笔记</p>
              <h1>CraftSail 出海运营手册</h1>
              <p className="ed-handbook-lead">
                技术做得再好，运营跟不上，产品也只是死得体面一点。这本手册收录了{' '}
                <a href={REPO_URL} target="_blank" rel="noopener noreferrer">
                  craftsail/craftsail-book
                </a>{' '}
                里的全部实操文章——按「增长与商业化 / SEO 与 AI 收录 / 建站工程 / 海外参考译文」拆成四个独立目录，不再堆成一团，随用随翻。
              </p>
              <div className="ed-handbook-actions">
                <Link className="ed-pill-primary" to="/craftsail-book/growth/modeling-operations">
                  从序篇开始读：把运营当成一道建模题 →
                </Link>
                <a
                  className="ed-pill-secondary"
                  href={REPO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  查看 GitHub 原仓库
                </a>
              </div>
            </div>
            <div className="ed-handbook-hero-art">
              <img
                src="/editorial-illustrations/section-craftsail-book.jpg"
                alt="纸船驶向出海海图与指南针的手绘社论插画"
                loading="eager"
                decoding="async"
              />
            </div>
          </section>

          <nav className="ed-filter-bar" aria-label="手册分目录">
            {CRAFTSAIL_BOOK_CATEGORIES.map((cat) => (
              <a key={cat.id} className="ed-filter-pill" href={`#dir-${cat.id}`}>
                {cat.name}
                <span className="ed-filter-count">{cat.articles.length}</span>
              </a>
            ))}
          </nav>

          <div className="ed-shelf-stack">
            {CRAFTSAIL_BOOK_CATEGORIES.map((cat) => (
              <section key={cat.id} className="ed-shelf-card" id={`dir-${cat.id}`}>
                <header className="ed-shelf-head">
                  <div>
                    <p className="ed-eyebrow">{cat.eyebrow}</p>
                    <h2 className="ed-shelf-title">
                      {cat.name}
                      <span className="ed-shelf-badge">{cat.articles.length} 篇</span>
                    </h2>
                    <p className="ed-shelf-desc">{cat.description}</p>
                  </div>
                </header>
                <ul className="ed-handbook-grid">
                  {cat.articles.map((art, idx) => (
                    <li key={art.slug} className="ed-handbook-item">
                      <Link to={`/craftsail-book/${art.category}/${art.slug}`}>
                        <span className="ed-handbook-item-top">
                          <span className="ed-handbook-num">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span className="ed-handbook-item-title">{art.title}</span>
                        </span>
                        <span className="ed-handbook-item-summary">{art.summary}</span>
                        <span className="ed-handbook-item-meta">
                          {art.readingTime} · {art.words.toLocaleString()} 字
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </main>

        <Footer note="© 2026 shane wei · CraftSail 出海运营手册" href="/" label="← 返回首页" />
      </div>
      <BackToTop />
    </div>
  );
}

export function CraftsailBookArticle({ article }) {
  const { category, slug } = article;
  const categoryObj = findCraftsailCategory(category);
  const toc = extractMarkdownToc(article.content);

  const { prev, next } = getCraftsailArticleNeighbors(category, slug);
  const sourceBlobUrl = `${REPO_URL}/blob/main/${encodeURI(article.sourcePath)}`;

  const references = [
    {
      href: sourceBlobUrl,
      label: `craftsail-book 原文：${article.sourcePath}`,
      note: '本文同步自 CraftSail 开源出海运营手册仓库，欢迎提 PR 或 Issue 一起校准',
    },
    {
      href: REPO_URL,
      label: 'CraftSail 出海运营手册（GitHub）',
      note: '涵盖增长建模、SEO 落地、AI 推荐监测、出海收款与海外一手译文',
    },
  ];

  const appendixSections = [
    {
      id: 'handbook-nav',
      title: '同系列目录导航',
      body: (
        <React.Fragment>
          <p>
            本文归属「CraftSail 出海运营手册 · {categoryObj ? categoryObj.name : category}」分目录。
            返回<Link to="/craftsail-book">手册总目录</Link>可按专题浏览全部 {ALL_CRAFTSAIL_ARTICLES.length} 篇文章。
          </p>
          <div className="ed-chapter-pager">
            {prev ? (
              <Link
                className="ed-pager-card"
                to={`/craftsail-book/${prev.category}/${prev.slug}`}
              >
                <span className="ed-pager-label">← 上一篇</span>
                <span className="ed-pager-title">{prev.title}</span>
              </Link>
            ) : (
              <Link className="ed-pager-card" to="/craftsail-book">
                <span className="ed-pager-label">← 返回</span>
                <span className="ed-pager-title">CraftSail 手册总目录</span>
              </Link>
            )}
            {next ? (
              <Link
                className="ed-pager-card is-next"
                to={`/craftsail-book/${next.category}/${next.slug}`}
              >
                <span className="ed-pager-label">下一篇 →</span>
                <span className="ed-pager-title">{next.title}</span>
              </Link>
            ) : (
              <Link className="ed-pager-card is-next" to="/craftsail-book">
                <span className="ed-pager-label">已读完 →</span>
                <span className="ed-pager-title">回到手册总目录</span>
              </Link>
            )}
          </div>
        </React.Fragment>
      ),
    },
  ];

  return (
    <PostLayout
      current="handbook"
      title={article.title}
      dek={article.summary}
      dateTime="2026-12-31"
      date={`CraftSail 出海手册 · ${categoryObj ? categoryObj.name : category}`}
      readingTime={article.readingTime}
      link={{ href: sourceBlobUrl, label: 'GitHub 原文' }}
      toc={toc}
      references={references}
      appendixSections={appendixSections}
    >
      <div className="ed-breadcrumb">
        <Link to="/">首页</Link>
        <span aria-hidden="true">/</span>
        <Link to="/craftsail-book">CraftSail 出海运营手册</Link>
        <span aria-hidden="true">/</span>
        <Link to={`/craftsail-book#dir-${category}`}>
          {categoryObj ? categoryObj.name : category}
        </Link>
      </div>
      <MarkdownRenderer content={article.content} />
    </PostLayout>
  );
}

export default CraftsailBookHome;
