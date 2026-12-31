import React from 'react';
import { Link } from './Link';
import { BackToTop, Footer, SiteHeader } from '../PostLayout';
import { DIRECTORIES, POSTS } from '../lib/posts';
import { ALL_CRAFTSAIL_ARTICLES, CRAFTSAIL_BOOK_CATEGORIES } from '../craftsail-book/catalog';

export function PostsIndex() {
  return (
    <div className="editorial">
      <a className="ed-skip" href="#ed-main">跳到正文</a>
      <div className="ed-page ed-home">
        <SiteHeader current="posts" />

        <main id="ed-main">
          <section className="ed-posts-index">
            <h1>原创专栏目录</h1>
            <p className="ed-section-lead">
              站内 {POSTS.length} 篇原创长文按主题拆成四个目录，外加一本<Link to="/books/claude-code">《Claude Code 源码精读》电子书</Link>。点标签跳到某一块，也可以直接往下扫。
            </p>
            <nav className="ed-filter-bar" aria-label="专栏目录">
              {DIRECTORIES.map((dir) => (
                <a key={dir.id} className="ed-filter-pill" href={`#${dir.id}`}>
                  {dir.shortLabel}
                  <span className="ed-filter-count">{dir.posts.length}</span>
                </a>
              ))}
            </nav>

            <div className="ed-shelf-stack">
              {DIRECTORIES.map((dir) => (
                <article key={dir.id} className="ed-shelf-card" id={dir.id}>
                  <header className="ed-shelf-head has-art">
                    <div className="ed-shelf-head-text">
                      <p className="ed-eyebrow">{dir.eyebrow}</p>
                      <h2 className="ed-shelf-title">
                        {dir.name}
                        <span className="ed-shelf-badge">{dir.posts.length} 篇</span>
                      </h2>
                      <p className="ed-shelf-desc">{dir.description}</p>
                    </div>
                    <div className="ed-shelf-art">
                      <img
                        src={dir.illustration}
                        alt={dir.illustrationAlt}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  </header>

                  {dir.callout ? (
                    <Link className="ed-shelf-callout" to={dir.callout.to}>
                      <span className="ed-shelf-callout-badge">{dir.callout.badge}</span>
                      <span className="ed-shelf-callout-body">
                        <span className="ed-shelf-callout-title">{dir.callout.title}</span>
                        <span className="ed-shelf-callout-desc">{dir.callout.desc}</span>
                      </span>
                      <span className="ed-shelf-callout-arrow" aria-hidden="true">→</span>
                    </Link>
                  ) : null}

                  <ul className="ed-list ed-posts ed-shelf-list">
                    {dir.posts.map((post) => (
                      <li key={post.path}>
                        <Link to={post.path}>{post.title}</Link>
                        <time dateTime={post.dateTime}>{post.dateTime.replaceAll('-', '.')}</time>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>

          <section className="ed-section" id="reading-paths">
            <h2>阅读路径</h2>
            <ul className="ed-list ed-notes">
              <li>
                <span>出海增长线</span>
                <span className="ed-note-description">从运营建模到拿到海外第一笔美金：<Link to="/craftsail-book/growth/modeling-operations">把运营当成一道建模题</Link> → <Link to="/craftsail-book/growth/traffic-formula">流量公式与阶段权重</Link> → <Link to="/craftsail-book/seo/seo-implementation">SEO 落地</Link> → <Link to="/craftsail-book/growth/overseas-payments">出海收款</Link>。</span>
              </li>
              <li>
                <span>Agent 落地线</span>
                <span className="ed-note-description">如果你关心 Agent 怎么从手写小循环一路走到生产管控，顺着这四篇读就行：<Link to="/posts/mini-agent-100-lines">100 行代码写一个 Agent</Link> → <Link to="/posts/enterprise-agent-permissions">企业级 Agent 权限落地</Link> → <Link to="/posts/mcp-tool-security">MCP 工具链的安全设计</Link> → <Link to="/posts/agent-evaluation-with-fixed-evidence">用固定证据评测已经上线的 Agent</Link>。</span>
              </li>
              <li>
                <span>知识库线</span>
                <span className="ed-note-description">想把一摊脏文档做成每句话都能溯源的知识库，看这三条线：<Link to="/posts/enterprise-kb-document-cleaning">企业知识库的文档清洗</Link> → <Link to="/posts/citable-knowledge-answers">回答有据可查</Link> → <Link to="/posts/bge-m3-milvus-long-term-memory">给 Agent 装上长期记忆</Link>。</span>
              </li>
              <li>
                <span>内容增长线</span>
                <span className="ed-note-description">从怎么被搜到、被 AI 引用，到怎么提前发现爆款，连着读这三篇：<Link to="/posts/seo-to-geo-cited-by-ai">从 SEO 到 GEO</Link> → <Link to="/posts/personal-site-geo-playbook">个人站点的 GEO 实操</Link> → <Link to="/posts/craftsail-radar-breakout-posts">在别人之前发现爆款帖子</Link>。</span>
              </li>
            </ul>
          </section>

          <section className="ed-section" id="craftsail-handbook">
            <h2>出海运营手册</h2>
            <div className="ed-handbook-banner">
              <div className="ed-handbook-banner-body">
                <p className="ed-eyebrow">
                  CRAFTSAIL BOOK · 4 个独立分目录 · 共 {ALL_CRAFTSAIL_ARTICLES.length} 篇
                </p>
                <h3 className="ed-handbook-banner-title">
                  <Link to="/craftsail-book">CraftSail 出海运营手册：把海外增长拆成工程题</Link>
                </h3>
                <p className="ed-handbook-banner-desc">
                  把 <a href="https://github.com/craftsail/craftsail-book" target="_blank" rel="noopener noreferrer">craftsail-book</a> 里的全部 32 篇中文实操文章按专题拆进了独立目录区——不再跟技术博客挤在一个列表里。从数学建模式的流量公式、出海收款、iOS 上架，到 SEO 落地、GSC/Bing 实操与海外一手译文，按目录直接翻。
                </p>
                <div className="ed-handbook-dir-pills">
                  {CRAFTSAIL_BOOK_CATEGORIES.map((cat) => (
                    <Link
                      key={cat.id}
                      to={`/craftsail-book#dir-${cat.id}`}
                      className="ed-dir-pill"
                    >
                      <span>{cat.name}</span>
                      <span className="ed-dir-pill-count">{cat.articles.length} 篇</span>
                    </Link>
                  ))}
                </div>
                <div className="ed-handbook-banner-foot">
                  <Link className="ed-pill-primary" to="/craftsail-book">
                    进入出海手册总目录 →
                  </Link>
                  <Link className="ed-pill-secondary" to="/craftsail-book/growth/modeling-operations">
                    先读序篇：把运营当成一道建模题
                  </Link>
                </div>
              </div>
              <Link className="ed-handbook-banner-art" to="/craftsail-book" aria-label="打开 CraftSail 出海运营手册">
                <img
                  src="/editorial-illustrations/section-craftsail-book.jpg"
                  alt="纸船驶向出海海图与指南针的手绘社论插画"
                  loading="lazy"
                  decoding="async"
                />
              </Link>
            </div>
          </section>
        </main>

        <Footer note="© 2026 shane wei" href="/" label="返回首页 →" />
      </div>
      <BackToTop />
    </div>
  );
}
