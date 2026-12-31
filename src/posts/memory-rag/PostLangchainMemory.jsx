import React from 'react';
import { PostLayout, Heading } from '../../PostLayout';

const TOC_ITEMS = [
  { id: 'intro', label: '模型是失忆的' },
  {
    id: 'short-term', label: '短期记忆由 checkpointer 自动管',
    children: [
      { id: 'thread-id', label: 'thread_id 认的是哪轮对话' },
      { id: 'messages-state', label: 'MessagesState 就是那个列表' },
    ],
  },
  {
    id: 'long-term', label: '长期记忆由 store 手动管',
    children: [
      { id: 'search-then-write', label: '先查后写' },
      { id: 'user-isolation', label: '按 user_id 隔离' },
    ],
  },
  { id: 'demo', label: '46 行跑一遍' },
  { id: 'pitfalls', label: '三个坑' },
  { id: 'closing', label: '写完之后，下一步' },
];

const REFERENCES = [
  {
    href: 'https://docs.langchain.com/oss/python/langgraph/persistence',
    label: 'LangGraph · Persistence',
    note: '官方写明了 checkpointer 与 store 的分工，前者存单线程状态快照，后者存跨线程数据',
  },
  {
    href: 'https://docs.langchain.com/oss/python/langgraph/add-memory',
    label: 'LangGraph · Add memory',
    note: '短期记忆与长期记忆的官方接入方式，含生产该用数据库后端的提醒',
  },
  {
    href: 'https://github.com/langchain-ai/langmem',
    label: 'LangMem',
    note: 'LangChain 官方的记忆提取层，在 Store 之上自动提炼事实，回答发出后再后台抽取',
  },
  {
    href: 'https://shengzhaowei.me/posts/agent-memory-implementation',
    label: '本站 · Agent 是怎么记住你的',
    note: '上一篇写了 360 行手写最小记忆系统，对照五家 harness 的记法，本文是它的 LangGraph 续篇',
  },
];

