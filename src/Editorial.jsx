import React from 'react';
import { Link } from 'react-router-dom';
import './editorial.css';
import {
  usePageMeta,
  useReveal,
  BackToTop,
  SiteHeader,
  Footer,
  PostLayout,
  Heading,
} from './PostLayout';
import { Compare } from './figures';

const POST_PATH = '/posts/personal-website-as-long-term-project';
export const POST_MEMORY_PATH = '/posts/context-window-as-cache';
export const POST_AGENT_EVAL_PATH = '/posts/agent-evaluation-with-fixed-evidence';
export const POST_SUBAGENTS_PATH = '/posts/claude-code-subagents-code-reviewer';
export const POST_ERP_AGENT_PATH = '/posts/erp-agent-chatbi';
export const POST_MINI_AGENT_PATH = '/posts/mini-agent-100-lines';
export const POST_MULTI_AGENT_PATH = '/posts/multi-agent-guide';
export const POST_AGENT_MEMORY_PATH = '/posts/agent-memory-implementation';
export const POST_LANGCHAIN_MEMORY_PATH = '/posts/langchain-long-short-term-memory';
export const POST_BGE_MILVUS_MEMORY_PATH = '/posts/bge-m3-milvus-long-term-memory';

// 开源贡献数据，2026-12-31 现查 GitHub。merged 为上游已合并 PR 数
// （google/adk-python 经 Copybara 合入，GitHub 上显示为已关闭，故单独标注），
// stars 为当日 star 数。按 merged 降序、merged 相同按 stars 降序。
const OPEN_SOURCE_PROJECTS = [
  { repo: 'Tencent/WeKnora', name: 'WeKnora', description: '腾讯开源的大模型知识平台，把原始文档变成可查询的 RAG、推理 Agent 与自维护 Wiki。', stars: 40315, merged: 28 },
  { repo: 'agentscope-ai/agentscope', name: 'AgentScope', description: '构建和运行看得见、读得懂、信得过的 Agent 的框架。', stars: 38170, merged: 13 },
  { repo: 'ag2ai/ag2', name: 'AG2', description: 'AG2（原 AutoGen），开源的 AgentOS 多智能体框架。', stars: 5160, merged: 10 },
  { repo: 'magpie-community/plugins', name: 'magpie plugins', description: 'magpie 维护者照看的插件集合，插件也可以留在自己的仓库打上 topic。', stars: 575, merged: 10 },
  { repo: 'TencentCloud/CubeSandbox', name: 'CubeSandbox', description: '给 AI Agent 的即时、并发、安全、轻量沙箱。', stars: 13787, merged: 9 },
  { repo: 'morluto/rea', name: 'rea', description: '逆向一切，从应用行为一路到原生二进制。', stars: 517299, merged: 5 },
  { repo: 'pgccc/live-compact', name: 'live-compact', description: 'DeepSeek Harness 生态的上下文实时压缩插件。', stars: 9, merged: 5 },
  { repo: 'google/adk-python', name: 'adk-python', description: 'Google 开源的代码优先 Python 工具包，构建、评测与部署 AI Agent。', stars: 22899, merged: 3, mergedNote: 'Copybara 合入' },
  { repo: 'datawhalechina/hello-agents', name: 'hello-agents', description: '《从零开始构建智能体》，智能体原理与实践教程。', stars: 91479, merged: 2 },
  { repo: 'Tencent/BrowserSkill', name: 'BrowserSkill', description: '让 AI Agent 使用你真实的已登录浏览器，CLI 加扩展的浏览器自动化。', stars: 11291, merged: 2 },
];

const OPEN_SOURCE_MERGED_TOTAL = OPEN_SOURCE_PROJECTS.reduce(
  (sum, project) => sum + project.merged,
  0
);

const formatStars = (stars) =>
  stars >= 1000
    ? `${(stars / 1000).toFixed(1).replace(/\.0$/, '')}k`
    : `${stars}`;


// X 精选数据。账号数字来自 2026-12-29 截图，帖子浏览/赞/转发来自
// 2026-12-30 原创奖励选帖页截图；截图里被裁掉的指标记为 null，不渲染。
// 带 url 的 4 条是用户 2026-12-31 给的原帖链接，指标为当日页面核查值；
// 其余没有确切帖子链接，统一链到账号主页，不编造 status 链接。
const X_PROFILE_URL = 'https://x.com/szw666888';

