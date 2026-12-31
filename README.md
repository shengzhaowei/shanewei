# shanewei

**Shane Wei（[@szw666888](https://x.com/szw666888)）的个人网站与长期工程笔记站**

线上地址：[shengzhaowei.me](https://shengzhaowei.me/) · X：[@szw666888](https://x.com/szw666888) · GitHub：[shengzhaowei](https://github.com/shengzhaowei) · Craftsail：[craftsail.com](https://craftsail.com/) · 图解 DSH：[learnagentai.top](https://www.learnagentai.top/)

---

## 这是什么

我有 2 年 AI 开发经验，白天在企业一线做 Agent、MCP 工具链、企业知识库与安全评测，工作之外是 [Craftsail](https://craftsail.com/zh-cn/radar/) 联合创始人，也是 [learnagentai.top](https://www.learnagentai.top/) 作者。

我不把个人网站当成一张写完就吃灰的线上名片，而是当成一个可以长期回来写字、复盘、沉淀手艺的工作台。站内聚焦五个方向：**AI Agents、AI Infra、RAG、AIGC、SEO/GEO**，只保留亲自做过、踩过坑、经得起回头看的实操记录。

---

## 站内内容地图

目前全站内容按专题拆为多级目录，不再堆在单一列表里：

### 1. 原创专栏目录（20 篇）

首页支持按四个专题目录卡片筛选浏览，保留原有 `/posts/*` 永久链接不变：

| 目录 | 篇数 | 核心主题 |
| --- | --- | --- |
| **AI Agents 工程落地与安全** | 7 篇 | 100 行手写 ReAct、Multi-Agent 源码拆解、Subagent 隔离、ERP 数据智能体、企业级权限硬锁死、MCP 工具链安全、固定证据评测 |
| **记忆系统、RAG 与企业知识库** | 6 篇 | 把上下文窗口当缓存管、Agent 记忆系统实现、LangChain 长短期记忆、bge-m3 + Milvus 向量记忆、脏文档清洗、每句话可溯源的知识库 |
| **AI Infra、Harness 机制与源码拆解** | 2 篇 | 图解百万行 DeepSeek Harness（DSH）、五大 Harness（DSH / Pi / Codex / Claude Code / LangChain）机制横评 |
| **SEO / GEO、AIGC 与产品复盘** | 5 篇 | 从 SEO 到 GEO、个人站点 GEO 实操、Craftsail Radar 异常爆款逻辑、Canvasphere AIGC 画布复盘、把个人网站当长期项目 |

### 2. CraftSail 出海运营手册（`/craftsail-book`，32 篇）

同步并结构化收录 [craftsail/craftsail-book](https://github.com/craftsail/craftsail-book) 全部中文实操文章及配图，拆为 4 个独立分目录：

- **增长与商业化（`growth/`，13 篇）**：把运营当成一道建模题、流量公式与阶段权重、账号增长公式、PMF 验证与前 100 用户、工具产品出海运营与看数据、目录站与 awesome 列表、找社区、冷外联、出海收款、广告变现、iOS 开发者账号与上架实操
- **SEO 与 AI 搜索收录（`seo/`，9 篇）**：SEO 落地、SEO 监测、新站监测、GSC 与 Bing 接入操作、Bing 收录、小语种搜索引擎收录、AI 推荐监测、外链建设、SEO 术语表
- **建站与工程接入（`site/`，1 篇）**：Google 与 GitHub 的 OAuth 登录（PKCE + state 与账号合并边界）
- **海外一手参考译文（`reference/`，9 篇）**：2026 年 GSC 数据异常全景、GA4 做 SEO 分析、GSC 效果报告、第二页关键词冲刺、源码版本控制重设计、Startup Guide 四部曲

### 3. 《Claude Code 源码精读》双轨电子书（`/books/claude-code`，12 章 + 附录）

- **实战上手（`P01`–`P04`，4 章）**：十分钟跑通还原版、1,987 个文件分工、一次问答循环与阅读红线
- **源码精读（`M01`–`M08`，8 章）**：开篇结论、终端电子宠物、永不关机模式、云端深度规划、多智能体编排、远程控制桥接、三层门控清单、工具与权限系统
- **附录**：数字核对、命令与环境变量速查、源码行号对照与未核实清单

### 4. 开源贡献与 X 精选

- **开源贡献**：展示截至 2026 年 12 月 31 日在 10 个上游开源项目合并的 87 个 PR（WeKnora、AgentScope、AG2、CubeSandbox、google/adk-python 等）
- **在 X 上写什么**：收录 `@szw666888` 热门技术拆解的中文摘要与对应站内长文跳转

---

## 视觉与功能特性

- **暖纸社论排版**：基于 `#fffdf8` 纸底、墨色正文与 `#8c4a35` 陶土色点缀，支持系统偏好跟随与手动浅/深色模式切换
- **论文级阅读器（`PostLayout`）**：宽屏左侧粘性目录、标题 `#` 锚点、顶部阅读进度条、正文图片点击全屏灯箱、文末固定「参考文献与阅读」与「附录」、打印样式优化
- **双轨电子书阅读器（`BookLayout`）**：左全书目录、右本页大纲、章节上下翻页、`F` 键沉浸阅读模式
- **零依赖 Markdown 渲染器（`MarkdownRenderer`）**：专为 `craftsail-book` 定制，支持 GFM 表格、代码块、图片、站内相对路径链接自动重写，以及自动提取左侧粘性目录
- **轻量交互图表组件（`src/figures/`）**：内置 `Compare`、`DotGrid`、`LineChart`、`MetricChart`，只渲染正文出现过的真实数据
- **SEO & GEO 就绪**：完整 `canonical`、Open Graph、Twitter Card、Person JSON-LD、`robots.txt` 与全站 `sitemap.xml`

---

## 目录结构

```text
.
├── public/
│   ├── editorial-illustrations/    # 首页与手册定制的 4 张暖纸水墨社论风插画
│   ├── craftsail-book-assets/      # craftsail-book 原文封面与后台截图（14 张）
│   ├── *-illustrations/            # 各篇原创博客配图
│   ├── avatar.svg                  # 站点头像与图标
│   ├── index.html                  # SEO / Open Graph / JSON-LD 元数据
│   ├── robots.txt
│   └── sitemap.xml                 # 含首页、20 篇专栏、电子书与 32 篇出海手册
├── src/
│   ├── App.js                      # 全站路由入口（兼容所有既有 /posts/* 链接）
│   ├── Editorial.jsx               # 首页多目录排版、X 精选、开源贡献与《把个人网站当作一个长期项目》
│   ├── PostLayout.jsx              # 文章详情页通用布局（吸顶导航、粘性目录、灯箱、附录）
│   ├── editorial.css               # 站点与手册阅读器样式（浅/深色主题）
│   ├── book.css                    # 电子书样式
│   ├── posts/                      # 19 篇原创技术博客（按主题拆为 4 个子目录）
│   │   ├── agent/                  # AI Agents 工程落地与安全（7 篇）
│   │   ├── memory-rag/             # 记忆系统、RAG 与企业知识库（6 篇）
│   │   ├── harness-infra/          # AI Infra 与 Harness 拆解（2 篇）
│   │   └── geo-product/            # SEO / GEO、AIGC 与产品复盘（4 篇）
│   ├── craftsail-book/             # CraftSail 出海运营手册（32 篇，分 4 个子目录）
│   │   ├── catalog.js              # 手册分类、阅读顺序与上下篇索引
│   │   ├── MarkdownRenderer.jsx    # 零依赖 Markdown 渲染与 TOC 提取器
│   │   ├── CraftsailBookPage.jsx   # 手册总目录页与单篇阅读页
│   │   ├── growth/                 # 增长与商业化（13 篇）
│   │   ├── seo/                    # SEO 与 AI 搜索收录（9 篇）
│   │   ├── site/                   # 建站与工程接入（1 篇）
│   │   └── reference/              # 海外一手参考译文（9 篇）
│   ├── books/                      # 《Claude Code 源码精读》双轨电子书
│   │   ├── BookLayout.jsx
│   │   ├── ClaudeCodeBook.jsx
│   │   └── claudeCodeBookData.jsx
│   └── figures/                    # 交互式数据图表组件（Compare / DotGrid / LineChart / MetricChart）
├── ARTICLE_GUIDE.md                # 文章详情页与图表统一生成规范
├── CONTENT-MAP.md                  # 五大方向内容支柱与内链规划
├── wrangler.jsonc                  # Cloudflare Workers 静态资源与 SPA 回退配置
└── package.json
```

---

## 技术栈

- **前端框架**：React 18 + React Router v6
- **样式体系**：自写社论样式（`editorial.css` / `book.css`）+ Tailwind CSS 工具类
- **字体**：Instrument Serif / EB Garamond + Inter / 系统中文无衬线字体
- **托管与路由**：Cloudflare Workers（Static Assets + `single-page-application` 回退）

---

## 本地开发与构建

```bash
# 安装依赖
npm install

# 启动本地开发服务器（默认 http://localhost:3000）
npm start

# 生产构建（输出至 build/）
npm run build

# 严格模式构建（与 CI 一致，任何 ESLint 警告均视为失败）
CI=true npm run build
```

---

## 部署到 Cloudflare Workers

仓库自带 `wrangler.jsonc`，通过 `assets.not_found_handling = "single-page-application"` 让 React Router 的所有客户端路由（`/posts/*`、`/craftsail-book/*`、`/books/claude-code/*`）在直接访问或刷新时自动回退到 `index.html`。

```bash
npm run preview    # 构建并在本地用 wrangler 预览
npm run deploy     # 构建并部署到 Cloudflare Workers
```

Cloudflare 控制台里的配置保持不变：

- **Build command**：`npm run build`
- **Build output directory**：`build`
- **Deploy command**：`npx wrangler deploy`
- `wrangler.jsonc` 中的 `"name": "myblog"` 保留不动，避免生成新的 Worker 服务而断开现有自定义域名绑定。

> 注意：不要添加 Netlify 式的 `public/_redirects`（`/* /index.html 200`），Cloudflare Workers 会将其判定为无限循环并拒绝发布，SPA 回退统一交给 `wrangler.jsonc`。

---

## 写作与维护约定

- 新增原创博客请遵循 [ARTICLE_GUIDE.md](ARTICLE_GUIDE.md)（复用 `PostLayout`，确保 `TOC_ITEMS` 与 `<Heading id>` 一一对应、图表仅呈现正文真实数据）
- 站点内容支柱与内链策略见 [CONTENT-MAP.md](CONTENT-MAP.md)
- 新增页面路由后同步更新 `public/sitemap.xml`
