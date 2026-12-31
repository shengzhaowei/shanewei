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

首页海图上每个专题是一座岛，每篇文章是一座灯塔；完整列表在 `/posts`。原有 `/posts/*` 永久链接不变：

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

### 4. 开源贡献与 X 精选（`/about`）

- **开源贡献**：展示截至 2026 年 12 月 31 日在 10 个上游开源项目合并的 87 个 PR（WeKnora、AgentScope、AG2、CubeSandbox、google/adk-python 等）
- **在 X 上写什么**：收录 `@szw666888` 热门技术拆解的中文摘要与对应站内长文跳转

---

## 视觉与功能特性

- **海图首页（`src/scripts/chart.js`）**：开一艘纸船去各个专题岛，灯塔是文章，浮标是开源项目，漂流瓶是 X 帖子。按住海面、方向键或底部地名栏都能航行。页面内容全部在 HTML 里，浏览器不支持 WebGL2 或没有 JavaScript 时，就是一页普通目录
- **暖纸社论排版**：基于 `#fffdf8` 纸底、墨色正文与 `#8c4a35` 陶土色点缀，支持系统偏好跟随与手动浅/深色模式切换
- **论文级阅读器（`PostLayout`）**：宽屏左侧粘性目录、标题 `#` 锚点、顶部阅读进度条、正文图片点击全屏灯箱、文末固定「参考文献与阅读」与「附录」、打印样式优化
- **双轨电子书阅读器（`BookLayout`）**：左全书目录、右本页大纲、章节上下翻页、`F` 键沉浸阅读模式
- **零依赖 Markdown 渲染器（`MarkdownRenderer`）**：专为 `craftsail-book` 定制，支持 GFM 表格、代码块、图片、站内相对路径链接自动重写，以及自动提取左侧粘性目录
- **轻量交互图表组件（`src/figures/`）**：内置 `Compare`、`DotGrid`、`LineChart`、`MetricChart`，只渲染正文出现过的真实数据。静态图随 HTML 输出，滚到附近才加载 React 接上交互
- **SEO & GEO 就绪**：每页都是完整 HTML，有自己的标题、描述、`canonical`、JSON-LD 和 1200×630 分享图；`sitemap.xml`、`rss.xml`、`llms.txt` 构建时自动生成；不存在的网址返回真正的 404

---

## 目录结构

```text
.
├── public/                         # 原样发布的文件
│   ├── editorial-illustrations/    # 专栏与手册的 4 张社论风插画
│   ├── craftsail-book-assets/      # craftsail-book 原文封面与后台截图（14 张）
│   ├── *-illustrations/            # 各篇原创博客配图
│   ├── _redirects  _headers        # 旧网址跳转、静态资源缓存
│   └── robots.txt
├── src/
│   ├── pages/                      # 一个文件对应一类网址，含 sitemap / rss / llms.txt / 分享图
│   ├── layouts/                    # 页面外壳：<head>、SEO 标签、字体
│   ├── lib/                        # 站点信息、文章清单、结构化数据、分享图、海图岛屿
│   ├── data/                       # 专栏目录、开源贡献、X 精选
│   ├── scripts/                    # 浏览器端脚本：chart.js 海图、reader.js 阅读器、figures.js 交互图
│   ├── styles/                     # chart.css 海图、editorial.css 阅读页、book.css 电子书、base.css 基础重置
│   ├── components/                 # 关于页、专栏目录页
│   ├── PostLayout.jsx              # 文章详情页通用布局（吸顶导航、粘性目录、灯箱、附录）
│   ├── posts/                      # 20 篇原创长文，按专题分 4 个子目录
│   ├── craftsail-book/             # CraftSail 出海运营手册（32 篇，分 4 个子目录）
│   ├── books/                      # 《Claude Code 源码精读》双轨电子书
│   └── figures/                    # 交互图组件（Compare / DotGrid / LineChart / MetricChart）
├── scripts/
│   ├── optimize-images.mjs         # 构建后把正文 PNG / JPG 转成 WebP 并补上宽高
│   └── check-site.mjs              # npm test：检查标题、canonical、链接、锚点、图片、sitemap
├── ARTICLE_GUIDE.md                # 文章详情页与图表统一生成规范
├── CONTENT-MAP.md                  # 五大方向内容支柱与内链规划
├── astro.config.mjs
└── wrangler.jsonc                  # Cloudflare Workers 静态资源配置
```

---

## 技术栈

- **框架**：Astro 7 静态输出，文章与电子书用 React 组件写，构建时渲染成 HTML
- **首页海图**：three.js，在浏览器空闲时才加载
- **字体**：Instrument Serif、Inter；海图标题用思源宋体与思源黑体的子集
- **托管**：Cloudflare Workers（Static Assets）

---

## 本地开发与构建

需要 Node.js 22.23.4 或更新版本。

```bash
npm install
npm start          # 本地开发，http://localhost:3000
npm run build      # 生产构建，输出到 build/
npm test           # 检查 build/ 里的成品页面，要先构建
```

开发模式下图片是原图；WebP 转换和宽高只在 `npm run build` 时处理。

---

## 部署到 Cloudflare Workers

`wrangler.jsonc` 里有两项决定网址行为：`html_handling: "drop-trailing-slash"` 让 `/posts/x` 直接返回 `posts/x.html`，`not_found_handling: "404-page"` 让不存在的网址返回 `404.html` 和 404 状态码。

```bash
npm run preview    # 构建并在本地用 wrangler 预览
npm run deploy     # 构建并部署到 Cloudflare Workers
```

Cloudflare 控制台里的配置保持不变：

- **Build command**：`npm run build`
- **Build output directory**：`build`
- **Deploy command**：`npx wrangler deploy`
- `wrangler.jsonc` 中的 `"name": "myblog"` 保留不动，避免生成新的 Worker 服务而断开现有自定义域名绑定。

> 注意：`public/_redirects` 只放旧网址跳转。不要加 `/* /index.html 200` 这类整站回退，Cloudflare 会判定为无限循环并拒绝发布，搜索引擎也会把不存在的网址当成正常页面。

---

## 写作与维护约定

- 新增原创博客请遵循 [ARTICLE_GUIDE.md](ARTICLE_GUIDE.md)（复用 `PostLayout`，确保 `TOC_ITEMS` 与 `<Heading id>` 一一对应、图表仅呈现正文真实数据）
- 站点内容支柱与内链策略见 [CONTENT-MAP.md](CONTENT-MAP.md)
- 文章放进 `src/posts/<目录>/` 并填好 `meta` 就会自动上线，不用登记路由、列表和 `sitemap.xml`
- 首页海图标题和岛名用的是字体子集，改了 `src/lib/isles.js` 的岛名、海域名或首页标题后，新字会退回系统字体；分享图标题里的生僻字如果不在字体里，构建日志会警告。两种情况都用 `pyftsubset <完整字体> --text="需要的字"` 重新裁剪 `src/assets/fonts/` 里对应的文件（思源宋体 Black、思源黑体 ExtraBold）