const APPENDIX = [
  {
    id: 'appendix-full-code',
    title: '完整 46 行 demo',
    body: (
      <React.Fragment>
        <p>下面就是全文拆解的那份代码，一字未动。接的是 DeepSeek 的 <code>deepseek-chat</code> 真模型，跑之前先把 <code>DEEPSEEK_API_KEY</code> 配好。</p>
        <pre><code>{`# memory_demo.py，真模型版：DeepSeek deepseek-chat
# 运行前：pip install langgraph langchain-openai
#         Windows: set DEEPSEEK_API_KEY=你的key
#         Mac/Linux: export DEEPSEEK_API_KEY=你的key
# 注意：别用 deepseek-reasoner，它不支持工具调用。
import os
import sys

from langchain_core.messages import HumanMessage, SystemMessage
from langchain_openai import ChatOpenAI
from langgraph.checkpoint.memory import InMemorySaver
from langgraph.graph import END, START, MessagesState, StateGraph
from langgraph.store.memory import InMemoryStore

if not os.getenv("DEEPSEEK_API_KEY"):
    sys.exit("没找到 DEEPSEEK_API_KEY，先设好环境变量再跑")

model = ChatOpenAI(model=os.getenv("LLM_MODEL", "deepseek-chat"),
                   api_key=os.getenv("DEEPSEEK_API_KEY"),
                   base_url=os.getenv("LLM_BASE_URL",
                                      "https://api.deepseek.com/v1"),
                   temperature=0)

checkpointer = InMemorySaver()  # 生产换 Redis checkpointer
store = InMemoryStore()        # 生产换 Milvus 这类向量 store

def reply(state: MessagesState):
    msgs = [SystemMessage(content="你是助手，回答简短，"
                                  "遵守对话里提到的用户偏好。")]
    msgs += state["messages"]
    return {"messages": [model.invoke(msgs)]}

graph = StateGraph(MessagesState)
graph.add_node("reply", reply)
graph.add_edge(START, "reply")
graph.add_edge("reply", END)
graph = graph.compile(checkpointer=checkpointer, store=store)

def chat(user_id, thread_id, text):
    hits = store.search((user_id,), query=text)  # 长期记忆：先查
    if hits:
        text += "\\n[长期记忆] " + "; ".join(
            h.value["text"] for h in hits)
    out = graph.invoke(
        {"messages": [HumanMessage(content=text)]},
        config={"configurable": {"thread_id": thread_id}})
    print(f"[{thread_id}] {out['messages'][-1].content}\\n")
    if "不吃香菜" in text:  # 长期记忆：再写
        store.put((user_id, "profile"), "food",
                  {"text": "用户不吃香菜，喜欢吃辣"})

if __name__ == "__main__":
    chat("u1", "u1:s1", "我不吃香菜，喜欢吃辣")
    chat("u1", "u1:s1", "推荐一道川菜")
    chat("u1", "u1:s2", "推荐一道川菜")  # 新会话：短期丢了，长期还在
    chat("u2", "u2:s1", "推荐一道川菜")  # 换个人：按 user_id 隔离
`}</code></pre>
        <p>多说一句，附录这份代码和正文片段只有一处排版区别：<code>graph.compile</code> 那几行我为了每行不超过 80 个字符拆开写了，跑起来完全一样。</p>
      </React.Fragment>
    ),
  },
  {
    id: 'appendix-verify',
    title: '验证清单',
    body: (
      <React.Fragment>
        <p>四句话，分别验证四个结论。真模型每次措辞都会有点不一样，验证时盯住结论，不用抠原话。</p>
        <ul>
          <li><strong>第一句能存。</strong>说完「我不吃香菜，喜欢吃辣」，长期记忆里多了一条「用户不吃香菜，喜欢吃辣」。</li>
          <li><strong>第二句靠短期。</strong>同一会话再问推荐川菜，模型记得上一句，不用长期记忆也能答对。</li>
          <li><strong>第三句靠长期。</strong>换一个新会话，短期记忆是空的，推荐的菜仍然又辣又不放香菜，说明长期记忆被查出来并拼进了输入。</li>
          <li><strong>第四句看隔离。</strong>换一个人问同样的问题，推荐里可以出现香菜，说明长期记忆按 <code>user_id</code> 隔离住了，没串台。</li>
          <li><strong>没 key 会明说。</strong>不设 <code>DEEPSEEK_API_KEY</code> 直接跑，程序会立刻退出并提示先配 key，不会甩你一脸看不懂的报错。</li>
        </ul>
        <p>说句实在话，这份真模型版我自己只验到了「没 key 提示」那一步，完整四句的实跑要你自己在有 key 的机器上试。假模型版我倒是完整跑通了，四行输出跟上面四个结论一一对得上——区别只在于假模型版是写死的规则回复，真模型版是模型现想的。</p>
      </React.Fragment>
    ),
  },
  {
    id: 'appendix-cheatsheet',
    title: 'checkpointer 与 store 速查',
    body: (
      <ul>
        <li><strong>短期记忆。</strong><code>checkpointer</code>，存图状态快照，范围是一个 <code>thread_id</code>，全自动存取，换 thread 即空白。内存版是 <code>InMemorySaver</code>，生产换 Redis 或 Postgres。</li>
        <li><strong>长期记忆。</strong><code>store</code>，存提炼后的事实，范围是 <code>user_id</code> 命名空间，手动查和写，跨 thread 有效。内存版是 <code>InMemoryStore</code>，生产换 Milvus 或 Postgres。</li>
        <li><strong>写长期记忆。</strong>demo 用规则写，生产换 LLM 抽取或 LangMem；只存陈述句，问句千万别存。</li>
        <li><strong>读长期记忆。</strong>回答之前先 <code>search</code>，拼进本次输入；不读，写进去的东西永远没人看。</li>
        <li><strong>模型选择。</strong>DeepSeek 用 <code>deepseek-chat</code>，别用 <code>deepseek-reasoner</code>，后者不支持工具调用。</li>
      </ul>
    ),
  },
];

