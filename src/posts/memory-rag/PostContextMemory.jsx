import React from 'react';
import { PostLayout, Heading } from '../../PostLayout';
import { Compare, DotGrid, MetricChart } from '../../figures';

const TOC_ITEMS = [
  { id: 'assumptions', label: '老办法都默认了什么' },
  { id: 'online', label: '持续在线改变了什么' },
  { id: 'cache', label: '上下文窗口就是一块缓存' },
  { id: 'refs', label: '已有引用，何必去猜' },
  { id: 'chain', label: '链式召回' },
  { id: 'small', label: '在我那个小系统上怎么用' },
  { id: 'vector', label: '什么时候才需要向量库' },
];

const REFERENCES = [
  {
    href: 'https://github.com/deepseek-ai/dsh-superagent-prototype',
    label: 'DeepSeek · Exploring Super-agent Design（配套原型仓库）',
    note: 'Inline / Spill 与链式召回的原始设计出处',
  },
  {
    href: 'https://arxiv.org/abs/2307.03172',
    label: 'Lost in the Middle: How Language Models Use Long Contexts',
    note: '长上下文中部信息利用率下降的经典观察',
  },
  {
    href: 'https://www.sqlite.org/fts5.html',
    label: 'SQLite FTS5 官方文档',
    note: '零外部依赖的全文索引，轻量检索的第一层选择',
  },
];

const APPENDIX = [
  {
    id: 'inject-sql',
    title: '历史结论注入的 SQL',
    body: (
      <React.Fragment>
        <p>同仓库的历史结论按 thread 关联取最近三条，内联标题、摘要与结果。</p>
        <pre><code>{`SELECT c.title, c.summary, c.result, c.thread_key
FROM conclusions c
JOIN threads t ON t.key = c.thread_key
WHERE t.repo = :repo
ORDER BY c.created_at DESC
LIMIT 3;`}</code></pre>
        <p>注入提示词时逐条附上摘要与结论，并在末尾保留 thread_key 作为后续链式召回的入口。</p>
      </React.Fragment>
    ),
  },
  {
    id: 'layering',
    title: '检索层级速查',
    body: (
      <ul>
        <li><strong>第一层：SQLite FTS5。</strong>零外部依赖，万级以下数据毫秒返回；</li>
        <li><strong>第二层：关键词倒排。</strong>给结论表加一列关键词，覆盖 FTS5 分词不理想的场景；</li>
        <li><strong>第三层：链式召回工具化。</strong>把「查记忆」做成路由层的一个工具调用，按引用图逐跳展开；</li>
        <li><strong>第四层：向量库。</strong>仅在跨仓库、跨语言、数据上万行且前三层失效时引入。</li>
      </ul>
    ),
  },
];

export const meta = {
  slug: 'context-window-as-cache',
  directory: 'memory-rag',
  title: "把上下文窗口当作缓存来设计",
  dek: "从 RAG、滑动窗口一路折腾到引用图和链式召回，我是按操作系统管缓存的思路，重新理顺了 Agent 记忆。",
  dateTime: "2026-11-10",
  date: "2026 年 11 月 10 日",
  readingTime: "约 8 分钟",
  metaDescription: "从 RAG、滑动窗口到引用图与链式召回，按操作系统管缓存的思路重新设计持续在线 Agent 的上下文记忆。",
};

