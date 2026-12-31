import React from 'react';
import { Link } from './Link';
import { BackToTop, Footer, SiteHeader } from '../PostLayout';
import { OPEN_SOURCE_MERGED_TOTAL, OPEN_SOURCE_PROJECTS, X_POSTS, X_PROFILE_URL } from '../data/profile';

const formatStars = (stars) =>
  stars >= 1000
    ? `${(stars / 1000).toFixed(1).replace(/\.0$/, '')}k`
    : `${stars}`;

const SocialLinks = () => (
  <div className="ed-socials" aria-label="社交链接">
    <a
      href="https://x.com/szw666888"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="在 X 上找到我"
      title="X"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    </a>
    <a
      href="https://github.com/shengzhaowei"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="在 GitHub 上找到我"
      title="GitHub"
    >
      <svg viewBox="0 0 16 16" aria-hidden="true">
        <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.012 8.012 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
      </svg>
    </a>
  </div>
);

export function About() {
  return (
    <div className="editorial">
      <a className="ed-skip" href="#ed-main">跳到正文</a>
      <div className="ed-page ed-home">
        <SiteHeader current="about" />

        <main id="ed-main">
          <section className="ed-hero" aria-labelledby="about-title">
            <div className="ed-hero-media">
              <img
                className="ed-portrait"
                src="/icon-512.png"
                alt="shane wei 的头像"
                width="512"
                height="512"
                decoding="async"
              />
              <SocialLinks />
            </div>
            <div className="ed-bio">
              <h1 id="about-title">关于 shane wei</h1>
              <p>你好，我是 Shane Wei，2 年 AI 开发经验。</p>
              <p>白天在企业一线做 Agent、MCP 工具链、知识库和评测系统。干久了最大的感受就一句：Agent 本身不难，真正卡脖子的是落地时的脏数据、权限、准确率和安全。我每天干的，就是把这些麻烦事一点点啃下来。</p>
              <p>工作之外在做两件事：</p>
              <ul className="ed-bio-list">
                <li><strong>Craftsail 联合创始人</strong>：做了一款叫 <a href="https://craftsail.com/zh-cn/radar/" target="_blank" rel="noopener noreferrer">Radar</a> 的工具，专门帮创作者提前捞出「异常爆款」。</li>
                <li><strong><a href="https://www.learnagentai.top/" target="_blank" rel="noopener noreferrer">learnagentai.top</a> 作者</strong>：把约一百万行 DeepSeek Harness 源码拆成 5 章 15 课，让源码不再劝退人。</li>
              </ul>
              <p>平时主要看五个方向：AI Agents、AI Infra、RAG、AIGC、SEO/GEO。</p>
              <p>日常动态发在 <a href="https://x.com/szw666888" target="_blank" rel="noopener noreferrer">X（@szw666888）</a>，经得起回头看的实操笔记，全留在这个站里。</p>
            </div>
          </section>

<section className="ed-section" id="projects">
            <h2>正在做</h2>
            <ul className="ed-list ed-notes">
              <li>
                <span>Craftsail</span>
                <span className="ed-note-description">在别人之前发现爆款帖子。Radar 拿帖子跟作者自己的中位数比，专门揪异常爆款，每天备好草稿还会跟着学你的口吻——数据留本地，写作跑你自己的 AI。<a href="https://craftsail.com/zh-cn/radar/" target="_blank" rel="noopener noreferrer">craftsail.com/zh-cn/radar</a>，站内已完整收录 <Link to="/craftsail-book">CraftSail 出海运营手册（32 篇）</Link>。为什么盯倍数不盯大号，我专门写了<Link to="/posts/craftsail-radar-breakout-posts">这篇文章</Link>聊透。</span>
              </li>
              <li>
                <span>图解 DSH</span>
                <span className="ed-note-description">把约一百万行的 DeepSeek Harness 源码做成一包可以撕开的卡片，5 章 15 课。首页一撕开就是五张卡加机制对比，底下还附了一个约 680 行的迷你复刻，拿去对真实 Cordis 的 2693 行，14 组测试逐行对上。<a href="https://www.learnagentai.top/" target="_blank" rel="noopener noreferrer">learnagentai.top</a>，背后的做法写在<Link to="/posts/learnagentai-dsh-harness">这篇文章</Link>里。</span>
              </li>
              <li>
                <span>Canvasphere</span>
                <span className="ed-note-description">一块 AIGC 画布。我一直觉得把生图、生视频全塞进聊天框里太别扭了，干脆把它们摊到一块能自由编排的画布上，算是我对 AIGC 产品形态的一次长期实验。<a href="https://canvasphere-three.vercel.app" target="_blank" rel="noopener noreferrer">canvasphere-three.vercel.app</a></span>
              </li>
              <li>
                <span>MeowDot</span>
                <span className="ed-note-description">我折腾的一个云端个人 Agent 实验，想搞明白一件事：一个一直在线、真正属于自己的智能体，到底该长什么样、又该住在哪里。<a href="https://meowdot.learnagentai.top" target="_blank" rel="noopener noreferrer">meowdot.learnagentai.top</a></span>
              </li>
              <li>
                <span>开源贡献</span>
                <span className="ed-note-description">截至 2026 年 12 月 31 日，上游一共合并了 87 个 PR：WeKnora 28 个、AgentScope 13 个、ag2 10 个、magpie 10 个、CubeSandbox 9 个等等。详细清单就摆在下面的开源贡献栏目里，修过的 bug、补过的测试、改过的文档全在<a href="https://github.com/shengzhaowei" target="_blank" rel="noopener noreferrer">我的 GitHub</a>上。</span>
              </li>
            </ul>
          </section>

<section className="ed-section" id="open-source">
            <h2>开源贡献</h2>
            <p className="ed-oss-intro">
              截至 2026 年 12 月 31 日，我在上游开源项目里一共合并了 {OPEN_SOURCE_MERGED_TOTAL} 个 PR，跨了 {OPEN_SOURCE_PROJECTS.length} 个项目，修 bug、补测试、改文档什么都有。老实讲，自己关门写 Demo 很容易自我感觉良好，真去给别人的成熟项目提 PR，才摸得着真实的工程约束。下面的 star 数是当日查到的数字，之后会跟着变。
            </p>
            <ul className="ed-oss-grid">
              {OPEN_SOURCE_PROJECTS.map((project) => {
                const owner = project.repo.split('/')[0];
                const mergedQuery = project.mergedNote
                  ? 'is%3Apr+author%3Ashengzhaowei+is%3Aclosed'
                  : 'is%3Apr+author%3Ashengzhaowei+is%3Amerged';
                return (
                  <li className="ed-oss-card" key={project.repo}>
                    <img
                      className="ed-oss-icon"
                      src={`https://github.com/${owner}.png?size=96`}
                      alt={`${project.name} 项目图标`}
                      width="40"
                      height="40"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="ed-oss-body">
                      <p className="ed-oss-name">
                        <a
                          href={`https://github.com/${project.repo}`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {project.name}
                        </a>
                        <span className="ed-oss-repo">{project.repo}</span>
                      </p>
                      <p className="ed-oss-description">{project.description}</p>
                      <p className="ed-oss-meta">
                        <span title={`${project.stars} stars`}>★ {formatStars(project.stars)}</span>
                        <span aria-hidden="true">·</span>
                        <a
                          href={`https://github.com/${project.repo}/pulls?q=${mergedQuery}`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          已合并 {project.merged} 个 PR
                        </a>
                        {project.mergedNote ? (
                          <span className="ed-oss-note">（{project.mergedNote}）</span>
                        ) : null}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>

<section className="ed-section" id="x-posts">
            <h2>在 X 上写什么</h2>
            <p className="ed-x-intro">
              很多国内朋友可能不常逛 X，其实就把它理解成一个全球版的微博就行。我的号是{' '}
              <a href={X_PROFILE_URL} target="_blank" rel="noopener noreferrer">@szw666888</a>
              ，名字还是 shane wei，蓝标认证，也是 Craftsail 联合创始人。简介挂着「Co-founder of Craftsail: find breakout posts before everyone else」，意思就是做 Craftsail，在别人之前把爆款帖子找出来；平时聊的就是 SEO/GEO、AI Agents、AI Infra、RAG、AIGC 这五块。截至 2026 年 12 月 29 日，粉丝 3,643、关注 1,879，主页挂着 craftsail.com。
            </p>
            <p className="ed-x-intro">
              我在 X 上不搬运新闻通稿，基本只写五类东西：AI Agent 怎么真正在企业里跑起来、Harness 和多智能体底层的机制拆解、企业知识库与 RAG 的实操坑点、SEO/GEO 和内容增长的观察，以及 AIGC 工具和模型的上手实测。一般新想法和快拆解会先在 X 上跑一轮，真正经得起推敲、值得留底的，我会写成完整长文搬回这个站。下面这批是近期跑得比较好的帖子，按浏览量排，数据截至 2026 年 12 月 31 日。
            </p>
            <ul className="ed-x-list">
              {X_POSTS.map((post) => (
                <li className="ed-x-card" key={post.title}>
                  <p className="ed-x-title">
                    <a
                      href={post.url || X_PROFILE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {post.title}
                    </a>
                  </p>
                  <p className="ed-x-summary">{post.summary}</p>
                  <p className="ed-x-meta">
                    <time dateTime={post.date}>{post.date.replaceAll('-', '.')}</time>
                    {post.views ? <span>浏览 {post.views}</span> : null}
                    {post.likes !== null ? <span>赞 {post.likes}</span> : null}
                    {post.reposts !== null ? <span>转发 {post.reposts}</span> : null}
                    {post.internal ? (
                      <Link to={post.internal}>{post.internalLabel}</Link>
                    ) : null}
                  </p>
                </li>
              ))}
            </ul>
          </section>

<section className="ed-section" id="now">
            <h2>近况</h2>
            <ul className="ed-list ed-notes">
              <li>
                <span>正在做</span>
                <span className="ed-note-description">打磨 Craftsail 的 Radar，现在免费预览中，macOS 和 Windows 都能直接装。目标很简单：把「在别人之前发现爆款帖子」变成你每天打开电脑就能顺手用上的工具。</span>
              </li>
              <li>
                <span>正在写</span>
                <span className="ed-note-description">沿着 SEO/GEO、AI Agents、AI Infra、RAG、AIGC 五条线慢慢把博客补齐，不贪多，只想把每个方向写成一串彼此能串起来的长青文章。</span>
              </li>
              <li>
                <span>正在学</span>
                <span className="ed-note-description">死磕 DeepSeek Harness 的源码，一边拆一边画成 learnagentai.top 上的卡片和课程。自己真懂一个机制，才敢写下来一个机制。</span>
              </li>
              <li>
                <span>正在贡献</span>
                <span className="ed-note-description">继续给上游开源项目提 PR，截至 2026 年 12 月 31 日合了 87 个。说到底，修的几乎全是自己真用的时候一脚踩上去的坑。</span>
              </li>
              <li>
                <span>正在想</span>
                <span className="ed-note-description">当 AI 夹在读者和作者中间替人读网页，个人网站和个人品牌到底该怎么重新设计，才能既被人找到，又被 AI 认出来、引出去？</span>
              </li>
            </ul>
          </section>

<section className="ed-section" id="more">
            <h2>更多</h2>
            <p>我现在的生活差不多就由四条线撑着：白天的工作、自己的产品、开源社区和写字。挺有意思的是，这四件事不是互相抢时间，反而在互相喂养——企业里踩出来的坑变成博客文章，文章沉淀成 Craftsail handbook 和 learnagentai 的课程，给开源提 PR 让我一直摸着真实的工程边界，而写字这件事又反过来逼我把脑子里糊成一团的经验理清楚。这个站会慢慢记下这些来来回回，也会坦荡留下一些我现在还没想明白的问题。</p>
            <p>想找我其实挺容易的：<a href="https://x.com/szw666888" target="_blank" rel="noopener noreferrer">X 上搜 @szw666888</a>，简介里挂着 Craftsail 和我盯的五个方向；<a href="https://github.com/shengzhaowei" target="_blank" rel="noopener noreferrer">GitHub 是 shengzhaowei</a>，提过的开源贡献都在那儿躺着；产品在 <a href="https://craftsail.com/" target="_blank" rel="noopener noreferrer">craftsail.com</a>，源码卡片课在 <a href="https://www.learnagentai.top/" target="_blank" rel="noopener noreferrer">learnagentai.top</a>。如果你也在做 Agent、做内容或者折腾产品，随时来聊——特别欢迎聊聊你眼下正在撞的那堵墙。</p>
          </section>
        </main>

        <Footer note="© 2026 shane wei" href="#ed-main" label="回到顶部 ↑" />
      </div>
      <BackToTop />
    </div>
  );
}