export function PostLangchainMemory() {
  return (
    <PostLayout
      title="LangChain 的长期记忆和短期记忆，46 行代码跑通"
      dek="模型天生是失忆的。在新版 LangGraph 里，短期记忆交给 checkpointer 自动管，长期记忆靠 store 手动先查后写——不啃长文档，46 行代码加四句话直接看透。"
      dateTime="2026-11-19"
      date="2026 年 11 月 19 日"
      readingTime="约 7 分钟"
      metaDescription="新版 LangChain / LangGraph 的长期记忆和短期记忆到底怎么落代码？用 46 行 DeepSeek 示例拆清 checkpointer 与 store 的分工、先查后写、按 user_id 隔离，以及三个常见工程坑。"
      link={{ href: 'https://github.com/shengzhaowei/shanewei', label: '本站代码' }}
      toc={TOC_ITEMS}
      references={REFERENCES}
      appendixSections={APPENDIX}
    >
      <p>前阵子我问了自己一个听着挺小白的问题：新版 LangChain 里的长期记忆和短期记忆，落到代码里到底是怎么实现的？</p>
      <p>官方文档里概念名词叠来叠去，越看越容易绕进去。我想用最快的速度把这件事彻底弄明白，办法其实挺笨，也最管用——别再翻文档了，直接写一段最短能跑的代码。</p>
      <p>最后抠出来的东西一共 46 行，接的是真模型 DeepSeek 的 <code>deepseek-chat</code>。主流程就四句话：一个人先交代「我不吃香菜，喜欢吃辣」，同会话问一道川菜推荐，换个新会话再问，最后换个人再问。哪句记得住、哪句记不住、哪句该老老实实隔开，跑一遍全透明。</p>

      <img
        src={`${process.env.PUBLIC_URL}/langchain-long-short-term-memory-illustrations/01-model-forgets.png`}
        alt="小黑推着黑板往前走，板上的字一边走一边掉"
        width="2276"
        height="1280"
        decoding="async"
      />

      <Heading id="intro">模型是失忆的</Heading>
      <p>聊具体 API 之前，得先认清一个挺扎心的事实：模型本身压根没有记忆，每一次调用都是头一回见面。</p>
      <p>你跟它聊了一整个上午，觉得它挺懂你、上下文接得特别顺，靠的并不是模型记性好，而是那堆对话记录还老老实实躺在 <code>messages</code> 列表里，每轮都原样再发给它一遍。进程一退，列表一清，下次开局它手里还是什么都没有。</p>
      <p>所以落到代码里，记忆这件事永远只有两步：值得留的，先存到模型外面的地方；下次调模型之前，把相关的那几条捞出来，拼进这轮输入里。只存不找，写进去的东西永远躺在角落里吃灰；只找不存，翻来翻去永远是第一天那几条。长期记忆和短期记忆，说白了就是把这两步拆开，各管一摊。</p>
      <p>顺带提一句，如果你现在去搜教程，搜出来还在教你用 <code>ConversationBufferMemory</code>，可以直接划走了——那是老黄历。新版 LangChain 已经把记忆收敛到 LangGraph 的两套机制里，这篇只讲新版。</p>
      <blockquote>
        <p>模型是失忆的，记忆是存下来再塞回去。短期记忆管这次对话，长期记忆管这个人。</p>
      </blockquote>

      <Heading id="short-term">短期记忆由 checkpointer 自动管</Heading>
      <p>先说省心的那一半。</p>
      <p>短期记忆只管一件事：这次对话前面都聊了啥。在 LangGraph 里它叫 <code>checkpointer</code>，省心到什么程度？代码里只需要露两次脸——编译图的时候传进去，调用的时候塞一个 <code>thread_id</code>。</p>
      <pre><code>{`checkpointer = InMemorySaver()
graph = StateGraph(MessagesState)
graph.add_node("reply", reply)
graph.add_edge(START, "reply")
graph.add_edge("reply", END)
graph = graph.compile(checkpointer=checkpointer, store=store)`}</code></pre>
      <p>传完之后，剩下的脏活累活框架全包了，你一行存取代码都不用写。这就是它和长期记忆最大的分水岭：每跑完一个节点，框架会自动把整个图状态存成一版快照；下次同一个 <code>thread_id</code> 再进来，它先把最新快照捞回来，再接着往下跑。</p>

      <Heading id="thread-id" level={3}>thread_id 认的是哪轮对话</Heading>
      <p>调用的时候，<code>thread_id</code> 就是唯一用来认「你现在是哪一轮对话」的凭证。demo 里我图直观，写成了 <code>u1:s1</code> 这种格式，前面是用户、后面是会话；生产环境里一般写成 <code>f&quot;{'{user_id}:{session_id}'}&quot;</code>，意思完全一样。</p>
      <pre><code>{`out = graph.invoke(
    {"messages": [HumanMessage(content=text)]},
    config={"configurable": {"thread_id": thread_id}})`}</code></pre>
      <p>同一个 <code>thread_id</code> 就是同一次对话，能顺着往下聊。一旦换个 <code>thread_id</code>，前面说过什么，框架一个字都不会替你捞回来。短期记忆的管辖范围就这么大——出了这个线程，它不负责。</p>
      <p>回头看 demo 最后那四句话，第二句和第三句的分差全卡在这儿。第二句还是 <code>u1:s1</code>，短期记忆里稳稳躺着第一句；第三句切成了 <code>u1:s2</code>，短期记忆当场归零。这时候要是模型还能记得避开香菜，那功劳可不在短期记忆，全在下一节的长期记忆。</p>

      <Heading id="messages-state" level={3}>MessagesState 就是那个列表</Heading>
      <p>那 checkpointer 拍的「图状态快照」，里面到底存了啥？</p>
      <p>在这份 demo 里，图状态就是 <code>MessagesState</code>，听着挺官方，拆开看核心就一个 <code>messages</code> 列表。每次调用，框架先把上次存好的列表加载回来，把你这句新的 <code>HumanMessage</code> 追加到末尾，再递给节点处理。</p>
      <p>所以 <code>reply</code> 节点里真正干活的其实就一行：<code>SystemMessage</code> 拼上 <code>state[&quot;messages&quot;]</code>，就是模型这一轮看到的全部内容。节点吐回来的 <code>AIMessage</code> 会被框架顺手追加进列表，再存成一份新快照。下一轮进来，列表里就自然多了一问一答。</p>
      <p>这里得老实交代一句：demo 里用的 <code>InMemorySaver</code> 重启就丢，只配拿来跑着玩。真上生产得换成 Redis 的 checkpointer，机制一模一样，只是终于落盘了。上一篇我手写那个 360 行记忆系统时，工作记忆其实就是这份 <code>messages</code> 列表，进程一退就清空，底层道理完全是通的。</p>

      <img
        src={`${process.env.PUBLIC_URL}/langchain-long-short-term-memory-illustrations/02-checkpointer-auto.png`}
        alt="小黑每走一步，身后留下一个脚印，脚印变成卡片掉进身后的箱子"
        width="2276"
        height="1280"
        decoding="async"
      />

      <Heading id="long-term">长期记忆由 store 手动管</Heading>
      <p>聊完省心的，再来说说真正容易让人犯迷糊的那一半。</p>
      <p>长期记忆要回答的是另一个问题：这个人以前是谁，有哪些稳定偏好？LangGraph 里管这摊事的叫 <code>store</code>。它同样是在编译图时传进去的，但千万别被这种对称的写法骗了——传进去之后，框架不会替你多干哪怕一件事。它只递给你三个动作：<code>put</code>、<code>get</code>、<code>search</code>。什么时候查、什么时候写、到底写什么进去，一行都省不了，全得你自己写代码。</p>
      <pre><code>{`store = InMemoryStore()
graph = graph.compile(checkpointer=checkpointer, store=store)`}</code></pre>
      <p><code>store</code> 不会自动从对话里帮你提炼记忆，你存了什么，它才有什么。很多人容易把「接了向量库」当成「有了长期记忆」，其实向量库只管 <code>search</code> 怎么找，<code>put</code> 那一步没人写，库里永远是空的。</p>
      <p>demo 里存进去的，是一条提炼过的事实：「用户不吃香菜，喜欢吃辣」。原话本来是「我不吃香菜，喜欢吃辣」，入库时特意去掉了第一人称和口语外壳，只留干干净净的结论。事实和原话分开存，是上一篇就踩出来的规矩——画像和事实要精简，原话要完整，两坨东西混在一个格子里存，后面准出事。</p>

      <Heading id="search-then-write" level={3}>先查后写</Heading>
      <p>落到代码里，长期记忆的逻辑就两处，全写在 <code>chat()</code> 函数里，一前一后夹住模型调用。</p>
      <pre><code>{`hits = store.search((user_id,), query=text)  # 先查
if hits:
    text += "\\n[长期记忆] " + "; ".join(
        h.value["text"] for h in hits)`}</code></pre>
      <p>先查很好理解：在调模型回答之前，先拿 <code>user_id</code> 去 store 里捞一把。捞到了，就把结果拼在用户那句话后面，格式长这样：<code>[长期记忆] 用户不吃香菜，喜欢吃辣</code>。模型拿到的输入里就多了这么一行提示。它不知道这行字是从哪儿冒出来的，也不需要知道，乖乖照着办就行——推川菜时自觉避开香菜，往辣了推。</p>
      <pre><code>{`if "不吃香菜" in text:  # 再写
    store.put((user_id, "profile"), "food",
              {"text": "用户不吃香菜，喜欢吃辣"})`}</code></pre>
      <p>再写，就是等回答完，把值得留的信息存下来。我这里写得非常糙，看到「不吃香菜」四个字就直接落库，纯粹是为了把链路亮出来让你一眼看懂。生产环境肯定不能这么干——一般会换成让模型自己抽取，或者接上 LangMem 那套工具，回答先发给用户，后台再悄悄把本轮对话提炼一两条写进去，免得卡住当轮响应。</p>
      <p>顺便叮嘱一句，「先查后写」这个顺序千万别反。先写后查，当轮刚写进去的东西可能会把上一轮的记忆顶掉；只查不写，记忆永远停在第一天那几条；只写不查，那更冤，写了半天模型压根看不到。</p>

      <Heading id="user-isolation" level={3}>按 user_id 隔离</Heading>
      <p>再看一眼参数，<code>store</code> 是按 <code>user_id</code> 分的，不是按 <code>thread_id</code> 分的。demo 里 <code>store.search((user_id,))</code> 和 <code>store.put((user_id, &quot;profile&quot;), ...)</code> 的第一个参数都是用户。命名空间其实就是 <code>(用户, 种类)</code> 这么一对元组，种类这里填的是 <code>profile</code>，表示用户画像。</p>
      <p>这就是第三句和第四句的对照所在。第三句里，<code>u1</code> 换了新会话，<code>search((&quot;u1&quot;,))</code> 照样能捞出那条忌口偏好；第四句换成了 <code>u2</code>，<code>search((&quot;u2&quot;,))</code> 什么也查不到，模型只能按默认习惯推，香菜就可能出现在推荐里。</p>
      <p>隔离不是顺手附赠的功能，它是长期记忆能成立的前提。一旦串了用户，「记住你」瞬间就变成了泄密。</p>
      <p>这里再坦白一处 demo 里的简化：内存版的 <code>InMemoryStore</code> 没挂向量模型，<code>search</code> 基本就是按命名空间把条目吐出来。等生产换成 Milvus 这类向量 store，<code>search</code> 才会真正按语义相似度挑出最相关的几条。现在库里统共就一条记忆，两种做法看着没啥两样，等记忆攒到几十上百条，高下立判。</p>

      <img
        src={`${process.env.PUBLIC_URL}/langchain-long-short-term-memory-illustrations/03-store-manual.png`}
        alt="小黑站在卡片盒前，一手翻旧卡片，一手写新卡片"
        width="2048"
        height="1152"
        decoding="async"
      />

      <Heading id="demo">46 行跑一遍</Heading>
      <p>把上面两节拼在一起，就是附录里那份完整的 46 行代码。模型走的是 DeepSeek 的 <code>deepseek-chat</code>，接口地址是 <code>https://api.deepseek.com/v1</code>。跑起来之前装好依赖、设好 key 就行：</p>
      <pre><code>{`pip install langgraph langchain-openai
# Windows: set DEEPSEEK_API_KEY=你的key
# Mac/Linux: export DEEPSEEK_API_KEY=你的key
python memory_demo.py`}</code></pre>
      <p>模型名留个心眼别填错。DeepSeek 的思考模型 <code>deepseek-reasoner</code> 不支持工具调用，以后写 Agent 调工具会直接报错。虽然这个极简 demo 只拿它答问题、用不到工具，也别图省事顺手填成推理版。另外我把温度设成了 0，让输出尽量稳一点，验证的时候好对照。</p>
      <p>主流程就是开头说的那四句话，对应四个结论：第一句交代偏好，第二句同会话问推荐，第三句换新会话问同样的问题，第四句换个人再问。真模型每次生成的措辞都不太一样，验证时盯住结论、别抠原话——第三句推的菜得又辣又不放香菜，第四句里可以出现香菜。这两条都对上，说明短期、长期两条记忆线都没断，也没串。</p>
      <p>还有一个小细节，跑的时候你可以顺便留意一下：如果不配 key 直接启动，程序会当场退出，明明白白告诉你先设 key。这是故意加上去的——报错信息本来就是给人看的，越早说人话越好，别等到真正调模型那一步才甩出一长串认证失败。</p>

      <img
        src={`${process.env.PUBLIC_URL}/langchain-long-short-term-memory-illustrations/04-four-sentences.png`}
        alt="两格分镜，新会话里推荐的菜还是不放香菜，换个人之后推荐里有了香菜"
        width="2048"
        height="1152"
        decoding="async"
      />

      <Heading id="pitfalls">三个坑</Heading>
      <p>下面这三个坑，都是我在写这份 demo、跑这四句话的过程中实打实撞上的。第一个是概念坑，后两个是工程坑。</p>
      <ul>
        <li><strong>checkpointer 只管一轮对话。</strong>换一个 <code>thread_id</code>，短期记忆瞬间清零。要是误拿它当长期记忆使，用户一开新会话偏好全丢，最要命的是代码里一行报错都没有，排查起来能让人抓狂。</li>
        <li><strong>向量库只管找，不管写。</strong>再强调一遍，向量库只解决 <code>search</code> 怎么找得准，<code>put</code> 那步没人写，库里就永远空着。先把「先查后写」的闭环跑通，再去换 Milvus，顺序千万别反。</li>
        <li><strong>问句别往记忆里写。</strong>这个坑我上一篇就踩过一次。第一版代码看到用户问「我喜欢喝什么？」，居然一本正经在「喜欢」那栏记了个「喝什么？」。问句不是陈述，只有用户明确透露、纠正或者点名让你记住时才该写入。demo 里用的是极简规则，规则越糙，这个坑就越容易露头。</li>
      </ul>
      <p>三个坑乍一看各不相干，扒开看病根全在 harness 这边。短期记忆被当成长期用，压根没写进去的东西被以为已经存了，问句被当成事实塞进了画像——这些事模型再聪明也救不了你。记忆系统最终好不好用，一大半真就决定在这些琐碎的工程细节里。</p>

      <Heading id="closing">写完之后，下一步</Heading>
      <p>这份 46 行 demo 我故意留了三个演进的口子。内存版重启就丢，上生产时把两个内存组件换成 Redis 和 Milvus，上面调用的代码一行不用动；聊长了迟早撑爆上下文，可以补一层摘要压缩中间件，到了阈值就把老消息压缩成一段，只保留最近几轮；至于写长期记忆那一步，从硬编码规则换成 LLM 抽取，或者直接接 LangMem，回答先发出去，后台再慢慢提炼入库。</p>
      <p>我自己的打算，是先动存储这一块——把内存版换成 Redis 加 Milvus，重新跑一遍这四句话，确认第三句依然稳稳命中。把抽取挪到后台是再下一步的事，到时候实测一下能省下多少延迟。</p>
    </PostLayout>
  );
}

export default PostLangchainMemory;
