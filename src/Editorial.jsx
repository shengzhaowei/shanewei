import React, { useState } from 'react';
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
import { CRAFTSAIL_BOOK_CATEGORIES, ALL_CRAFTSAIL_ARTICLES } from './craftsail-book/catalog';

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
    summary: '聊英伟达开源的 NVIDIA Open Computer Agent（NOCA）——直接把 AI 放进隔离环境里操控桌面、浏览器和终端，正面跟 Anthropic Computer Use、OpenAI Skydive 掰手腕。',
    date: '2026-12-20', views: '50.2万', likes: 4313, reposts: 486,
    url: 'https://x.com/szw666888/status/2134453829488017882',
  },
  {
    title: '为什么 90% 的企业 Agent 死在了 Demo 阶段',
    summary: '把企业 Agent 卡在 Demo 进不了生产的账算清楚：真想打通最后一公里，靠的不是换更大的模型，而是可执行业务本体、受控动作和前线部署工程（FDE）。',
    date: '2026-12-16', views: '2.7万', likes: 147, reposts: 21,
    url: 'https://x.com/szw666888/status/2133118220605526113',
    internal: '/posts/enterprise-agent-permissions', internalLabel: '站内长文：企业级 Agent 权限落地',
  },
  {
    title: '微软 CEO 纳德拉长文解读：AI 时代谁会被甩下车',
    summary: '拆了纳德拉那篇长文：AI 时代真正把人甩开的，早不是学历和证书了，而是你能不能跟上网络安全和前沿 AI 的新规矩。',
    date: '2026-12-21', views: '21.5K', likes: 24, reposts: 9,
  },
  {
    title: 'Grok Bot 额度年底翻倍，个人套餐才吃得到',
    summary: '提个醒：Grok Bot 年底额度翻倍只给个人套餐，而且周额度不滚存，手头有高耗能工作流的，趁这个窗口期抓紧跑完。',
    date: '2026-12-23', views: '6.7K', likes: 19, reposts: 1,
  },
  {
    title: '多智能体执行 Runtime 架构设计，8 张大图讲透',
    summary: '把多智能体执行运行时当成垫在业务逻辑底下的操作系统来拆，控制、调度、沙箱和故障恢复，一次用 8 张图画明白。',
    date: '2026-12-23', views: '6.3K', likes: 139, reposts: 25,
    internal: '/posts/multi-agent-guide', internalLabel: '站内长文：Multi-Agent 拆解',
  },
  {
    title: '大模型推理优化全景图：从 KV Cache、PagedAttention 到 SGLang、vLLM 生产选型',
    summary: '把 KV Cache、PagedAttention、FlashAttention、投机解码这些推理优化串成一张图，顺带把 SGLang、vLLM、TensorRT-LLM 的生产选型摆出来比了一遍。',
    date: '2026-12-20', views: '4,800', likes: 23, reposts: 8,
    url: 'https://x.com/szw666888/status/2134463231779557640',
  },
  {
    title: '土豆姐 @poteto 的故事：自学编程到被请去美国技术大会演讲',
    summary: '聊 Lauren Tan 从金融和 Excel 宏一路转行写代码，最后被开源大佬点名请去美国顶级技术大会演讲的真实经历，看完挺提气的。',
    date: '2026-12-23', views: '4.7K', likes: 74, reposts: 4,
  },
  {
    title: '英伟达 Nemotron 开源：30B 只激活 3B，正面刚中国开源模型',
    summary: '拆 Nemotron-Labs Cascade-3-30B-A3B 的架构取舍：52 层里只留了 6 层 Attention，硬是把上下文拉到了 1M。',
    date: '2026-12-21', views: '2.3K', likes: 11, reposts: null,
  },
  {
    title: 'OpenAI 的 Skydive，被一台笔记本电脑堵着门打',
    summary: '一台 MacBook Pro 跑 26.4B 开源小模型加符号世界模型，操控电脑比 Skydive 还快，成本几乎归零——这路线挺值得盯一盯。',
    date: '2026-12-22', views: '1.7K', likes: 23, reposts: 2,
  },
  {
    title: '面试官问：Agent 调退款接口超时重试，用户收到两笔钱怎么办',
    summary: '拿一道很真实的面试题开刀：退款接口超时重试、进程重启又跑一遍怎么办？聊透为什么 Agent 沾上写操作，第一件事必须是幂等和恢复。',
    date: '2026-12-22', views: '393', likes: 1, reposts: null,
    internal: '/posts/mcp-tool-security', internalLabel: '站内长文：MCP 工具链的安全设计',
  },
  {
    title: '到底什么是 Harness Engineering？',
    summary: '把 Harness、Prompt、Context 这三个总被人混着用的词拆开说清：Harness 干的其实是管执行、管风控、管兜底的底座活儿。',
    date: '2026-12-22', views: '293', likes: 3, reposts: null,
    internal: '/posts/five-harness-comparison', internalLabel: '站内长文：五个 Harness 的机制对比',
  },
  {
    title: '讲透企业级 Agent 权限落地：从提示词防越权，到数据库引擎硬锁死',
    summary: '我写过挺长的一篇企业级 Agent 权限实操，一路从靠提示词「劝」模型别越权，讲到怎么在数据库引擎层把边界彻底焊死。',
    date: '2026-12-14', views: null, likes: null, reposts: null,
    url: 'https://x.com/szw666888/status/2132435983140532720',
    internal: '/posts/enterprise-agent-permissions', internalLabel: '站内同名长文',
  },
  {
    title: '硅谷最离谱的一笔天价挖人',
    summary: '聊硅谷那笔天价挖人背后的条件和代价，顺便看看顶尖 AI 人才的身价到底是怎么被抬到这个份上的。',
    date: '2026-12-23', views: null, likes: null, reposts: null,
  },
  {
    title: '几百份 PDF 和会议纪要喂 Claude 当第二大脑，已经弱爆了',
    summary: '吐槽了一下把几百份 PDF 和会议纪要一股脑往 Claude 里塞的偷懒做法，顺便聊聊个人知识库到底该怎么重新理顺。',
    date: '2026-12-22', views: null, likes: null, reposts: null,
    internal: '/posts/enterprise-kb-document-cleaning', internalLabel: '站内长文：企业知识库的文档清洗',
  },
  {
    title: '拆解腾讯 WeClaw：生产级 Agent 难的不只是模型',
    summary: '看腾讯内部生产级 Agent 平台 WeClaw 的一年复盘，拆清楚业务团队真要搭生产底座时，模型之外还得兜住哪些脏活累活。',
    date: '2026-12-22', views: null, likes: null, reposts: null,
    internal: '/posts/five-harness-comparison', internalLabel: '站内长文：五个 Harness 的机制对比',
  },
  {
    title: '别在一个窗口里跟 AI 硬磕：土豆姐怎么让一排 Grok Bot 并行干活',
    summary: '围观 @poteto 怎么同时使唤一排 Grok Bot 干活——很多时候你觉得额度不够用、效率上不去，差的真不是套餐，是工作方式。',
    date: '2026-12-22', views: null, likes: null, reposts: null,
    internal: '/posts/claude-code-subagents-code-reviewer', internalLabel: '站内长文：Subagent 不是多开一个聊天框',
  },
  {
    title: '别光盯着换模型：决定 Agent 能不能干重活的 9 个工程模式',
    summary: '聊上下文压缩、记忆笔记、子 Agent、工具搜索、沙箱这 9 个工程模式——模型再强，缺了这几样，Agent 一干长活重活照样散架。',
    date: '2026-12-22', views: null, likes: null, reposts: null,
    internal: '/posts/context-window-as-cache', internalLabel: '站内长文：把上下文窗口当作缓存来设计',
  },
  {
    title: '黄仁勋的节日全员信',
    summary: '读完黄仁勋那封节日全员信随手聊了几句：同样是过节发邮件，跟普通老板的群发到底差在哪儿。',
    date: '2026-12-22', views: null, likes: null, reposts: null,
  },
];