const X_POSTS = [
  {
    title: '英伟达不装了，直接掀桌：开源 NOCA 杀入 Computer Use 战场',
    summary: '介绍英伟达开源的 NVIDIA Open Computer Agent（NOCA），让 AI 在隔离环境里操控桌面、浏览器与终端，和 Anthropic Computer Use、OpenAI Skydive 正面竞争。',
    date: '2026-12-20', views: '50.2万', likes: 4313, reposts: 486,
    url: 'https://x.com/szw666888/status/2134453829488017882',
  },
  {
    title: '为什么 90% 的企业 Agent 死在了 Demo 阶段',
    summary: '分析企业 Agent 进不了生产环境的原因，提出用可执行业务本体、受控动作和前线部署工程（FDE）打通生产最后一公里。',
    date: '2026-12-16', views: '2.7万', likes: 147, reposts: 21,
    url: 'https://x.com/szw666888/status/2133118220605526113',
    internal: '/posts/enterprise-agent-permissions', internalLabel: '站内长文：企业级 Agent 权限落地',
  },
  {
    title: '微软 CEO 纳德拉长文解读：AI 时代谁会被甩下车',
    summary: '拆纳德拉的长文，讲 AI 时代拉开差距的不是学历和证书，而是能不能跟上网络安全与前沿 AI 的新规则。',
    date: '2026-12-21', views: '21.5K', likes: 24, reposts: 9,
  },
  {
    title: 'Grok Bot 额度年底翻倍，个人套餐才吃得到',
    summary: '提醒 Grok Bot 年底额度翻倍只限个人套餐、周额度不滚存，高耗能工作流要趁窗口期跑。',
    date: '2026-12-23', views: '6.7K', likes: 19, reposts: 1,
  },
  {
    title: '多智能体执行 Runtime 架构设计，8 张大图讲透',
    summary: '把多智能体执行运行时讲成垫在业务逻辑底下的操作系统层，控制、调度、沙箱与恢复一次画清。',
    date: '2026-12-23', views: '6.3K', likes: 139, reposts: 25,
    internal: '/posts/multi-agent-guide', internalLabel: '站内长文：Multi-Agent 拆解',
  },
  {
    title: '大模型推理优化全景图：从 KV Cache、PagedAttention 到 SGLang、vLLM 生产选型',
    summary: '系统梳理 KV Cache、PagedAttention、FlashAttention、投机解码等推理优化机制，比较 SGLang、vLLM、TensorRT-LLM 的生产选型。',
    date: '2026-12-20', views: '4,800', likes: 23, reposts: 8,
    url: 'https://x.com/szw666888/status/2134463231779557640',
  },
  {
    title: '土豆姐 @poteto 的故事：自学编程到被请去美国技术大会演讲',
    summary: '讲 Lauren Tan 从金融和 Excel 宏转到写代码、被开源大佬点名去顶级技术大会演讲的真实经历。',
    date: '2026-12-23', views: '4.7K', likes: 74, reposts: 4,
  },
  {
    title: '英伟达 Nemotron 开源：30B 只激活 3B，正面刚中国开源模型',
    summary: '解读 Nemotron-Labs Cascade-3-30B-A3B 的架构取舍，52 层只留 6 层 Attention，上下文拉到 1M。',
    date: '2026-12-21', views: '2.3K', likes: 11, reposts: null,
  },
  {
    title: 'OpenAI 的 Skydive，被一台笔记本电脑堵着门打',
    summary: '一台 MacBook Pro 跑 26.4B 开源小模型加符号世界模型，操作电脑比 Skydive 还快，成本几乎为零。',
    date: '2026-12-22', views: '1.7K', likes: 23, reposts: 2,
  },
  {
    title: '面试官问：Agent 调退款接口超时重试，用户收到两笔钱怎么办',
    summary: '用一个退款接口超时重试、进程重启又执行一遍的面试题，讲 Agent 写操作为什么必须先想幂等和恢复。',
    date: '2026-12-22', views: '393', likes: 1, reposts: null,
    internal: '/posts/mcp-tool-security', internalLabel: '站内长文：MCP 工具链的安全设计',
  },
  {
    title: '到底什么是 Harness Engineering？',
    summary: '把 Harness 讲成管执行、管风控、管兜底的底座，和 Prompt、Context 两个词放在一起分清边界。',
    date: '2026-12-22', views: '293', likes: 3, reposts: null,
    internal: '/posts/five-harness-comparison', internalLabel: '站内长文：五个 Harness 的机制对比',
  },
  {
    title: '讲透企业级 Agent 权限落地：从提示词防越权，到数据库引擎硬锁死',
    summary: '企业级 Agent 权限的长帖，从提示词防越权一路讲到数据库引擎层把数据边界锁死。',
    date: '2026-12-14', views: null, likes: null, reposts: null,
    url: 'https://x.com/szw666888/status/2132435983140532720',
    internal: '/posts/enterprise-agent-permissions', internalLabel: '站内同名长文',
  },
  {
    title: '硅谷最离谱的一笔天价挖人',
    summary: '聊硅谷一笔天价挖人背后的条件与代价，看顶尖 AI 人才的价格是怎么被抬起来的。',
    date: '2026-12-23', views: null, likes: null, reposts: null,
  },
  {
    title: '几百份 PDF 和会议纪要喂 Claude 当第二大脑，已经弱爆了',
    summary: '反思把几百份 PDF 和会议纪要一股脑塞进 Claude 的做法，讲个人知识库该怎么重新组织。',
    date: '2026-12-22', views: null, likes: null, reposts: null,
    internal: '/posts/enterprise-kb-document-cleaning', internalLabel: '站内长文：企业知识库的文档清洗',
  },
  {
    title: '拆解腾讯 WeClaw：生产级 Agent 难的不只是模型',
    summary: '拆腾讯内部生产级 Agent 平台 WeClaw 的一年复盘，讲业务团队搭 Agent 的底座要管哪些事。',
    date: '2026-12-22', views: null, likes: null, reposts: null,
    internal: '/posts/five-harness-comparison', internalLabel: '站内长文：五个 Harness 的机制对比',
  },
  {
    title: '别在一个窗口里跟 AI 硬磕：土豆姐怎么让一排 Grok Bot 并行干活',
    summary: '看 @poteto 怎么并行使唤一排 Grok Bot，讲额度不够用时差的往往是工作方式而不是套餐。',
    date: '2026-12-22', views: null, likes: null, reposts: null,
    internal: '/posts/claude-code-subagents-code-reviewer', internalLabel: '站内长文：Subagent 不是多开一个聊天框',
  },
  {
    title: '别光盯着换模型：决定 Agent 能不能干重活的 9 个工程模式',
    summary: '上下文压缩、记忆笔记、子 Agent、工具搜索、沙箱等 9 个工程模式，决定 Agent 能不能干长活重活。',
    date: '2026-12-22', views: null, likes: null, reposts: null,
    internal: '/posts/context-window-as-cache', internalLabel: '站内长文：把上下文窗口当作缓存来设计',
  },
  {
    title: '黄仁勋的节日全员信',
    summary: '聊黄仁勋节日全员信的写法，和普通老板过节邮件的区别。',
    date: '2026-12-22', views: null, likes: null, reposts: null,
  },
];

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

