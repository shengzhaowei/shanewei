import React from 'react';
import { PostLayout, Heading } from '../../PostLayout';
import { Compare } from '../../figures';

const TOC_ITEMS = [
  { id: 'intro', label: '关掉再打开，它就不认识我了' },
  { id: 'question', label: '到底要记住什么' },
  { id: 'context', label: '记忆和上下文，真不是一回事' },
  { id: 'minimal', label: '三百六十行，记一个人够了' },
  {
    id: 'harness', label: '别人家是怎么记的',
    children: [
      { id: 'claude-codex', label: 'Claude Code 与 Codex' },
      { id: 'langgraph-adk', label: 'LangGraph 与 Google ADK' },
      { id: 'crewai', label: 'CrewAI' },
    ],
  },
  { id: 'pitfalls', label: '三个坑，都是我自己踩的' },
  { id: 'closing', label: '写完之后，我还想改什么' },
];

const REFERENCES = [
  {
    href: 'https://code.claude.com/docs/en/memory',
    label: 'Claude Code · Memory',
    note: 'CLAUDE.md 与 auto memory 的官方说明：谁写、存哪、每次加载多少',
  },
  {
    href: 'https://google.github.io/adk-docs/sessions/memory/',
    label: 'Google ADK · Memory: Long-term knowledge with MemoryService',
    note: 'Session 与 MemoryService 的分工，InMemory 与 Memory Bank 的对照',
  },
  {
    href: 'https://docs.crewai.com/concepts/memory',
    label: 'CrewAI · Memory',
    note: '统一 Memory 类、层级 scope、相似度加新近度加重要性的复合排序',
  },
  {
    href: 'https://github.com/Eynzof/Hermes-CN-Core',
    label: 'Hermes-CN-Core',
    note: '本文对照的生产级内核：内置 MEMORY.md / USER.md，加外接记忆服务',
  },
  {
    href: 'https://shengzhaowei.me/posts/context-window-as-cache',
    label: '本站 · 把上下文窗口当作缓存来设计',
    note: '上下文分层与链式召回的上一篇，本文的记忆分层是它的延续',
  },
];

const APPENDIX = [
  {
    id: 'appendix-full-code',
    title: '最小记忆系统的核心代码',
    body: (
      <React.Fragment>
        <p>这三段就是「记住」这件事在代码里的全部骨架。完整文件约 360 行，里面带了一个不用 Key 也能跑起来的 mock 模型。</p>
        <pre><code>{`# 长期记忆：两个 MD 文件，每条一行 "- 内容"
class MemoryStore:
    def load(self, target):
        # 读磁盘，去掉 "- " 前缀；文件不存在就是空记忆
        ...
    def add(self, target, content):
        if content in entries:
            return "已经记过了，不重复记"
        if sum(len(e) for e in entries) + len(content) > 2000:
            return "记忆已满：先精简旧条目，再记新的"
        entries.append(content)
        self._save(target, entries)  # 原子写：先写 .tmp 再 os.replace
        return "已记住"

    def render(self):
        # 启动时拼进 system prompt：这就是跨会话 recall 的全部机制
        ...`}</code></pre>
        <pre><code>{`# 启动时注入记忆，再进 ReAct 循环
def run(user_input, session):
    system = ("你是一个会记住用户的助手。"
              "system prompt 里 ## 关于用户 / ## 已学到的事实"
              "就是跨会话记忆：没有就直说不知道，不要编造。\\n\\n"
              + STORE.render())
    messages = [{"role": "system", "content": system},
                {"role": "user", "content": user_input}]
    ...`}</code></pre>
        <pre><code>{`# 情景记忆：每轮追加一行 JSONL，只追加不改写
def search(self, query, limit=3, exclude_session_id=""):
    # 翻“上次”时排除本会话，否则刚问的那句会把原话挤掉
    ...`}</code></pre>
      </React.Fragment>
    ),
  },
  {
    id: 'appendix-verify',
    title: '跨会话验证清单',
    body: (
      <React.Fragment>
        <p>跑一遍 <code>python test_cross_session.py</code>，让两个独立子进程互相考。这五项全过，记忆才算真正落在了磁盘上。</p>
        <ul>
          <li><strong>进程 1 记住。</strong>说「我叫小明，我喜欢喝美式，不加糖」之后，data/USER.md 里能看到这两条。</li>
          <li><strong>进程 2 想起来。</strong>全新进程问「我叫什么？我喜欢喝什么？」，能答对姓名和喜好。</li>
          <li><strong>翻旧账。</strong>问「上次我说了喜欢喝什么？」，session_search 返回进程 1 的原话「我喜欢喝美式，不加糖」。</li>
          <li><strong>会忘。</strong>/忘记 之后，进程 3 再问喜好，老实回答「还没记下」。</li>
          <li><strong>满了会拒。</strong>往 2000 字上限的记忆里一次塞 3000 字，add 返回「记忆已满」，而不是静默丢数据。</li>
        </ul>
      </React.Fragment>
    ),
  },
  {
    id: 'appendix-harness-cheatsheet',
    title: '五家 harness 记忆速查',
    body: (
      <ul>
        <li><strong>Claude Code。</strong>CLAUDE.md（你写）加 auto memory（它写），索引只加载前 200 行或 25KB，细节按需再读。</li>
        <li><strong>Codex。</strong>AGENTS.md（你写，默认 32KB）加 Memories（它写，默认关闭，存在本机 ~/.codex/memories）。</li>
        <li><strong>LangGraph。</strong>Checkpointer 按 thread_id 存本轮状态；BaseStore 按用户存跨会话事实；LangMem 是读写 Store 的工具层。</li>
        <li><strong>Google ADK。</strong>SessionService 管一轮会话，MemoryService 管跨会话；Memory Bank 用 LLM 提炼事实再做向量检索。</li>
        <li><strong>CrewAI。</strong>统一 Memory 类，层级 scope，按相似度、新近度和重要性加权排序，默认存 LanceDB。</li>
        <li><strong>Hermes。</strong>内置 MEMORY.md / USER.md，memory 工具读写；外接服务一次只能接一个。</li>
      </ul>
    ),
  },
];