const BLOG_DIRECTORIES = [
  {
    id: 'agent',
    shortLabel: 'AI Agents',
    eyebrow: 'DIRECTORY 01 · AI AGENTS',
    name: 'AI Agents 工程落地与安全',
    description: 'Demo 半小时就能拼一个，真正决定 Agent 能不能进生产环境的，是循环边界、权限锁死、MCP 安全与固定证据评测。',
    illustration: 'editorial-illustrations/cat-agent-engineering.jpg',
    illustrationAlt: '建筑制图工具、精密齿轮与护盾线条的手绘社论插画',
    posts: [
      { to: '/posts/mcp-tool-security', title: 'MCP 工具链的安全设计：工具不是越多越好', date: '2026.12.30' },
      { to: '/posts/enterprise-agent-permissions', title: '讲透企业级 Agent 权限落地：从提示词防越权，到数据库引擎硬锁死', date: '2026.12.29' },
      { to: POST_MULTI_AGENT_PATH, title: 'Multi-Agent 不是多开几个 Agent：从手撕 150 行到六个开源项目的拆解', date: '2026.11.15' },
      { to: POST_MINI_AGENT_PATH, title: '100 行代码写一个 Agent，手写 ReAct 循环', date: '2026.11.14' },
      { to: POST_ERP_AGENT_PATH, title: '给 ERP 接上自然语言查询，一次数据智能体实践手记', date: '2026.11.13' },
      { to: POST_SUBAGENTS_PATH, title: 'Subagent 不是多开一个聊天框', date: '2026.11.12' },
      { to: POST_AGENT_EVAL_PATH, title: '用固定证据评测已经上线的 Agent', date: '2026.11.11' },
    ],
  },
  {
    id: 'memory-rag',
    shortLabel: '记忆与 RAG',
    eyebrow: 'DIRECTORY 02 · MEMORY & RAG',
    name: '记忆系统、RAG 与企业知识库',
    description: '从把上下文窗口当缓存管，到 bge-m3 + Milvus 长期记忆、脏文档清洗与每句话都能溯源的可信知识库。',
    illustration: 'editorial-illustrations/cat-memory-rag.jpg',
    illustrationAlt: '拉开一格的木质图书馆卡片抽屉与索引卡片的手绘社论插画',
    posts: [
      { to: '/posts/enterprise-kb-document-cleaning', title: '企业知识库的文档清洗：脏数据是怎么把 RAG 拖垮的', date: '2026.12.30' },
      { to: '/posts/citable-knowledge-answers', title: '回答有据可查：让知识库的每句话都能溯源', date: '2026.12.30' },
      { to: POST_BGE_MILVUS_MEMORY_PATH, title: '给 Agent 装上长期记忆：bge-m3 向量加 Milvus，跑一遍就明白', date: '2026.11.20' },
      { to: POST_LANGCHAIN_MEMORY_PATH, title: 'LangChain 的长期记忆和短期记忆，46 行代码跑通', date: '2026.11.19' },
      { to: POST_AGENT_MEMORY_PATH, title: 'Agent 是怎么记住你的', date: '2026.11.17' },
      { to: POST_MEMORY_PATH, title: '把上下文窗口当作缓存来设计', date: '2026.11.10' },
    ],
  },
  {
    id: 'harness-infra',
    shortLabel: 'AI Infra',
    eyebrow: 'DIRECTORY 03 · AI INFRA & HARNESS',
    name: 'AI Infra、Harness 机制与源码拆解',
    description: '拆开 DSH、Pi、Codex、Claude Code、LangChain 这些智能体运行框架的底座，看清它们到底在管什么。',
    illustration: 'editorial-illustrations/cat-harness-geo.jpg',
    illustrationAlt: '光学棱镜折射光线落在卡片与微缩灯塔上的手绘社论插画',
    callout: {
      to: '/books/claude-code',
      badge: '配套电子书',
      title: '《Claude Code 源码精读》双轨电子书（12 章 + 附录）',
      desc: '实战上手 4 章 + 源码精读 8 章，拆透 1,987 个文件、上下文压缩与三层门控机制。',
    },
    posts: [
      { to: '/posts/five-harness-comparison', title: '五个 Harness 的机制对比：DSH、Pi、Codex、Claude Code、LangChain', date: '2026.12.30' },
      { to: '/posts/learnagentai-dsh-harness', title: '把一百万行源码做成一包卡片：图解 DSH 与 learnagentai 的做法', date: '2026.12.29' },
    ],
  },
  {
    id: 'geo-product',
    shortLabel: 'GEO 与产品',
    eyebrow: 'DIRECTORY 04 · SEO / GEO & PRODUCTS',
    name: 'SEO / GEO、AIGC 与产品复盘',
    description: '当 AI 夹在读者和作者中间，内容怎么同时被搜索引擎找到、被 AI 引用，以及我做 Radar、Canvasphere 和个人站的复盘。',
    illustration: 'editorial-illustrations/section-craftsail-book.jpg',
    illustrationAlt: '纸船驶过海图等高线与指南针的手绘社论插画',
    posts: [
      { to: '/posts/canvasphere-canvas-retrospective', title: 'Canvasphere 复盘：把 AIGC 做成一块画布', date: '2026.12.30' },
      { to: '/posts/personal-site-geo-playbook', title: '个人站点的 GEO 实操：sitemap、结构化数据与内链', date: '2026.12.30' },
      { to: '/posts/craftsail-radar-breakout-posts', title: '在别人之前发现爆款帖子：为什么要看倍数，不看大号', date: '2026.12.29' },
      { to: '/posts/seo-to-geo-cited-by-ai', title: '从 SEO 到 GEO：内容怎么同时被搜索引擎和 AI 引用', date: '2026.12.29' },
      { to: POST_PATH, title: '把个人网站当作一个长期项目', date: '2026.11.09' },
    ],
  },
];