export function EditorialHome() {
  usePageMeta(
    'shane wei · 个人网站',
    'shane wei（X 账号 @szw666888）的个人网站。Craftsail 联合创始人，做企业级 AI Agent、MCP 工具链、企业知识库与安全评测，写 SEO/GEO、AI Agents、AI Infra、RAG、AIGC 五个方向的长期记录，收录他在 X 上的热门帖子中文摘要。'
  );
  useReveal();

  return (
    <div className="editorial">
      <a className="ed-skip" href="#ed-main">跳到正文</a>
      <div className="ed-page ed-home">
        <SiteHeader current="about" postsHref="#posts" />

        <main id="ed-main">
          <section className="ed-hero" aria-labelledby="about-title">
            <div className="ed-hero-media">
              <img
                className="ed-portrait"
                src={`${process.env.PUBLIC_URL}/avatar.svg`}
                alt="shane wei 的头像"
                width="680"
                height="680"
                decoding="async"
              />
              <SocialLinks />
            </div>
            <div className="ed-bio">
              <h1 id="about-title">关于</h1>
              <p>你好，我是 shane wei，住在北京。白天我是一名 AI Agent 开发工程师，做企业级 Agent、MCP 工具链、企业知识库与安全评测，这些系统都是我从 0 到 1 一点点搭起来的。做得越久我越确信一件事：Agent 技术本身是容易的，难的是企业落地，难在系统集成、部门协调、数据清洗、边界划定、准确率、评测和安全，而这些恰恰是我每天真正在解决的问题。</p>
              <p>工作之外，我是 Craftsail 的 co-founder（联合创始人）。Craftsail 的 <a href="https://craftsail.com/zh-cn/radar/" target="_blank" rel="noopener noreferrer">Radar</a> 在别人之前发现爆款帖子：它把帖子和作者自己平时的中位数比，找出远高于作者日常水平的异常爆款，再帮你用自己的 AI 写出自己的版本。我还在做 learnagentai.top，把约一百万行的 DeepSeek Harness 源码图解成一包可以撕开的卡片，5 章 15 课，让学源码这件事有个能走进去的入口。</p>
              <p>我关注的方向写在 <a href="https://x.com/szw666888" target="_blank" rel="noopener noreferrer">X（@szw666888）</a> 简介里：SEO|GEO、AI Agents、AI Infra、RAG、AIGC。这个博客就是这五个方向的长期记录，不追求高频更新，只保留那些经过实践、值得以后再看一遍的东西。写下来的都是我亲自做过、踩过、验证过的判断，如果你也在做 Agent、做内容或者做产品，希望这里能给你省一点弯路。</p>
              <p>开源也是我生活的一部分。截至 2026 年 12 月 31 日，我在上游项目里合并了 87 个 PR，包括 WeKnora 28 个、AgentScope 13 个、ag2 10 个、magpie 10 个、CubeSandbox 9 个等。给别人的项目修 bug、补测试、改文档，是我保持手感和理解真实工程约束的方式。</p>
            </div>
          </section>

          <section className="ed-section ed-reveal" id="projects">
            <h2>正在做</h2>
            <ul className="ed-list ed-notes">
              <li>
                <span>Craftsail</span>
                <span className="ed-note-description">在别人之前发现爆款帖子。Radar 按作者自己的中位数找异常爆款，备好每日草稿并学你的写作风格，数据留在本地，写作跑你自己的 AI。<a href="https://craftsail.com/zh-cn/radar/" target="_blank" rel="noopener noreferrer">craftsail.com/zh-cn/radar</a>，站内 handbook 有 Growth 13 篇、SEO 9 篇中文文章。为什么看倍数不看大号，我写在<Link to="/posts/craftsail-radar-breakout-posts">这篇文章</Link>里。</span>
              </li>
              <li>
                <span>图解 DSH</span>
                <span className="ed-note-description">把约一百万行的 DeepSeek Harness 源码做成一包卡片，5 章 15 课，首页撕开是五张卡加机制对比，还有约 680 行的迷你复刻对真实 Cordis 的 2693 行，14 组测试逐行对上。<a href="https://www.learnagentai.top/" target="_blank" rel="noopener noreferrer">learnagentai.top</a>，做法写在<Link to="/posts/learnagentai-dsh-harness">这篇文章</Link>里。</span>
              </li>
              <li>
                <span>Canvasphere</span>
                <span className="ed-note-description">AIGC 画布，把生成图片、生成视频这些能力放进一块可以自由编排的画布里，是我对 AIGC 产品形态的一次长期实验。<a href="https://canvasphere-three.vercel.app" target="_blank" rel="noopener noreferrer">canvasphere-three.vercel.app</a></span>
              </li>
              <li>
                <span>MeowDot</span>
                <span className="ed-note-description">我的云端个人 Agent 实验，探索一个常开的、属于自己的智能体应该长什么样、住在哪里。<a href="https://meowdot.learnagentai.top" target="_blank" rel="noopener noreferrer">meowdot.learnagentai.top</a></span>
              </li>
              <li>
                <span>开源贡献</span>
                <span className="ed-note-description">截至 2026 年 12 月 31 日，上游合并 87 个 PR，WeKnora 28 个、AgentScope 13 个、ag2 10 个、magpie 10 个、CubeSandbox 9 个等，明细在下面的开源贡献栏目，修 bug、补测试、改文档都在<a href="https://github.com/shengzhaowei" target="_blank" rel="noopener noreferrer">我的 GitHub</a>上。</span>
              </li>
            </ul>
          </section>

          <section className="ed-section ed-reveal" id="open-source">
            <h2>开源贡献</h2>
            <p className="ed-oss-intro">
              截至 2026 年 12 月 31 日，我在上游开源项目里合并了 {OPEN_SOURCE_MERGED_TOTAL} 个 PR，覆盖 {OPEN_SOURCE_PROJECTS.length} 个项目，修 bug、补测试、改文档都有。给别人的项目提 PR，是我保持手感、理解真实工程约束的方式。star 数为当日数字，会随时间变化。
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


          <section className="ed-section ed-reveal" id="x-posts">
            <h2>在 X 上写什么</h2>
            <p className="ed-x-intro">
              X 是海外最大的公开讨论平台，国内读者可以把它理解成一个全球版的微博。我是 shane wei，在 X 上的账号是{' '}
              <a href={X_PROFILE_URL} target="_blank" rel="noopener noreferrer">@szw666888</a>
              ，蓝标认证，住在北京，是 Craftsail 联合创始人。简介写的是「Co-founder of Craftsail: find breakout posts before everyone else」，中文意思是做 Craftsail，在别人之前发现爆款帖子；关注方向是 SEO/GEO、AI Agents、AI Infra、RAG、AIGC。截至 2026 年 12 月 29 日，粉丝 3,643、关注 1,879，账号链接 craftsail.com。
            </p>
            <p className="ed-x-intro">
              我在 X 上分享五件事：AI Agent 的工程落地判断、Harness 与多智能体的机制拆解、企业知识库与 RAG 的实操、SEO/GEO 与内容增长的观察、AIGC 工具和模型的实测。写法是原创技术拆解加工程判断，热门帖子先在 X 上跑，沉淀下来的长文再回到这个站。下面是近期跑出来的帖子，按浏览量排，数据截至 2026 年 12 月 31 日。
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

          <section className="ed-section ed-reveal" id="posts">
            <h2>文章</h2>
            <ul className="ed-list ed-posts">
              <li>
                <Link to="/posts/canvasphere-canvas-retrospective">Canvasphere 复盘：把 AIGC 做成一块画布</Link>
                <time dateTime="2026-12-30">2026.12.30</time>
              </li>
              <li>
                <Link to="/posts/mcp-tool-security">MCP 工具链的安全设计：工具不是越多越好</Link>
                <time dateTime="2026-12-30">2026.12.30</time>
              </li>
              <li>
                <Link to="/posts/five-harness-comparison">五个 Harness 的机制对比：DSH、Pi、Codex、Claude Code、LangChain</Link>
                <time dateTime="2026-12-30">2026.12.30</time>
              </li>
              <li>
                <Link to="/posts/enterprise-kb-document-cleaning">企业知识库的文档清洗：脏数据是怎么把 RAG 拖垮的</Link>
                <time dateTime="2026-12-30">2026.12.30</time>
              </li>
              <li>
                <Link to="/posts/citable-knowledge-answers">回答有据可查：让知识库的每句话都能溯源</Link>
                <time dateTime="2026-12-30">2026.12.30</time>
              </li>
              <li>
                <Link to="/posts/personal-site-geo-playbook">个人站点的 GEO 实操：sitemap、结构化数据与内链</Link>
                <time dateTime="2026-12-30">2026.12.30</time>
              </li>
              <li>
                <Link to="/posts/craftsail-radar-breakout-posts">在别人之前发现爆款帖子：为什么要看倍数，不看大号</Link>
                <time dateTime="2026-12-29">2026.12.29</time>
              </li>
              <li>
                <Link to="/posts/seo-to-geo-cited-by-ai">从 SEO 到 GEO：内容怎么同时被搜索引擎和 AI 引用</Link>
                <time dateTime="2026-12-29">2026.12.29</time>
              </li>
              <li>
                <Link to="/posts/enterprise-agent-permissions">讲透企业级 Agent 权限落地：从提示词防越权，到数据库引擎硬锁死</Link>
                <time dateTime="2026-12-29">2026.12.29</time>
              </li>
              <li>
                <Link to="/posts/learnagentai-dsh-harness">把一百万行源码做成一包卡片：图解 DSH 与 learnagentai 的做法</Link>
                <time dateTime="2026-12-29">2026.12.29</time>
              </li>
              <li>
                <Link to={POST_BGE_MILVUS_MEMORY_PATH}>给 Agent 装上长期记忆：bge-m3 向量加 Milvus，跑一遍就明白</Link>
                <time dateTime="2026-11-20">2026.11.20</time>
              </li>
              <li>
                <Link to={POST_LANGCHAIN_MEMORY_PATH}>LangChain 的长期记忆和短期记忆，46 行代码跑通</Link>
                <time dateTime="2026-11-19">2026.11.19</time>
              </li>
              <li>
                <Link to={POST_AGENT_MEMORY_PATH}>Agent 是怎么记住你的</Link>
                <time dateTime="2026-11-17">2026.11.17</time>
              </li>
              <li>
                <Link to={POST_MULTI_AGENT_PATH}>Multi-Agent 不是多开几个 Agent：从手撕 150 行到六个开源项目的拆解</Link>
                <time dateTime="2026-11-15">2026.11.15</time>
              </li>
              <li>
                <Link to={POST_MINI_AGENT_PATH}>100 行代码写一个 Agent，手写 ReAct 循环</Link>
                <time dateTime="2026-11-14">2026.11.14</time>
              </li>
              <li>
                <Link to={POST_ERP_AGENT_PATH}>给 ERP 接上自然语言查询，一次数据智能体实践手记</Link>
                <time dateTime="2026-11-13">2026.11.13</time>
              </li>
              <li>
                <Link to={POST_SUBAGENTS_PATH}>Subagent 不是多开一个聊天框</Link>
                <time dateTime="2026-11-12">2026.11.12</time>
              </li>
              <li>
                <Link to={POST_AGENT_EVAL_PATH}>用固定证据评测已经上线的 Agent</Link>
                <time dateTime="2026-11-11">2026.11.11</time>
              </li>
              <li>
                <Link to={POST_MEMORY_PATH}>把上下文窗口当作缓存来设计</Link>
                <time dateTime="2026-11-10">2026.11.10</time>
              </li>
              <li>
                <Link to={POST_PATH}>把个人网站当作一个长期项目</Link>
                <time dateTime="2026-11-09">2026.11.09</time>
              </li>
            </ul>
          </section>

          <section className="ed-section ed-reveal" id="focus">
            <h2>关注领域</h2>
            <ul className="ed-list ed-notes">
              <li>
                <span>SEO / GEO</span>
                <span className="ed-note-description">内容怎么同时被搜索引擎找到、被 AI 引用。我在这里写可被引用的内容长什么样，起点是<Link to="/posts/seo-to-geo-cited-by-ai">从 SEO 到 GEO</Link>。</span>
              </li>
              <li>
                <span>AI Agents</span>
                <span className="ed-note-description">企业级 Agent 怎么真正落地。我在这里写权限、评测、记忆和多智能体，起点是<Link to="/posts/enterprise-agent-permissions">企业级 Agent 权限落地</Link>。</span>
              </li>
              <li>
                <span>AI Infra</span>
                <span className="ed-note-description">智能体运行框架（Harness）到底管什么。我在这里拆 DSH、Pi、Codex、Claude Code、LangChain 的机制，起点是<Link to="/posts/learnagentai-dsh-harness">图解 DSH</Link>。</span>
              </li>
              <li>
                <span>RAG</span>
                <span className="ed-note-description">检索增强生成和企业知识库怎么做才可信。我在这里写长期记忆、向量检索和知识库的工程细节，起点是<Link to="/posts/enterprise-kb-document-cleaning">企业知识库的文档清洗</Link>。</span>
              </li>
              <li>
                <span>AIGC</span>
                <span className="ed-note-description">生成式内容的产品形态。我在这里写 Canvasphere 的画布实验，以及内容生产被 AI 改写之后的新玩法，复盘在<Link to="/posts/canvasphere-canvas-retrospective">Canvasphere 复盘</Link>。</span>
              </li>
            </ul>
          </section>

          <section className="ed-section ed-reveal" id="reading-paths">
            <h2>阅读路径</h2>
            <ul className="ed-list ed-notes">
              <li>
                <span>Agent 落地线</span>
                <span className="ed-note-description">从最小循环到生产管控：<Link to="/posts/mini-agent-100-lines">100 行代码写一个 Agent</Link> → <Link to="/posts/enterprise-agent-permissions">企业级 Agent 权限落地</Link> → <Link to="/posts/mcp-tool-security">MCP 工具链的安全设计</Link> → <Link to="/posts/agent-evaluation-with-fixed-evidence">用固定证据评测已经上线的 Agent</Link>。</span>
              </li>
              <li>
                <span>知识库线</span>
                <span className="ed-note-description">从脏数据到可信答案：<Link to="/posts/enterprise-kb-document-cleaning">企业知识库的文档清洗</Link> → <Link to="/posts/citable-knowledge-answers">回答有据可查</Link> → <Link to="/posts/bge-m3-milvus-long-term-memory">给 Agent 装上长期记忆</Link>。</span>
              </li>
              <li>
                <span>内容增长线</span>
                <span className="ed-note-description">从被找到到被引用：<Link to="/posts/seo-to-geo-cited-by-ai">从 SEO 到 GEO</Link> → <Link to="/posts/personal-site-geo-playbook">个人站点的 GEO 实操</Link> → <Link to="/posts/craftsail-radar-breakout-posts">在别人之前发现爆款帖子</Link>。</span>
              </li>
            </ul>
          </section>

          <section className="ed-section ed-reveal" id="now">
            <h2>近况</h2>
            <ul className="ed-list ed-notes">
              <li>
                <span>正在做</span>
                <span className="ed-note-description">Craftsail 的 Radar，免费预览中，macOS 和 Windows 都能用，把「在别人之前发现爆款帖子」做成每天打开就能用的工具。</span>
              </li>
              <li>
                <span>正在写</span>
                <span className="ed-note-description">把这个博客按 SEO/GEO、AI Agents、AI Infra、RAG、AIGC 五个方向补齐，每个方向都写成一串互相链接的长青文章。</span>
              </li>
              <li>
                <span>正在学</span>
                <span className="ed-note-description">拆 DeepSeek Harness 的源码，图解成 learnagentai.top 上的卡片和课程，学一个机制就写下来一个机制。</span>
              </li>
              <li>
                <span>正在贡献</span>
                <span className="ed-note-description">持续给上游开源项目提 PR，截至 2026 年 12 月 31 日合并 87 个，修的都是自己用的时候真正撞上的问题。</span>
              </li>
              <li>
                <span>正在想</span>
                <span className="ed-note-description">当 AI 成为读者和作者之间的中间层，个人站点和个人品牌要怎么重新设计，才能既被找到又被引用。</span>
              </li>
            </ul>
          </section>

          <section className="ed-section ed-reveal" id="more">
            <h2>更多</h2>
            <p>工作、项目、开源和写作，是我现在生活的四条线，它们彼此喂养：企业里落地的经验变成博客文章，博客文章沉淀成 Craftsail handbook 和 learnagentai 的课程，开源贡献让我始终摸着真实工程的约束，写作又逼我把模糊的经验说清楚。这个站会慢慢留下这些过程，也会保留一些暂时没有答案的问题。</p>
            <p>找到我的方式很简单：在 <a href="https://x.com/szw666888" target="_blank" rel="noopener noreferrer">X 上是 @szw666888</a>，简介里写着 Craftsail 和五个关注方向；在 <a href="https://github.com/shengzhaowei" target="_blank" rel="noopener noreferrer">GitHub 上是 shengzhaowei</a>，开源贡献都在那里；产品在 <a href="https://craftsail.com/" target="_blank" rel="noopener noreferrer">craftsail.com</a>，课程在 <a href="https://www.learnagentai.top/" target="_blank" rel="noopener noreferrer">learnagentai.top</a>。如果你也在做 Agent、做内容或者做产品，欢迎来聊聊你正在撞的那堵墙。</p>
          </section>
        </main>

        <Footer note="© 2026 shane wei" href="#ed-main" label="回到顶部 ↑" />
      </div>
      <BackToTop />
    </div>
  );
}

