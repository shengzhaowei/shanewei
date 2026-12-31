# shanewei 内容地图（2026-12-30）

这份地图把现有 14 篇和第二轮新增 6 篇（合计 20 篇），放进 X 简介里的五个方向：SEO/GEO、AI Agents、AI Infra、RAG、AIGC。每个方向是一个主题支柱，支柱下面是一串互相链接的长青文章。搜索引擎和 AI 都靠这种结构理解「这个人在这个方向上写了一整套东西」，而不是散落的单篇。

## 现有 10 篇（2026-11-09 至 2026-11-20）

| 日期 | 标题 | 路由 | 主支柱 |
| --- | --- | --- | --- |
| 2026-11-20 | 给 Agent 装上长期记忆：bge-m3 向量加 Milvus，跑一遍就明白 | `/posts/bge-m3-milvus-long-term-memory` | RAG |
| 2026-11-19 | LangChain 的长期记忆和短期记忆，46 行代码跑通 | `/posts/langchain-long-short-term-memory` | RAG |
| 2026-11-17 | Agent 是怎么记住你的 | `/posts/agent-memory-implementation` | AI Agents |
| 2026-11-15 | Multi-Agent 不是多开几个 Agent：从手撕 150 行到六个开源项目的拆解 | `/posts/multi-agent-guide` | AI Agents |
| 2026-11-14 | 100 行代码写一个 Agent，手写 ReAct 循环 | `/posts/mini-agent-100-lines` | AI Infra |
| 2026-11-13 | 给 ERP 接上自然语言查询，一次数据智能体实践手记 | `/posts/erp-agent-chatbi` | AI Agents |
| 2026-11-12 | Subagent 不是多开一个聊天框 | `/posts/claude-code-subagents-code-reviewer` | AI Infra |
| 2026-11-11 | 用固定证据评测已经上线的 Agent | `/posts/agent-evaluation-with-fixed-evidence` | AI Agents |
| 2026-11-10 | 把上下文窗口当作缓存来设计 | `/posts/context-window-as-cache` | AI Infra |
| 2026-11-09 | 把个人网站当作一个长期项目 | `/posts/personal-website-as-long-term-project` | SEO/GEO（站点本身） |

## 新增 4 篇（2026-12-29）

| 标题 | 路由 | 主支柱 | 补的缺口 |
| --- | --- | --- | --- |
| 在别人之前发现爆款帖子：为什么要看倍数，不看大号 | `/posts/craftsail-radar-breakout-posts` | SEO/GEO | 把 Craftsail 和增长方法写进博客，支柱第一次有了产品落点 |
| 从 SEO 到 GEO：内容怎么同时被搜索引擎和 AI 引用 | `/posts/seo-to-geo-cited-by-ai` | SEO/GEO | 支柱的纲领文，解释本站和 handbook 为什么这样写 |
| 讲透企业级 Agent 权限落地：从提示词防越权，到数据库引擎硬锁死 | `/posts/enterprise-agent-permissions` | AI Agents | 支柱里最重的一篇一手经验，权限此前完全没写过 |
| 把一百万行源码做成一包卡片：图解 DSH 与 learnagentai 的做法 | `/posts/learnagentai-dsh-harness` | AI Infra | 把 learnagentai 写进博客，Harness 主题有了完整入口 |


## 第二轮新增 6 篇（2026-12-30）

