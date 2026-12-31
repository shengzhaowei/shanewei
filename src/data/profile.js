// 开源贡献数据，2026-12-31 现查 GitHub。merged 为上游已合并 PR 数
// （google/adk-python 经 Copybara 合入，GitHub 上显示为已关闭，故单独标注），
// stars 为当日 star 数。按 merged 降序、merged 相同按 stars 降序。
export const OPEN_SOURCE_PROJECTS = [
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


export const OPEN_SOURCE_MERGED_TOTAL = OPEN_SOURCE_PROJECTS.reduce((sum, project) => sum + project.merged, 0);

// X 精选数据。账号数字来自 2026-12-29 截图，帖子浏览/赞/转发来自
// 2026-12-30 原创奖励选帖页截图；截图里被裁掉的指标记为 null，不渲染。
// 带 url 的 4 条是用户 2026-12-31 给的原帖链接，指标为当日页面核查值；
// 其余没有确切帖子链接，统一链到账号主页，不编造 status 链接。
export const X_PROFILE_URL = 'https://x.com/szw666888';

export const X_POSTS = [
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