const POST_TOC = [
  { id: 'corner', label: '一个属于自己的角落' },
  { id: 'reading', label: '先让内容易读' },
  { id: 'subtraction', label: '设计是不断的减法' },
  { id: 'writing', label: '写文章，也是在整理经验' },
  { id: 'maintain', label: '小步发布，长期维护' },
];

const POST_REFERENCES = [
  {
    href: 'https://kevin-wu.ca/',
    label: 'Kevin Wu 的个人网站',
    note: '本次改版排版与目录布局的主要参考',
  },
  {
    href: 'https://gwern.net/',
    label: 'Gwern 的个人网站',
    note: '长期维护、持续修订的个人站点范例',
  },
  {
    href: 'https://www.joelonsoftware.com/',
    label: 'Joel on Software',
    note: '把写作当作长期积累的经典个人博客',
  },
];

const POST_APPENDIX = [
  {
    id: 'stack',
    title: '本站技术栈',
    body: (
      <React.Fragment>
        <p>本站基于 React + React Router 构建，样式以自写的 editorial.css 为主（文章页排版）并保留 Tailwind CSS 作为工具类补充。构建产物部署在 Cloudflare Workers 上，SPA 路由回退由 wrangler.jsonc 的 assets 配置处理。</p>
        <p>文章详情页由统一的 <code>PostLayout</code> 组件渲染，左侧粘性目录、标题锚点、参考文献与附录都由该组件提供，新增文章只需提供内容与数据。</p>
      </React.Fragment>
    ),
  },
  {
    id: 'changelog',
    title: '改版记录',
    body: (
      <ul>
        <li><strong>2026.11.09</strong>，首次上线文章版式，单栏正文、顶部折叠目录。</li>
        <li><strong>2026.11.10</strong>，论文式排版改版，左侧粘性目录、标题 # 锚点、文末固定「参考文献与阅读」与「附录」区块。</li>
      </ul>
    ),
  },
];