const TOTAL_BLOG_POSTS = BLOG_DIRECTORIES.reduce((sum, dir) => sum + dir.posts.length, 0);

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
  const [activeDir, setActiveDir] = useState('all');

  usePageMeta(
    'shane wei · 个人网站',
    'shane wei（X 账号 @szw666888）的个人网站。Craftsail 联合创始人，做企业级 AI Agent、MCP 工具链、企业知识库与安全评测，收录分目录原创专栏与 CraftSail 出海运营手册。'
  );
  useReveal();

  const visibleDirs =
    activeDir === 'all'
      ? BLOG_DIRECTORIES
      : BLOG_DIRECTORIES.filter((dir) => dir.id === activeDir);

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

          <section className="ed-section ed-reveal" id="craftsail-handbook">
            <h2>出海运营手册（新收录）</h2>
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
                  src={`${process.env.PUBLIC_URL}/editorial-illustrations/section-craftsail-book.jpg`}
                  alt="纸船驶向出海海图与指南针的手绘社论插画"
                  loading="lazy"
                  decoding="async"
                />
              </Link>
            </div>
          </section>

          <section className="ed-section ed-reveal" id="posts">
            <h2>原创专栏目录</h2>
            <p className="ed-section-lead">
              站内 {TOTAL_BLOG_POSTS} 篇原创长文按主题拆成四个目录，外加一本《Claude Code 源码精读》电子书。可以点下面标签单看某一块，也可以直接顺着目录卡片往下扫。
            </p>
            <nav className="ed-filter-bar" aria-label="原创专栏目录筛选">
              <button
                type="button"
                className={`ed-filter-pill${activeDir === 'all' ? ' is-active' : ''}`}
                onClick={() => setActiveDir('all')}
              >
                全部专栏
                <span className="ed-filter-count">{TOTAL_BLOG_POSTS}</span>
              </button>
              {BLOG_DIRECTORIES.map((dir) => (
                <button
                  key={dir.id}
                  type="button"
                  className={`ed-filter-pill${activeDir === dir.id ? ' is-active' : ''}`}
                  onClick={() => setActiveDir(dir.id)}
                >
                  {dir.shortLabel}
                  <span className="ed-filter-count">{dir.posts.length}</span>
                </button>
              ))}
            </nav>

            <div className="ed-shelf-stack">
              {visibleDirs.map((dir) => (
                <article key={dir.id} className="ed-shelf-card" id={`cat-${dir.id}`}>
                  <header className="ed-shelf-head has-art">
                    <div className="ed-shelf-head-text">
                      <p className="ed-eyebrow">{dir.eyebrow}</p>
                      <h3 className="ed-shelf-title">
                        {dir.name}
                        <span className="ed-shelf-badge">{dir.posts.length} 篇</span>
                      </h3>
                      <p className="ed-shelf-desc">{dir.description}</p>
                    </div>
                    <div className="ed-shelf-art">
                      <img
                        src={`${process.env.PUBLIC_URL}/${dir.illustration}`}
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
                      <li key={post.to}>
                        <Link to={post.to}>{post.title}</Link>
                        <time dateTime={post.date.replaceAll('.', '-')}>{post.date}</time>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>

          <section className="ed-section ed-reveal" id="reading-paths">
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

          <section className="ed-section ed-reveal" id="projects">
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

          <section className="ed-section ed-reveal" id="open-source">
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

          <section className="ed-section ed-reveal" id="x-posts">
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

          <section className="ed-section ed-reveal" id="now">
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

          <section className="ed-section ed-reveal" id="more">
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
      dek="动手改版之前，我先问了自己一句：几年之后，我还愿不愿意推门回到这里？"
      dateTime="2026-11-09"
      date="2026 年 11 月 9 日"
      readingTime="约 6 分钟"
      metaDescription="从一次个人网站改版出发，聊聊怎么把写作、减法设计和长期维护当成一件事来做。"
      toc={POST_TOC}
      references={POST_REFERENCES}
      appendixSections={POST_APPENDIX}
    >
      <p>这次动手改版之前，我没急着看模板，先问了自己一个挺直白的问题：几年以后，我还愿不愿意回到这里？</p>
      <p>说实话，这个问题一抛出来，手里一堆纠结瞬间就散了。加不加炫酷动效、换不换新花样，全往后靠。我想留下的，其实就只是一个自己愿意常回来干活的角落——写了点什么，顺手放上去；别人点进来读，眼睛不累；哪天想改两行字，打开编辑器就能直接动，不犯怵。</p>
      <img
        src={`${process.env.PUBLIC_URL}/personal-website-as-long-term-project-illustrations/01-door-key.png`}
        alt="小黑抱着一把大钥匙站在半开的门前，门上挂着还回来吗的牌子"
        width="2048"
        height="1152"
        decoding="async"
      />
      <p>很多人做个人网站，脑子里想的其实是一张线上名片：头像一摆，简历一贴，下面挂几个社交链接，齐活儿，关门大吉，一年半载不再碰它。我挺理解这种做法的，省事嘛。但名片终究是递给别人扫一眼的，网站不一样，它能留东西。把过程留下来，把不同时候的想法连起来，过两年再翻回去，你自己到底长进了没有、当年笃定的判断后来有没有被打脸，一眼就能看清。</p>

      <Heading id="corner">一个属于自己的角落</Heading>
      <p>现在的社交信息流，东西来得太快，走得也太快了。你吭哧吭哧写了一篇东西发出去，没两天就被下一波热点盖得严严实实。但在自己的网站上，没有那条催命的时间线，也没人按着你的头让你立刻表态。</p>
      <p>一篇没想透的笔记，可以先写一半存在这儿，过俩月想明白了再补齐；旧项目上线之后出了什么新岔子，随时回来补一段复盘；当年拍胸脯下的结论，后来发现错了，直接改，改完还能把前因后果留在原地。</p>
      <p>这么一点点攒下去，网站就不再是一个对外展示的橱窗，它成了一套只属于你自己的个人档案。哪天脑子乱了，推门进来翻一翻，挺踏实的。</p>
      <blockquote>
        <p>不必把网站一次做到「完成」。它更应该是一个可以不断回去工作的地方。</p>
      </blockquote>
      <img
        src={`${process.env.PUBLIC_URL}/personal-website-as-long-term-project-illustrations/03-comparison-wind-archive.png`}
        alt="左边风把纸片吹走，右边一只手把纸片放进档案盒，信息流吹走，网站留下"
        width="2048"
        height="1152"
        decoding="async"
      />

      <Heading id="reading">先让内容易读</Heading>
      <p>聊到排版，很多人第一反应是「好不好看」，但我觉得排版首先是个阅读问题，其次才轮到风格。所以这个站干脆只留一个居中的内容栏，每行字数收紧，标题、正文、日期和链接按同一个节奏往下走。没有密密麻麻的卡片墙，也没有为了把宽屏填满而硬塞进去的分栏。</p>
      <p>真正花心思的地方，其实都挺不显眼的——栏宽、行距、层级、颜色，各守一小块地盘：</p>
      <ul>
        <li><strong>栏宽定下来。</strong>眼睛读完一行往回扫的时候，不用在一整屏长行里费劲找下一行的开头。</li>
        <li><strong>行距给够。</strong>段落有长有短，字跟字之间照样能喘口气，不会糊成一堵黑墙。</li>
        <li><strong>标题只管定位，正文只管表达。</strong>至于日期、标签这些辅助信息，乖乖退到后面去就行。</li>
        <li><strong>颜色克制一点。</strong>链接和重点让人一眼认得出，但绝不跳出来抢正文的戏。</li>
      </ul>
      <p>手机端也是一样的道理。窄屏绝不是拿桌面版硬缩一下就完事——头像和介绍改成上下排，日期挪到标题底下，左右留白收紧，唯独正文的行距，一格都没动。读起来舒服，比什么花活都实在。</p>

      <Heading id="subtraction">设计是不断的减法</Heading>
      <p>逛别人好看的个人网站时，最容易抄走的其实是皮毛：用的什么字体、什么配色、头像摆左还是摆右，三分钟就能照搬一套。但我看的时候，会多留一个心眼——这个页面上，有几个元素在同时冲我喊「先看我」？</p>
      <p>这次改版，我就是从这儿下刀的。花里胡哨的装饰全砍了，导航栏只留「关于」和「文章」，文章列表也退回到最老派的「标题 + 日期」。首页不再拼命想向路过的人证明自己有多丰富、多能干，结果挺有意思的——东西少了，真正想让人看的那几样，反而一下就亮出来了。</p>
      <p>当然，做减法不是要把所有网站削成千篇一律的极简样板间。头像插画我留着，中文阅读节奏留着，偏暖的那层纸张底色也留着。克制不是没个性，是让个性站在该站的地方，其余不相干的，统统往边上站。</p>
      <img
        src={`${process.env.PUBLIC_URL}/personal-website-as-long-term-project-illustrations/02-remove-flags.png`}
        alt="小黑踮脚把页面上多余的小旗一面面摘下来，只留关于和文章两面"
        width="2048"
        height="1152"
        decoding="async"
      />

      <Heading id="writing">写文章，也是在整理经验</Heading>
      <p>坦白讲，写文章对我自己最直接的好处，不是涨粉，而是逼着自己把脑子里那种「我好像懂了」的模糊感觉，硬译成一段陌生人也能读明白的人话。一个项目当初为什么要开、为什么选了 A 没选 B、中间哪一步判断跑偏了——你要是不落到纸面上，这些经验永远是一团浆糊，下次换个场景照样踩同一个坑。</p>
      <p>所以我更想在这里多记中间摇摆的过程，少晒最后那个光鲜的成品。很多时候，一次真实的取舍、一个没绕过去的坑，比一份四平八稳的漂亮结论管用得多。</p>
      <p>写着写着，文字就成了这个网站里最结实的那面墙。设计负责让人愿意读下去，项目证明你确实干过活，但只有持续写下来的字，能把不同年份里的那个自己，一根线串起来。</p>
      <img
        src={`${process.env.PUBLIC_URL}/personal-website-as-long-term-project-illustrations/04-infographic-text-wall.png`}
        alt="三块文字砖砌成的墙：设计帮人读下去、项目证明做过什么、文字最结实，文字把不同时间里的自己连起来"
        width="2048"
        height="1152"
        decoding="async"
      />

      <p>后来还补了一条新变化：现在写东西，读你文章的除了人，还多了一位新读者——AI。它会替人扫完网页再拼成答案，想让自己的字被它准确引用，文章本身就得写得清楚、结构分明。这事我后来单独写了一篇<Link to="/posts/seo-to-geo-cited-by-ai">《从 SEO 到 GEO：内容怎么同时被搜索引擎和 AI 引用》</Link>，感兴趣可以连着这篇一块看。</p>

      <Heading id="maintain">小步发布，长期维护</Heading>
      <p>把网站当长期项目来做，还有个特别省心的心态：你根本不用一上来就把未来三年的功能全规划明白。步子迈小一点，反倒走得远。先让一篇文章读起来顺眼，再把文章列表加上；手机上刷着舒服了，再慢慢考虑更复杂的交互。</p>
      <p>下面这三条对照，都是这篇里聊过的取舍，可以点着切换看看。最后一条直接照着文末附录的改版记录来的，日期和做法都对得上。</p>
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
              body: '几年以后，我还愿不愿意回到这里？留下的是三件更基础的事：写点什么，让人读得舒服，并且让下一次更新足够容易。',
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
      <p>每次发布都只改一小块，顺手留好下次动手的接口，过几个月再回来打开仓库，才不会对着一个又重又陌生的庞然大物发呆。维护的心理门槛降下来了，更新这件事才真的会发生。</p>
      <p>下一次更新不用急着赶。等手头又有真折腾出来的东西了，再回来写就行。</p>
    </PostLayout>
  );
}