| 标题 | 路由 | 主支柱 | 补的缺口 |
| --- | --- | --- | --- |
| Canvasphere 复盘：把 AIGC 做成一块画布 | `/posts/canvasphere-canvas-retrospective` | AIGC | 支柱第一篇成文，画布形态判断与产品坑 |
| MCP 工具链的安全设计：工具不是越多越好 | `/posts/mcp-tool-security` | AI Agents | 权限文的工具层续篇 |
| 五个 Harness 的机制对比：DSH、Pi、Codex、Claude Code、LangChain | `/posts/five-harness-comparison` | AI Infra | 横向对比成文，复用 learnagentai 五门课 |
| 企业知识库的文档清洗：脏数据是怎么把 RAG 拖垮的 | `/posts/enterprise-kb-document-cleaning` | RAG | 企业知识库整块的第一篇，清洗与元数据 |
| 回答有据可查：让知识库的每句话都能溯源 | `/posts/citable-knowledge-answers` | RAG | 可信问答，引用、证据链、拒答、对齐 |
| 个人站点的 GEO 实操：sitemap、结构化数据与内链 | `/posts/personal-site-geo-playbook` | SEO/GEO | 纲领文的实操篇，本站真实动作教程 |

第二轮后支柱现状：SEO/GEO 4 篇、AI Agents 6 篇、AI Infra 5 篇、RAG 4 篇、AIGC 1 篇。AIGC 仍最薄，下一篇优先补生成式画布交互或内容生产流程。首页新增「阅读路径」三条线（Agent 落地、知识库、内容增长），旧文回链已补 5 处（个人网站文→SEO 到 GEO、评测文→权限文、ERP 文→权限文、100 行文→图解 DSH、Subagent 文→五 Harness 对比）。

## 五个支柱的现状与缺口

### SEO/GEO

现在有个人网站那篇打底，加上新增的 Craftsail 倍数文和 SEO 到 GEO 纲领文，一共 3 篇，方向立住了。还缺的是可执行层面的文章：内容选题怎么找、一篇文章怎么从草稿变成可被引用的成品、handbook 那种主题集群怎么组织。下一篇建议写选题池里的「异常爆款的拆解方法」，和 Craftsail 文形成方法加实操的配对。

### AI Agents

这是最厚的一根支柱：记忆、Multi-Agent、ERP 数据智能体、评测，再加上新增的权限文，一共 5 篇，覆盖了从能力到落地的链条。还缺的是工具链和安全评测的成文：MCP 工具怎么设计才安全、Agent 上线后怎么持续评测。下一篇建议写「MCP 工具链的安全设计」，正好接在权限文后面。

### AI Infra

现在有 100 行 Agent、Subagent、上下文窗口，再加上新增的图解 DSH，一共 4 篇，主题是运行框架。还缺的是横向对比的成文和成本话题：五个 Harness 的机制对比可以单独成篇，上下文成本怎么算也值得写。下一篇建议写「五个 Harness 的机制对比」，直接复用 learnagentai 的对比内容。

### RAG

现在有 bge-m3 加 Milvus、LangChain 记忆两篇，都是记忆和向量检索的实操。还缺企业知识库这一整块：文档怎么清洗、权限怎么跟检索结合、回答怎么做到有据可查。下一篇建议写「企业知识库的文档清洗」，这是企业落地里最脏也最值钱的一段。

### AIGC

这是最薄的一根支柱，目前只有首页项目区提到的 Canvasphere，没有成文。还缺 Canvasphere 的产品复盘、生成式画布的交互设计、AIGC 内容生产流程。下一篇建议先写「Canvasphere 复盘」，把支柱的第一根桩打下去，再谈后面的。

## 后续 12 篇选题池

每篇给标题、一句话角度、目标读者。顺序大致按支柱补缺的优先级排，不必严格照此发。