export function BlogPost() {
  return (
    <PostLayout
      title="把个人网站当作一个长期项目"
      dek="改版之前，我先问了自己一个问题。几年以后，我还愿不愿意回到这里？"
      dateTime="2026-11-09"
      date="2026 年 11 月 9 日"
      readingTime="约 6 分钟"
      metaDescription="从一次个人网站改版开始，重新思考写作、设计与持续维护。"
      toc={POST_TOC}
      references={POST_REFERENCES}
      appendixSections={POST_APPENDIX}
    >
      <p>改版之前，我先问了自己一个问题。几年以后，我还愿不愿意回到这里？这个问题一出来，很多事就不用纠结了。加不加功能，换不换花样，都往后放。我想要一个能回来干活的地方。写点东西，放上去。别人来读，不费劲。下次想改，动手就能改。</p>
      <img
        src={`${process.env.PUBLIC_URL}/personal-website-as-long-term-project-illustrations/01-door-key.png`}
        alt="小黑抱着一把大钥匙站在半开的门前，门上挂着还回来吗的牌子"
        width="2048"
        height="1152"
        decoding="async"
      />
      <p>很多人把个人网站当成一张线上名片。头像、经历、几个链接，摆上去就算完了。名片是给别人看的，网站还可以留东西。过程留下来，想法连起来，过一阵子再翻，自己变了没有，一眼就能看出来。</p>

      <Heading id="corner">一个属于自己的角落</Heading>
      <p>信息流里东西来得快，去得也快。一篇内容发出去，没两天就被下一条盖住了。网站没有这条时间线，没人催你马上回应。一篇没写完的笔记可以放着，写一半先存下来，过段时间补全。旧项目也能补上后来的复盘。当初很笃定的判断，写错了就改，改完还留着痕迹。</p>
      <p>这样攒下来，网站就成了一份个人档案，留给我自己回来翻。</p>
      <blockquote>
        <p>不必把网站一次做到“完成”。它更应该是一个可以不断回去工作的地方。</p>
      </blockquote>
      <img
        src={`${process.env.PUBLIC_URL}/personal-website-as-long-term-project-illustrations/03-comparison-wind-archive.png`}
        alt="左边风把纸片吹走，右边一只手把纸片放进档案盒，信息流吹走，网站留下"
        width="2048"
        height="1152"
        decoding="async"
      />

      <Heading id="reading">先让内容易读</Heading>
      <p>排版先是个阅读问题，再说风格。页面只留一个居中的内容栏，每行字数收住，标题、正文、日期和链接按同一个节奏出现。没有卡片墙，也没有为了填满屏幕多加的分栏。</p>
      <p>花心思的地方都不显眼。栏宽、行距、层级、颜色，各管一小处。</p>
      <ul>
        <li><strong>栏宽定下来。</strong>视线不用在长行之间找下一行的起点。</li>
        <li><strong>行距给够。</strong>段落长短不一，文字中间照样能喘口气。</li>
        <li><strong>标题只管定位，正文只管表达。</strong>辅助信息退到后面。</li>
        <li><strong>颜色克制一点。</strong>链接和重点看得见，别抢内容的注意力。</li>
      </ul>
      <p>手机上也是一套做法。窄屏不能拿桌面版直接缩。头像和介绍改成上下排，日期挪到标题下面，左右留白收紧，正文的行距一格也没动。</p>

      <Heading id="subtraction">设计是不断的减法</Heading>
      <p>看别人喜欢的个人网站，最容易照搬的是表面。字体、颜色、头像摆在哪儿，一眼就能抄走。我看的时候，多留意了一处。页面上有几个元素在同时抢先看我。</p>
      <p>改版就从这里下手。装饰去掉了，导航只剩关于和文章，文章列表也回到标题加日期的老样子。首页不再想着证明自己多丰富，仅有的内容反而清楚了。</p>
      <p>减法不是把所有网站削成一个样。头像插画留着，中文排版留着，偏暖的纸张色也留着。克制是让个性出现在该出现的地方，别的都让开。</p>
      <img
        src={`${process.env.PUBLIC_URL}/personal-website-as-long-term-project-illustrations/02-remove-flags.png`}
        alt="小黑踮脚把页面上多余的小旗一面面摘下来，只留关于和文章两面"
        width="2048"
        height="1152"
        decoding="async"
      />

      <Heading id="writing">写文章，也是在整理经验</Heading>
      <p>写文章最直接的好处，是逼我把我好像知道写成一段别人也能看懂的话。一个项目怎么开始，为什么这样选，哪里判断错了，不写下来，模糊的经验就一直模糊着。</p>
      <p>我希望这里的文章多记中间的过程，少记最后成的那个版本。一次具体的取舍，比一份漂亮的结论更有用。</p>
      <p>写作就这样成了网站里最结实的那部分。设计帮人读下去，项目证明做过什么，只有持续的文字，能把不同时间里的自己连起来。</p>
      <img
        src={`${process.env.PUBLIC_URL}/personal-website-as-long-term-project-illustrations/04-infographic-text-wall.png`}
        alt="三块文字砖砌成的墙：设计帮人读下去、项目证明做过什么、文字最结实，文字把不同时间里的自己连起来"
        width="2048"
        height="1152"
        decoding="async"
      />

      <p>补记一句后来的变化：现在写文章，读者还多了一个 AI。它替人读完网页再拼答案，你的文字要被它引用，就得写得清楚、结构分明。这件事我后来单独写了一篇，<Link to="/posts/seo-to-geo-cited-by-ai">从 SEO 到 GEO：内容怎么同时被搜索引擎和 AI 引用</Link>，可以连着这篇看。</p>

      <Heading id="maintain">小步发布，长期维护</Heading>
      <p>长期项目不用一开始就把所有功能规划好。改动控制在足够小的范围里，更靠谱。先让一篇文章有合适的版式，再补文章列表。手机上读得舒服了，再考虑更复杂的交互。</p>
      <p>下面三条对照，都是这篇文章里已经写过的东西，可以切换着看。最后一条来自文末附录的改版记录，日期和写法都照着那两版来的。</p>
      <Compare
        title="这次改版实际留下了什么"
        caption="前两则来自正文，开篇那个问题，以及「设计是不断的减法」里对注意力的取舍。第三则来自附录「改版记录」里 2026.11.09 和 2026.11.10 两版的写法。"
        pairs={[
          {
            id: 'question',
            prompt: '改版一开始，我在问什么？',
            before: {
              label: '先问功能',
              body: '要加什么功能。名片式的网站，放上头像、经历和几个链接，就算完成了。',
            },
            after: {
              label: '先问还回不回来',
              body: '几年以后，我还愿不愿意回到这里？留下的是三件更基础的事，写点什么，让人读得舒服，并且让下一次更新足够容易。',
            },
          },
          {
            id: 'attention',
            prompt: '参考别的个人网站时，拿走什么？',
            before: {
              label: '表面',
              body: '最容易复制的是字体、颜色，还有头像的位置。',
            },
            after: {
              label: '注意力',
              body: '值得借鉴的是注意力怎么分配，页面上没有多少个元素在同时争抢「先看我」。导航只留「关于」和「文章」。',
            },
          },
          {
            id: 'versions',
            prompt: '已经发出去的两版，各留下了什么？',
            before: {
              label: '2026.11.09',
              body: '首次上线文章版式，单栏正文，目录折在正文顶部。',
            },
            after: {
              label: '2026.11.10',
              body: '论文式排版，左侧粘性目录、标题旁的 # 锚点，文末固定「参考文献与阅读」与「附录」。',
            },
          },
        ]}
      />
      <p>每次发布都留下一点可继续修改的东西，下一次回来就不会面对一个沉重、陌生的系统。维护的成本降低了，更新才更可能真的发生。</p>
      <p>下一次更新不必很快。它会从真实的实践里来。</p>
    </PostLayout>
  );
}