export function PostContextMemory() {
  return (
    <PostLayout
      {...meta}
      toc={TOC_ITEMS}
      references={REFERENCES}
      appendixSections={APPENDIX}
    >
      <p>这两年一聊到 Agent 记忆，翻来覆去基本逃不开那几个老面孔：RAG、滑动窗口、长上下文，再往前数点，还有知识图谱和微调。看起来方案挺全的吧？结果我把它们原封不动搬进自己那个持续在线、多任务并发的小 Agent 里，坑一个接一个往外冒，差点把自己折腾懵了。</p>
      <p>后来我是拿着 DeepSeek 产品部那篇 Super-agent 设计，一条条对照自己手头这套小自动化系统，才突然拍了大腿——以前老把上下文当「怎么搜得更准」的算法题在做，其实跑偏了。</p>
      <p>上下文管理，归根结底是个系统问题。</p>

      <Heading id="assumptions">老办法都默认了什么</Heading>
      <p>咱们先把市面上这几套主流方案摊在桌面上看一遍。RAG 大家都熟：把文本切碎，扔进向量库算相似度，捞 Top-K 塞回提示词；LangChain 那一路对话记忆，靠滑动窗口加定期摘要，只攥着最近几轮聊天；长上下文派更直接，信奉窗口够大就能硬塞下全世界；知识图谱先抽三元组再做图查询；微调就更干脆了，直接把知识焊进模型权重里。</p>
      <p>表面上五花八门，可你往底下扒一层，会发现它们全踩在四条一模一样的默认前提上：</p>
      <ul>
        <li>上下文在请求开始时，一次性收齐就行；</li>
        <li>Session 和 Session 之间，不需要把状态一直续着；</li>
        <li>数据量不算大，检索不会随着规模往上长就突然塌掉；</li>
        <li>对延迟不算敏感，多跑几步检索的开销咬咬牙扛得住。</li>
      </ul>
      <p>说公道话，这四条前提在大多数时候一点毛病都没有。你想想，过去两年大家做得最多的产品是什么？聊天机器人啊。用户发一句，系统搜一圈，模型答完，会话一关，世界清净了。那些老办法本来就是为这种「一问一答」量身定做的，只是大伙儿用顺手了，很少有人把这层前提挑明。</p>
      <img
        src="/context-window-as-cache-illustrations/03-infographic-four-defaults.png"
        alt="四条默认并排摆开：一次收齐、不留状态、数据不多、不怕慢，每块都钉着一颗钉子，方案是给聊天机器人做的"
        width="2048"
        height="1152"
        decoding="async"
      />

      <Heading id="online">持续在线改变了什么</Heading>
      <p>可一旦你做的不是聊天机器人，而是一个持续在线的 Agent，上面四条前提就被一条条全踹翻了。多个任务同时跑着，运行周期动辄按月算，外部事件哗哗地往里涌。老办法照搬进来，死法各有各的难看，指向的根儿倒是同一个。</p>
      <p>最先撞墙的是向量检索的语义漂移。你看着「修登录 bug」和「修认证问题」在向量空间里抱得紧紧的，像极了亲兄弟，结果一查根本分属两个毫不相干的系统。捞回来的东西看着眼熟，跟眼前要办的活儿半毛钱关系没有。</p>
      <img
        src="/context-window-as-cache-illustrations/04-comparison-semantic-drift.png"
        alt="左右两颗长得一样的螺丝，左边修登录 bug，右边修认证问题，中间磁铁写着看着很像，下面写长得像，不是一家"
        width="2048"
        height="1152"
        decoding="async"
      />
      <p>更要命的是切块。一段好端端的代码评审对话，一刀切碎之后，谁在回复谁、属于哪个 PR、挂在哪个 issue 底下，这些硬关系全碎一地，只剩下词面上模糊的相似。出了错你也说不清它到底为什么捞回这段，而且每来一条新事件都要付一次嵌入成本——在持续在线的系统里，这笔账真算不过来。</p>
      <p>那换滑动窗口行不行？窗口那把剪刀可不管你哪句重要，一刀下去可能刚好把最关键的决策给剪没了；摘要再套摘要，几轮下来失真得亲妈都不认识；五个并行任务挤在同一个窗口里，彼此疯狂稀释注意力。至于硬扛长上下文，先不说每次请求都得为整块窗口付 Prefill 的真金白银，模型在超长上下文中间直接「走神」也是被反复验证过的——也就是经典的 Lost in the middle。</p>
      <p>何况一个跨月运行的 Agent 攒下来的历史，早晚会撑爆任何尺寸的窗口。知识图谱呢？听着美好，可谁来抽三元组、抽得准不准、schema 变了谁来擦屁股，全是停不下来的运维债。</p>
      <p>把这些踩过的坑排成一排，你会发现一个挺有意思的事：老办法全在死磕「怎么让模型搜得更准」。但持续在线的 Agent 真正要扛的，是另一道题——资源有上限，状态却在源源不断地长，你怎么把它管住？这就不是检索题了，是地地道道的系统题。</p>

      <Heading id="cache">上下文窗口就是一块缓存</Heading>
      <p>Super-agent 给出的思路特别漂亮，直接从操作系统管缓存那一套借了兵。你想想计算机是怎么干活的：CPU 里的 L1 缓存又快又小，L2、L3 一层比一层大，也一层比一层慢；塞不下的放内存，再塞不下的落磁盘，什么留在最快的那一层，靠局部性原理说了算。把这套眼光套回上下文窗口，一下就通透了——窗口本身就是最贵的那一层缓存，窗口外面，全是更便宜但更慢的存储。</p>
      <p>顺着这个思路往下推，上下文注入其实就剩两个动作：<strong>Inline</strong> 和 <strong>Spill</strong>。Inline 就是把马上大概率用得着的信息直接塞进窗口，省掉一次工具调用的来回，相当于缓存命中；Spill 则是把超预算或者低频的内容留在窗口外面，只在窗口里留个摘要和引用，真要用的时候再按地址去读——跟操作系统把冷页换出到磁盘、手里攥着指针一模一样。</p>
      <p>具体落到执行上，分三步走。先给最少的东西，只放当前对象的 ID 和一小段摘要，就像虚拟内存一开始只映射一页。接着按局部性一点点往外铺：时间上，刚聊过的话题回头很可能再提；空间上，一条消息顺带捎上它前后相邻的话和回复的那一条，一条代码评论捎上所在讨论的上下文。遇到实在太长、Inline 装不下的内容，干脆定个偏小的截断上限，多出来的直接 Spill 出去，留好续读入口——模型真想看全文，自己调工具去翻。</p>
      <p>说白了，Inline 加 Spill 就是拿缓存管理的规矩来做注入决策：热数据零成本直接命中，冷数据老老实实待在外面不占坑，窗口的占用永远有顶，不会失控。</p>
      <img
        src="/context-window-as-cache-illustrations/01-cache-drawers.png"
        alt="小黑踮脚把热卡片塞进顶层抽屉，冷卡片留在大纸箱里，只留一张小纸条当指针"
        width="2048"
        height="1152"
        decoding="async"
      />

      <Heading id="refs">已有引用，何必去猜</Heading>
      <p>整套设计里，最击中我的是这一刀。RAG 之所以要算向量相似度，前提是你压根不知道哪两块信息相关，只能拿语义距离去「猜」。可 Agent 系统里的事件根本不是一盘散沙啊！这条消息属于哪个 Thread，系统建表时就分好了；哪个 Worker 在干活，是 Router 亲手派的；Worker 订阅了哪几个 Thread，库里写得明明白白；这个 Thread 对应哪个 PR，工具返回的时候早就带回来了。</p>
      <p>这些关系根本不用靠模型去推断，全都是系统自己亲手记下来的账。手里明明已经握着一张现成的引用图，还绕一大圈去用向量猜相关性干什么？顺着引用走就完了。</p>
      <blockquote>
        <p>你已经有引用图了，还用向量去猜相关性干什么。</p>
      </blockquote>
      <p>别小看这一个拐弯，收益比想象中大得多。第一，引用是确定性的，A 指向 B 就是真相关，不会把隔壁系统里长得像的脏东西一起捞进来。第二，引用是完全透明的，每一步为什么召回这条记录都有据可查，线上出了怪事，检索路径就是一条能 100% 复现的链。第三，新事件进来根本不用重跑整库 Embedding，老老实实挂上 ID 和引用就行。</p>
      <p>就是这三条加在一块儿，让我彻底戒掉了「遇事不决先上向量库」的习惯。下面把两边并排摊开，对比一眼就能看明白。</p>
      <Compare
        title="已经有引用之后，检索还在猜什么"
        caption="两侧都是这一节已经写下的对照。向量相似度负责猜，引用图负责走系统自己记下的关系。没有新增指标。"
        pairs={[
          {
            id: 'guess',
            prompt: '相关性要靠猜吗？',
            before: {
              label: '向量相似度',
              body: '不知道哪两个东西相关，就用相似度去猜。「修登录 bug」和「修认证问题」会靠得很近，但可能属于两个完全不同的系统。',
            },
            after: {
              label: '引用图',
              body: '消息属于哪个 Thread、Thread 由哪个 Worker 处理、对应哪个 PR，都是系统自己写下的。A 引用 B，就是相关。',
            },
          },
          {
            id: 'path',
            prompt: '召回路径能不能复查？',
            before: {
              label: '向量结果',
              body: '检索结果不可解释。一段对话被切块之后，「谁在回复谁、属于哪个 PR」这些关系会消失。',
            },
            after: {
              label: '沿引用走',
              body: '每一步都能说清楚为什么。排查问题时，检索路径就是一条可以复现的链。',
            },
          },
          {
            id: 'update',
            prompt: '新事件进来，索引要怎么更新？',
            before: {
              label: '重新嵌入',
              body: '每条新事件都要付一次嵌入成本。持续在线时，这笔账算不过来。',
            },
            after: {
              label: '挂上引用',
              body: '新事件只需要挂上 ID 和引用，不需要把整库重新嵌入。',
            },
          },
        ]}
      />

      <Heading id="chain">链式召回</Heading>
      <p>把 Inline 和 Spill 这套规矩推广到系统里各种对象上，自然就长出了「链式召回」。意思是，一次工具调用吐出来的结果，也按这个规矩打包——返回当前对象的时候，顺手把下一跳关联对象的摘要和 ID 内联进去。</p>
      <p>咱们挑一条真链条走一遍就懂了。一条新消息进来触发任务，内联字段里直接带着 <code>thread_id</code>；顺着去读这个 Thread，拿到摘要的同时，里面又挂着处理它的 <code>worker_session_id</code>；再顺手看一眼这个 Worker，返回状态摘要，顺带露出它订阅的另一个 Thread；点进去一看，刚好是一场相关 PR 讨论的摘要。每一跳只摊开一层，模型手里永远攥着「当前摘要 + 下一跳地址」的链条。觉得信息不够就往下走一跳，够了就原地刹住——停在任何一层，手上的上下文都刚好够当下干活。</p>
      <p>如果你学过操作系统，是不是觉得特别眼熟？这就是惰性分页嘛。内存页从来不提前全载进来，真触发缺页中断了再现拿。上下文窗口也是同理，别想着一口气塞满，按需展开最省事。</p>
      <p>顺带提一嘴 Router 层的批处理，也是专为持续在线设计的。外部事件突然扎堆涌进来时，上一轮推理期间攒下来的多条事件，会被自动打包进下一次 LLM 调用里一起处理。按照原文给出的数据，哪怕事件到达速率飙升四十倍，单次请求的耗时增长也远没有合并条数涨得快，最后摊到每个决定上的推理时间，直接从 6.4 秒压到了 1.6 秒——突发流量就是这么靠吞吐硬吃下来的。</p>
      <p>原文只给了这两个数，图表里我就老老实实只画这两根柱子，中间档位没写，咱也不瞎补。</p>
      <MetricChart
        title="每个决定上的推理时间"
        caption="数字来自正文对 Super-agent 批处理的转述。事件到达速率提高四十倍，积压事件合并进同一次调用之后，摊到每个决定上的推理时间从 6.4 秒降到 1.6 秒。两条柱按这组里的较大值缩放。"
        series={[
          { key: 'before', name: '未合并', tone: 'baseline' },
          { key: 'after', name: '合并后', tone: 'good' },
        ]}
        groups={[
          {
            label: '每个决定',
            bars: [
              { key: 'before', value: 6.4, display: '6.4 秒' },
              { key: 'after', value: 1.6, display: '1.6 秒' },
            ],
          },
        ]}
      />
      <img
        src="/context-window-as-cache-illustrations/02-chain-book.png"
        alt="小黑守着一本只摊开一页的大笔记本，手里拿着摘要纸条"
        width="2048"
        height="1152"
        decoding="async"
      />

      <Heading id="small">在我那个小系统上怎么用</Heading>
      <p>有人可能会嘀咕：听着挺酷，但那是大厂级别的系统架构吧，我自己跑个小 Agent 用得上吗？还真用得上。我手上那个单机跑、就我一个人的小自动化 Agent，所有数据全躺在一个 SQLite 里——事件、任务、Worker 会话、订阅、结论，表跟表之间本来就靠外键式的引用串着。说白了，数据库天生就是一张现成的引用图，之前缺的只是顺着引用往窗口里注的那一层逻辑。</p>
      <p>所以我的改法特别朴素：先写一条 SQL，按 <code>thread_key</code> 把同仓库最近三条历史结论捞出来，把标题、摘要和结果直接 Inline 进任务提示词；审查环节顺手带上历史反馈；判定器在抛新候选之前，先沿引用扫一遍同仓库旧结论，省得反反复复报同一条废话。再往上多做了一步蒸馏，把零散的多条结论揉成一条模块级经验，写回状态链里给后面的任务直接复用。</p>
      <p>整套跑下来，一行 Embedding 代码都没写。当时我心里就掰着指头算过四笔账：</p>
      <ul>
        <li><strong>数据本来就是结构化的。</strong>结论挂在 thread 下，thread 又绑着任务和 Worker，谁跟谁有关根本不用猜；</li>
        <li><strong>结论表统共才几百行。</strong>一条 SQL LIKE 跑下去毫秒级就回来，这个体量硬上向量库纯属杀鸡用牛刀；</li>
        <li><strong>同仓库的历史结论天然强相关。</strong>反倒是用向量去搜，保不齐给你混进来隔壁仓库的串台内容；</li>
        <li><strong>基础设施零负担。</strong>不用养嵌入服务，不用管向量库，索引重建也省了。一个 SQLite 文件走天下，每条召回路径都是一条清清楚楚、随时能复现的 SQL。</li>
      </ul>
      <p>数据既然已经是结构化的了，检索这件事就顺理成章退化成一条 SQL 查询。不香吗？</p>

      <Heading id="vector">什么时候才需要向量库</Heading>
      <p>话也别说死，我并不是一棍子打死向量库——它当然有自己的位置，只不过在我的工具箱里，它排在最后一位。我给自己定的演进顺序是从轻到重一层层加码：第一层先用 SQLite 自带的 FTS5 全文索引，零外部依赖，万级以下轻轻松松；FTS5 分词顶不住了，第二层给结论表加一列关键词做倒排；再不够用，第三层把「查记忆」包装成路由层的一个工具，让链式召回彻底工具化；真等到跨仓库、跨语言、数据飙到上万行，前面三层确实扛不住了，第四层再把向量库请上场。</p>
      <p>四层排完队，我画了张小图留在下面，以后自己动心想乱加组件的时候，拿出来照一照。</p>
      <DotGrid
        title="检索从轻到重"
        caption="四层都来自这一节和文末附录的检索层级速查。颜色只区分先用前三层和最后才是向量库，没有额外的评分。"
        columns={4}
        legend={[
          { tone: 'good', label: '先用这三层' },
          { tone: 'baseline', label: '最后才是向量库' },
        ]}
        groups={[
          {
            id: 'layers',
            title: '由左到右，从轻到重',
            countLabel: '上一层失效，才付下一层的复杂度',
            items: [
              {
                id: 'fts',
                tone: 'good',
                short: 'FTS5',
                label: '第一层 · SQLite FTS5',
                detail: '零外部依赖的全文索引。万级以下数据，毫秒返回。',
              },
              {
                id: 'keyword',
                tone: 'good',
                short: '倒排',
                label: '第二层 · 关键词倒排',
                detail: '给结论表加一列关键词，覆盖 FTS5 分词不理想的场景。',
              },
              {
                id: 'chain',
                tone: 'good',
                short: '链式',
                label: '第三层 · 链式召回',
                detail: '把「查记忆」做成路由层的一个工具调用，按引用图逐跳展开。',
              },
              {
                id: 'vector',
                tone: 'baseline',
                short: '向量库',
                label: '第四层 · 向量库',
                detail: '只在跨仓库、跨语言、数据上万行，而且前三层都失效的时候引入。',
              },
            ],
          },
        ]}
      />
      <p>这套排序背后，其实就压着一条挺朴素的工程铁律：每一层新引入的复杂度，必须由上一层真真切切的失效来买单。「我看大家都在用」这个理由，在生产环境里一分钱都不值。</p>
      <p>说到底，上下文窗口就巴掌这么大一块地方，往里塞什么、把什么挪出去，按缓存的规矩来准没错。我手上那个小系统，到现在跑的还是 SQL LIKE，几百行数据，稳得很。等哪天它真顶不住了，我再顺理成章往下一层走。</p>
    </PostLayout>
  );
}

export default PostContextMemory;