1. **异常爆款拆解：一条小号爆款帖子的完整复盘**，拿一条真实跑出来的帖子，从倍数、开头、结构拆到可复制的写法。目标读者：写内容的人、做增长的人。
2. ~~**MCP 工具链的安全设计：工具不是越多越好**~~（已写，2026-12-30），从权限文往下走，讲工具注册、入参校验和写操作确认。目标读者：做企业 Agent 的工程师。
3. ~~**五个 Harness 的机制对比：DSH、Pi、Codex、Claude Code、LangChain**~~（已写，2026-12-30），把 learnagentai 的对比做成博客长文。目标读者：学 Agent 框架的工程师。
4. ~~**企业知识库的文档清洗：脏数据是怎么把 RAG 拖垮的**~~（已写，2026-12-30），讲清洗、切分、元数据标记的实操。目标读者：做知识库和 RAG 的团队。
5. ~~**Canvasphere 复盘：把 AIGC 做成一块画布**~~（已写，2026-12-30），讲画布形态为什么适合生成式内容、踩过什么坑。目标读者：做 AIGC 产品的人。
6. ~~**回答有据可查：让知识库的每句话都能溯源**~~（已写，2026-12-30），讲引用标注、证据链和可信问答的设计。目标读者：做企业问答的工程师。
7. **上下文成本账：你的 Agent 每一轮在烧多少钱**，讲上下文组装、缓存和成本控制。目标读者：管 Agent 成本的团队。
8. ~~**个人站点的 GEO 实操：sitemap、结构化数据与内链**~~（已写，2026-12-30），把本次扩写的 SEO 动作写成教程。目标读者：经营个人站点的作者。
9. **Agent 安全评测：上线前要过的那套题**，讲越权测试、注入测试和评测集维护。目标读者：负责 Agent 上线的工程师。
10. **从收藏夹到草稿箱：内容工作流的改造**，讲发现、拆解、起草、发布这条流水线怎么搭。目标读者：高频写内容的人。
11. **迷你复刻学源码：680 行对 2693 行的方法论**，把 learnagentai 的复刻方法单独讲透。目标读者：想学大型开源项目的工程师。
12. **多智能体的边界：什么时候不该拆**，给 Multi-Agent 文补一个反面，讲拆分的代价。目标读者：做 Agent 架构的工程师。
13. **生成式画布的交互设计：节点、连线与等待状态**，给 Canvasphere 复盘补交互层，讲画布操作与生成状态呈现。目标读者：做 AIGC 产品的人。
14. **AIGC 内容生产流水线：从想法到交付**，讲图片、视频、文案在一条流水线里怎么串。目标读者：做内容生产工具的人。
15. **知识库权限与检索的结合：先过滤再召回**，把权限文和清洗文接上，讲检索层权限过滤的工程细节。目标读者：做企业知识库的工程师。
16. **工具调用的成本账：Agent 的每一轮在烧多少钱**，和上下文成本账配对，讲工具结果回填的成本控制。目标读者：管 Agent 成本的团队。
17. **handbook 主题集群怎么组织**，把 Craftsail handbook 的 Growth 与 SEO 集群拆开讲。目标读者：经营内容站点的作者。
18. **MeowDot 复盘：一个常开的个人 Agent 住在哪里**，云端个人智能体的形态与部署取舍。目标读者：做个人 Agent 的工程师。

## 内链怎么串

原则：新文链旧文已经写进正文了（见下），旧文回链新文需要落地时顺手改旧文一两处。内链的锚文本用文章主题词，不要用「点击这里」。

### 新文已经链向旧文的位置（本次产出内已完成）

- **Craftsail 文**链向 SEO 到 GEO 文（handbook 段落），把增长和搜索两个话题接上。
- **SEO 到 GEO 文**链向图解 DSH 文（learnagentai 段落），结构化内容的例子互指。
- **企业权限文**链向《用固定证据评测已经上线的 Agent》（审计段落），权限和评测成对。
- **图解 DSH 文**链向《100 行代码写一个 Agent》（Harness 最小形态）、SEO 到 GEO 文（卡片结构）、《Multi-Agent 不是多开几个 Agent》（拆解对比方法）。

### 旧文回链新文的建议位置（落地时改旧文，各加一处即可）