export function PostAgentMemory() {
  return (
    <PostLayout
      title="Agent 是怎么记住你的"
      dek="关掉终端吃了个饭，回来它就不认识我了。干脆花一个下午手写 360 行最小记忆系统，再顺手拆了五家主流 harness，看它们到底怎么记人。"
      dateTime="2026-11-17"
      date="2026 年 11 月 17 日"
      readingTime="约 9 分钟"
      metaDescription="关掉终端再打开，Agent 就不认识你了。用 360 行代码手写一个最小记忆系统，再对照 Claude Code、Codex、LangGraph、Google ADK、CrewAI 五家 harness 与 Hermes，讲清跨会话记忆的设计与三个真踩过的工程坑。"
      link={{ href: 'https://github.com/shengzhaowei/shanewei', label: '本站代码' }}
      toc={TOC_ITEMS}
      references={REFERENCES}
      appendixSections={APPENDIX}
    >
      <p>事情是这样的。11 月 17 号早上，我刚跟 Hermes 聊完跨会话记忆，觉得自己把这套东西盘明白了。顺手关掉终端去吃了个饭，回来新开一个会话，问它还记不记得我。</p>
      <p>它不记得。</p>
      <p>其实 Hermes 本身是有本子的，MEMORY.md 和 USER.md 好端端摆在那儿，可刚才那一整场对话，它压根没往本子上写一个字。记忆这东西，没写进去，就不算记住。</p>
      <p>那一下还挺打脸的。之前写 100 行 Agent 的时候，我还挺得意地甩过一句：「记忆就是消息历史。」放在单会话里这话确实没错，可终端一关、进程一退，消息历史跟着一起没了。没办法，老老实实从头捋一遍——到底什么才算记住？</p>

      <img
        src={`${process.env.PUBLIC_URL}/agent-memory-implementation-illustrations/03-blackboard-eraser.png`}
        alt="小黑拿着大黑板擦擦掉刚写好的字，关掉就没了"
        width="2048"
        height="1152"
        decoding="async"
      />

      <Heading id="intro">关掉再打开，它就不认识我了</Heading>
      <p>说白了，大模型每次被调用的时候，都是彻底失忆的。你跟它聊了一上午，它还能顺着你的话茬往下接，不是它长了脑子，而是那一大坨对话全躺在 messages 列表里，每轮都原封不动重发给它。进程一退出，内存里的列表清空，下回开局它手里就是一张白纸。</p>
      <p>那新会话凭什么还认识你？凭什么还记得你喜欢喝美式、不加糖，还记得上周你纠正过它一次？</p>
      <p>只能靠模型外面的东西。得有人或者有段代码，把值得留下的东西记下来，下次开局提前递到它手里。当然，递早了或者递多了，一样会出岔子。</p>
      <p>这事我一开始总觉得挺玄乎，真花一个下午把最小版敲出来，才发现底层机制简单得要命：把东西写进文件，下次读出来拼进提示词，完事。真正难的从来不是怎么存，而是决定写什么、什么时候写、写多少。</p>

      <Heading id="question">到底要记住什么</Heading>
      <p>「记住用户」这四个字，动笔写代码之前一定要拆开，混成一锅粥准出事。我自己拆成了三样：</p>
      <p><strong>画像，是你是谁、喜欢什么。</strong>姓名、口味、习惯，还有平时希望它怎么回答。这类信息变得很慢，几乎每回开聊都用得上，最适合常驻在启动提示词里。</p>
      <p><strong>事实，是 Agent 干活时学到的结论。</strong>项目约定、踩过的坑、被你当面纠正过的做法。比画像变得快，但比日常对话稳得多。比如我们 ERP 项目里有一条约定：定购单审批要走 OA，ERP 只同步状态。把这种结论写进事实里，比每次现问强太多了。</p>
      <p><strong>原话，是上次具体说了什么。</strong>某次对话的原句，某个决定前后的上下文。它最全，也最占地方，平时根本用不着，只有当你问起「上次我们聊了什么」的时候，才需要翻出来。</p>
      <p>你看出来没有？这三样的脾气其实是拧着的。画像和事实要精简，原话要完整；精简的可以每次开局都读，完整的只能现搜现读。很多记忆系统越做越笨，根子就在这儿：把原话当画像塞进启动提示词，上下文窗口三两下就爆了；反过来把画像当原话存，只留一句干巴巴的摘要，关键细节丢光了，你一问它就抓瞎。我的办法很土——分开存，让「每次都读」和「现搜现读」各花各的预算。</p>

      <img
        src={`${process.env.PUBLIC_URL}/agent-memory-implementation-illustrations/01-three-drawers.png`}
        alt="三层抽屉柜，上层画像卡、中层笔记本、下层挂锁加原话纸叠，小黑把纸条推进中层抽屉"
        width="2048"
        height="1152"
        decoding="async"
      />

      <Heading id="context">记忆和上下文，真不是一回事</Heading>
      <p>我自己挺喜欢一个比方：上下文是桌面，记忆是笔记本。</p>
      <p>桌面上只能摊开当下正在用的几张纸，重要的写进笔记本收好，下次要用了再翻出来放到桌面上。桌面就是模型此刻能看见的东西——系统提示词、本轮对话、工具返回的结果。它活在内存里，进程一退就没，塞满了还得截断，而且越长越贵、越跑越慢。笔记本则躺在磁盘或者数据库里，关掉再打开照样在，可以写得很厚，但模型不会替你自动从头翻到尾。</p>
      <p>所以记忆和上下文之间不是一条单行道。记忆必须进上下文，才算「想起来」；上下文必须落成记忆，才算「记住」，留着下一轮再进上下文。只写不读，那是死档；只读不写，那是旧报纸。写和读咬在一起，才转成一个活的圈。</p>
      <img
        src={`${process.env.PUBLIC_URL}/agent-memory-implementation-illustrations/06-flowchart-write-read-cart.png`}
        alt="写读循环流程图：写进记忆、读出进上下文、再写，三步成圈"
        width="2048"
        height="1152"
        decoding="async"
      />
      <p>说到这儿，Hermes 有个设计我一开始真没绕明白。它的记忆是会话启动那一刻的冻结快照——本会话里新写进去的记忆只落盘，不去改当前提示词，要等到下个会话才生效。为啥这么别扭？为了保住 prompt cache 不被打碎。想通这一点之后反而觉得挺妙：写和用之间，隔着一道清晰的会话边界，一边是当下在用的快照，一边是磁盘上的底本。</p>

      <Heading id="minimal">三百六十行，记一个人够了</Heading>
      <p>心里有数之后，我就动手撸了个最小版本。整套项目只有一个文件，约 360 行，依赖只有标准库加 openai。跑法跟之前那篇 100 行 Agent 一模一样：手里没 Key 就先跑 <code>--mock</code> 走通流程，有 Key 再切到 DeepSeek 的 deepseek-chat。记忆分层照着上面那三层，基本上是把 Hermes 的做法缩成了一个玩具版。</p>

      <img
        src={`${process.env.PUBLIC_URL}/agent-memory-implementation-illustrations/04-three-story-house.png`}
        alt="小黑背着纸条爬三层小楼的楼梯，L1、L2、L3 各一层"
        width="2048"
        height="1152"
        decoding="async"
      />

      <p>第一层是工作记忆，就是本轮的 messages 列表，进程一退就没，压根不用特意设计，它本来就长在 ReAct 循环里。第二层是长期记忆，<code>data/USER.md</code> 记画像，<code>data/MEMORY.md</code> 记事实，每条一行 <code>- 内容</code>，纯文本的好处是人随时能打开看、直接改、顺手删。第三层是情景记忆，<code>data/sessions.jsonl</code> 每轮往末尾追加一行 JSON，只追加不改写，所以它永远是可信的原始记录。</p>
      <p>往里写靠一个 <code>memory</code> 工具，只给了四个动作：add、replace、remove、search。你说「记住……」或者随口提起姓名、喜好，它调 add；你纠正它或者改了主意，它调 replace；你说「忘了吧」，它调 remove；拿不准之前记没记过，就先调 search。翻原话交给另一个工具 <code>session_search</code>，等你问「上次我们聊了什么」的时候，按关键词去扫 JSONL。</p>
      <p>至于读记忆，全篇只有一处入口——启动时。run() 函数拼 system prompt 的时候，先把这两份 MD 文件读进来塞进去：</p>
      <pre><code>{`system = ("你是一个会记住用户的助手。"
          "system prompt 里 ## 关于用户 / ## 已学到的事实"
          "就是跨会话记忆：没有就直说不知道，不要编造。\\n\\n"
          + STORE.render())`}</code></pre>
      <p>别笑，这一行代码就是跨会话 recall 的全部。每轮开局，它先扫一眼你的画像，再开口回答。反过来写盘也一样，模型调工具，工具把条目追加进 MD 文件。落盘用了原子写——先写临时文件再 <code>os.replace</code>，哪怕写到一半断电，也不至于把好好的记忆文件写坏。2000 字上限是我图省事统一拍的一个数，超了 add 会直接拒绝，逼着先精简旧条目再记新的，绝不静默丢数据。Hermes 那边是 2200 字和 1375 字分开算，我这版糙了点，意思是一样的。步数上限照旧卡在 8 步，防死循环。</p>
      <p>验证方式也没整什么花活。进程 1 说一句「我叫小明，我喜欢喝美式，不加糖」，直接退出。打开 data/USER.md 一看，两条真写进去了。新开一个完全干净的进程 2，问「我叫什么？我喜欢喝什么？」，它能稳稳答上来——这一步能过，才说明它靠的是磁盘，不是内存残留。自动化验证 <code>test_cross_session.py</code> 也是让两个独立子进程互相考，连忘记和超限都测了一遍，具体用例放在文末附录了。</p>

      <Heading id="harness">别人家是怎么记的</Heading>
      <p>自己写完最小版再回头翻各家框架文档，感觉完全不一样了——你能一眼看出每家在同一个问题上到底舍了什么、要了什么。把五家摊开看，其实就分两派：文件派启动时全量读，数据库派用的时候现搜。先看图。</p>

      <img
        src={`${process.env.PUBLIC_URL}/agent-memory-implementation-illustrations/05-two-bookshops.png`}
        alt="左边小黑把整架书搬上桌，右边小黑只抽一本，文件派和数据库派"
        width="2048"
        height="1152"
        decoding="async"
      />

      <Compare
        title="文件派和数据库派，到底在争什么"
        caption="两侧都是这一节已经写下的对照。文件派启动时全读，数据库派用时现搜。没有新增指标。"
        pairs={[
          {
            id: 'load',
            prompt: '记忆什么时候进上下文？',
            before: {
              label: '文件派',
              body: '启动时全量读进 system prompt。简单，人能直接改，但有上限，量大了装不下。',
            },
            after: {
              label: '数据库派',
              body: '启动时只给画像，需要时再按相似度搜几条。能存很多，但要挑、要排、要建索引。',
            },
          },
          {
            id: 'write',
            prompt: '记忆是谁写的？',
            before: {
              label: '文件派',
              body: '一半人写（CLAUDE.md、AGENTS.md），一半模型写（auto memory、Memories）。写完就是文件。',
            },
            after: {
              label: '数据库派',
              body: '主要是系统写。会话结束提炼事实、去重、向量化，存成带分数的条目。',
            },
          },
        ]}
      />

      <Heading id="claude-codex" level={3}>Claude Code 与 Codex</Heading>
      <p>Claude Code 走的是两条腿并存。<code>CLAUDE.md</code> 是你写给它的指令，分项目、个人、组织三级，启动时从根目录一路拼到当前工作目录，越近的越后读、优先级越高。注意一下，模型收到的其实是 system prompt 后面的一条 user 消息，属于上下文而不是强制配置，官方也建议单文件压在 200 行以内。另一条腿是 Auto memory，Claude 自己记笔记，默认开启，存在 <code>~/.claude/projects/&lt;项目&gt;/memory/</code>。里面 <code>MEMORY.md</code> 只当索引，每条一行带链接，具体细节塞在旁边的独立文件里。每次开会话只加载索引的前 200 行或 25KB，细节等模型自己调读文件工具按需打开。它也克制得很，只记纠正和偏好，能从代码里推出来的直接跳过，也不重复抄 <code>CLAUDE.md</code> 里已经写过的东西。</p>
      <p>Codex 的路子跟它挺像，不过自动记忆默认是关着的。<code>AGENTS.md</code> 是你写的指令，全局加上仓库里从 git 根目录往下每一级拼起来，默认总共只吃 32KB。Memories 是 Codex 自己从历史聊天里总结出来的记忆，得在配置里手动开，存在本机 <code>~/.codex/memories/</code>，等会话闲置一阵子再在后台生成。两家的共同点我个人特别吃这一套——记忆就是文件，人能直接打开审，机器按预算读，一点不黑盒。</p>

      <Heading id="langgraph-adk" level={3}>LangGraph 与 Google ADK</Heading>
      <p>切到数据库派，LangGraph 的分层切得最利落。短期记忆交给 Checkpointer，按 <code>thread_id</code> 存每一步的状态快照；<code>InMemorySaver</code> 重启就清零，换 <code>SqliteSaver</code> 或 <code>PostgresSaver</code> 才能落盘持久化，换个 thread_id 在它眼里就是个陌生人。长期记忆交给 <code>BaseStore</code>，按用户命名空间存事实，不跟 thread 绑死，老用户开了新 thread 照样能带出偏好。上面还叠了一层工具 <code>LangMem</code>，让模型像调普通工具一样读写 Store，同时支持把事实抽取放到回答发出去之后在后台跑，免得拖慢当轮响应。</p>
      <p>Google ADK 则干脆把会话和记忆拆成两个独立服务。<code>SessionService</code> 管一轮会话内的状态，<code>MemoryService</code> 管跨会话的长期知识，作用域卡在「应用 + 用户」。原型阶段可以用 <code>InMemoryMemoryService</code>，存原样事件、走关键词匹配，进程一退就没；真上生产是 <code>VertexAiMemoryBankService</code>，会话结束后用 LLM 把对话提炼成事实、去重、建向量索引，检索走语义相似度。这里有个特别容易漏掉的坑，我翻文档时专门划了重点：ADK 的记忆不会自己往里填，必须由开发者显式调用 <code>add_session_to_memory()</code>。忘了调这一句，你就只有会话，压根没有长期记忆。</p>

      <Heading id="crewai" level={3}>CrewAI</Heading>
      <p>CrewAI 现在收拢成了一套统一的 Memory 类，把早年拆开的短期、长期、实体记忆全合在了一起。Crew 里配个 <code>memory=True</code> 就启动了，每次任务跑完自动从输出里抽出离散事实存下来，下个任务开跑前再按需召回。有意思的是它的层级 scope，长得像文件系统的一棵树，比如 <code>/project/alpha</code>、<code>/agent/researcher</code>，召回时只搜所在分支，精度和速度都能兼顾。排序用相似度、新近度、重要性三项加权，默认存在本地 LanceDB。骨子里它和 LangGraph、ADK 是一家人：记忆是数据库里的条目，开局只给画像，真要用了再现搜。</p>
      <p>回头再看 Hermes，它内置的 MEMORY.md 和 USER.md 是纯正的文件派，靠 memory 工具读写；同时又留了外接服务的口子，一次只能接一个，honcho、mem0、supermemory 走的都是数据库派的路子。算下来，我的最小项目跟 Hermes、Claude Code、Codex 站在一边，LangGraph、ADK、CrewAI 站在另一边。真要给个选型建议，其实就一句话：先走文件派，量真上来了再切数据库派。反过来搞，就是给一个小项目硬背数据库的债——这亏我自己吃过。</p>

      <Heading id="pitfalls">三个坑，都是我自己踩的</Heading>
      <p>聊完原理和别人家的做法，摊开说说我写这 360 行、跑跨会话验证时实打实撞上的三个坑。写出来，省得你回头再撞一遍。</p>
      <ul>
        <li><strong>问句千万别当成要记的内容。</strong>第一版假模型看到「我叫什么？」，居然一本正经调了 memory 工具记了一条，姓名那栏填了个「什么？」；看到「我喜欢喝什么？」，又记了一条，喜欢那栏写着「喝什么？」。我盯着那两行输出愣了好一会儿，哭笑不得。问句不是陈述啊。修法是在前面加一层判断，问句走回答分支，只有陈述句才进提取分支。别以为只有假模型会傻，真模型一抽风也照样这么干，所以 memory 工具的描述里必须把话讲死：只有用户主动透露、纠正、或者明确说「记住」的时候才写；人家在提问，你就老实先搜，搜不到直接说不知道。</li>
        <li><strong>会话 ID 不能只精确到秒。</strong>第一版的 session_id 我随手写了个 <code>%Y%m%d_%H%M%S</code>，结果自动化测试里两个进程在 1 秒内先后启动，直接撞 ID 了。session_search 翻「上次」的时候要排除本会话，撞了号顺手把上个会话一块儿排掉了，怎么搜都是空的。后来改成微秒加进程号才消停。这坑教训挺深的：记忆系统里 ID 就是身份，身份一撞，隔离和召回一起报废。</li>
        <li><strong>翻旧账一定要排除本会话。</strong>如果不排除，你刚问的那句「上次我说了喜欢喝什么？」本身就带着全套关键词，直接把真正的原话挤出前三名。修法很简单，给 search 加上 <code>exclude_session_id</code> 参数。只要检索库里混进了当前查询本身，不管是关键词搜还是向量搜，迟早都得踩这个雷，只是表现形式不一样罢了。</li>
      </ul>
      <p>你看，这三个坑表面上八竿子打不着，毛病却全出在 harness 这边。模型再聪明，也救不了把问句当事实落盘的提取、撞了号的会话 ID、以及被查询自己污染掉的检索。说到底，记忆系统的质量，一大半都卡在这些看着琐碎的工程细节里。</p>

      <img
        src={`${process.env.PUBLIC_URL}/agent-memory-implementation-illustrations/02-three-pipes.png`}
        alt="三根漏水的水管，小黑蹲着用大扳手拧中间接头"
        width="2048"
        height="1152"
        decoding="async"
      />

      <Heading id="closing">写完之后，我还想改什么</Heading>
      <p>这套最小版跑通了，但离真正扛生产还差着三步。第一，<code>session_search</code> 现在走的是关键词匹配，小打小闹够用，量一大肯定捉襟见肘，迟早要换向量检索。不过顺序不能乱——得先跑通这一步，才谈得上请向量库进场；在此之前，关键词加引用图足够顶一阵子，上一篇聊缓存的文章已经把这个顺序写透了，这儿就不炒冷饭了。</p>
      <p>第二，现在是模型在对话轮内自己决定记不记，其实每轮结束后补一次 LLM 抽取会更顺手，自动把这轮对话提炼一两条写进 MEMORY.md，抽取往后移，顺便还能省掉当轮的响应延迟。第三，遗忘机制也得升级——给记忆加上过期时间和重要性打分，满了优先清掉不重要的。最小版那个 2000 字上限，是我故意钉死的硬护栏，真到了生产环境，得换成软遗忘。</p>
      <p>但不管外面怎么换工具、加索引，底下那个圈其实不用动：上下文长出记忆，记忆再回到上下文。接下来我打算先动检索，把 <code>session_search</code> 换成向量检索跑一遍，再看看把抽取后移之后，每轮到底能省下多少延迟。</p>
      <img
        src={`${process.env.PUBLIC_URL}/agent-memory-implementation-illustrations/07-infographic-next-three-steps.png`}
        alt="下一步三件事：向量检索、抽取后移、软遗忘三个圆角信息框并排"
        width="2048"
        height="1152"
        decoding="async"
      />
    </PostLayout>
  );
}

export default PostAgentMemory;