- **《把个人网站当作一个长期项目》**：在「写文章，也是在整理经验」一节末尾，加一句链向 SEO 到 GEO 文，讲清写作现在还要服务 AI 这个读者。
- **《用固定证据评测已经上线的 Agent》**：在讲证据留痕的段落，链向企业权限文的审计一节。
- **《给 ERP 接上自然语言查询》**：在讲数据访问的段落，链向企业权限文的行级过滤一节，ERP 场景正好是权限的实例。
- **《100 行代码写一个 Agent》**：结尾链向图解 DSH 文，从最小 Harness 指向工业级 Harness。
- **《Subagent 不是多开一个聊天框》**：讲运行框架的段落链向图解 DSH 文的五卡对比。
- **《Agent 是怎么记住你的》与两篇记忆文**：结尾各加一句，指向后续 RAG 支柱文章（企业知识库清洗）上线后再补链，先记在这里。
- **首页**：项目区和关注领域区已经链向 4 篇新文，文章列表新文排最上面，首页是所有支柱的总入口。

### 支柱之间的横向链

五个支柱不是五条孤线。权限文（AI Agents）链评测文、SEO 文链 DSH 文（AI Infra），这种跨支柱的链恰好展示作者的完整画像：做 Agent 的人也在认真做内容和增长。后续每篇新文，至少链一篇同支柱旧文和一篇跨支柱旧文，站点就会越长越像一张网，而不是一摞纸。

## 开源贡献栏目（2026-12-31）

首页新增「开源贡献」栏目（`id="open-source"`，位于「正在做」之后、「文章」之前）：10 个上游项目卡片，含官方头像图标、star 数、已合并 PR 数（链到各仓库的作者合并 PR 列表）。数据 2026-12-31 现查 GitHub，写在 `src/Editorial.jsx` 的 `OPEN_SOURCE_PROJECTS` 数组，总数由数组求和。

| 项目 | star（2026-12-31） | 已合并 PR |
| --- | ---: | ---: |
| Tencent/WeKnora | 40,315 | 28 |
| agentscope-ai/agentscope | 38,170 | 13 |
| ag2ai/ag2 | 5,160 | 10 |
| magpie-community/plugins | 575 | 10 |
| TencentCloud/CubeSandbox | 13,787 | 9 |
| morluto/rea | 517,299 | 5 |
| pgccc/live-compact | 9 | 5 |
| google/adk-python | 22,899 | 3（Copybara 合入，GitHub 显示已关闭） |
| datawhalechina/hello-agents | 91,479 | 2 |
| Tencent/BrowserSkill | 11,291 | 2 |
| **合计** |  | **87** |

更新方式：重新现查后改数组里的 `stars` / `merged` 与日期文案（栏目引言、bio、正在做、近况四处数字保持一致）。自己仓库的合并 PR 不计入上游总数。

## X 精选栏目（2026-12-31）

首页新增「在 X 上写什么」栏目（`id="x-posts"`，位于「开源贡献」之后、「文章」之前），面向国内 SEO：让百度等国内搜索引擎和 AI 能抓到「shane wei X」「szw666888」与热门帖子中文摘要。账号卡含显示名 shane wei、handle @szw666888、蓝标、简介中英对照、北京、Craftsail 联合创始人、粉丝 3,643 / 关注 1,879（2026-12-29 截图，带日期）。热门帖子 15 条写在 `src/Editorial.jsx` 的 `X_POSTS` 数组，按浏览量降序，浏览/赞/转发来自 2026-12-30 原创奖励选帖页截图并标注日期；截图裁掉指标的 7 条只写标题摘要不写数字。除企业级 Agent 权限长帖有确切 status 链接外，其余帖子统一链账号主页，不编造链接；主题对应的帖子内链站内长文。

`public/index.html` 的 description / keywords 已补「shane wei X、szw666888」，JSON-LD Person 的 `sameAs` 原本已有 X 链接。百度收录还差用户自己去百度搜索资源平台验证站点并提交 sitemap（https://shengzhaowei.me/sitemap.xml），这步需要用户账号，代码侧不做。

更新方式：用户给新截图后，改 `X_POSTS` 数组与账号数字日期；新帖子有确切链接再填 `url`。
