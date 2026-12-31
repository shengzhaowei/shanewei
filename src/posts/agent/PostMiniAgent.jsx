import React from 'react';
import { PostLayout, Heading } from '../../PostLayout';

const TOC_ITEMS = [
  { id: 'intro', label: '引言' },
  { id: 'loop', label: '核心就一个循环' },
  { id: 'tools', label: '工具就是函数加一段描述' },
  { id: 'memory', label: '记忆就是消息历史' },
  { id: 'guard', label: '护栏就是步数上限和错误处理' },
  { id: 'left-out', label: '故意没写的东西' },
  { id: 'run', label: '跑起来，DeepSeek 版' },
  { id: 'closing', label: '收尾，从 100 行到生产系统' },
];

const REFERENCES = [
  {
    href: 'https://www.anthropic.com/engineering/building-effective-agents',
    label: 'Building effective agents',
    note: 'Agent 与工作流的分界：模型在循环中自己决定下一步',
  },
  {
    href: 'https://arxiv.org/abs/2210.03629',
    label: 'ReAct: Synergizing Reasoning and Acting in Language Models',
    note: 'Thought-Action-Observation 循环的出处',
  },
  {
    href: 'https://platform.openai.com/docs/guides/function-calling',
    label: 'OpenAI Function Calling',
    note: '工具声明的 JSON Schema 格式',
  },
  {
    href: 'https://api-docs.deepseek.com/',
    label: 'DeepSeek API 文档',
    note: 'deepseek-chat 支持 Function Calling；deepseek-reasoner 不支持',
  },
  {
    href: 'https://github.com/Eynzof/Hermes-CN-Core',
    label: 'Hermes-CN-Core',
    note: '本文对照的生产级 Agent 内核',
  },
];

const APPENDIX = [
  {
    id: 'appendix-full-code',
    title: '完整代码（DeepSeek 版，共 95 行）',
    body: (
      <React.Fragment>
        <p>下面就是全文拆解的那份代码，原样贴出，直接复制就能跑。算上注释和空行，统共 95 行。</p>
        <pre><code>{`"""80 行手写 Agent（DeepSeek 版）：ReAct 循环 + 工具调用。
跑法：
    pip install openai
    去 https://platform.deepseek.com/api_keys 申请一个 API Key
    设置环境变量 DEEPSEEK_API_KEY（可选 LLM_MODEL）
    python mini-agent-deepseek.py

注意：Agent 必须用 deepseek-chat。deepseek-reasoner（思考模型）
不支持 Function Calling，调工具会报错，所以不要把它填进 LLM_MODEL。
"""
import json
import os

from openai import OpenAI

client = OpenAI(
    base_url="https://api.deepseek.com",  # DeepSeek 官方接口，兼容 OpenAI 协议
    api_key=os.environ["DEEPSEEK_API_KEY"],
)
MODEL = os.environ.get("LLM_MODEL", "deepseek-chat")


# ---------- 1. 工具：就是普通函数 + 一段给模型看的描述 ----------
def read_file(path: str) -> str:
    with open(path, encoding="utf-8") as f:
        return f.read()


def write_file(path: str, content: str) -> str:
    with open(path, "w", encoding="utf-8") as f:
        f.write(content)
    return f"已写入 {path}（{len(content)} 字）"


TOOLS = {
    "read_file": (
        read_file,
        {"type": "function", "function": {
            "name": "read_file",
            "description": "读取指定文件的内容",
            "parameters": {"type": "object",
                           "properties": {"path": {"type": "string"}},
                           "required": ["path"]},
        }},
    ),
    "write_file": (
        write_file,
        {"type": "function", "function": {
            "name": "write_file",
            "description": "把内容写入指定文件（会覆盖）",
            "parameters": {"type": "object",
                           "properties": {
                               "path": {"type": "string"},
                               "content": {"type": "string"},
                           },
                           "required": ["path"]},
        }},
    ),
}

SYSTEM = "你是一个会用工具的助手。需要查资料或写文件时调用工具，不要编造内容。"


# ---------- 2. 循环：这就是 Agent 的全部 ----------
def run(user_input: str, max_steps: int = 10) -> str:
    messages = [
        {"role": "system", "content": SYSTEM},
        {"role": "user", "content": user_input},
    ]
    for _ in range(max_steps):
        resp = client.chat.completions.create(
            model=MODEL,
            messages=messages,
            tools=[spec for _, spec in TOOLS.values()],
        )
        msg = resp.choices[0].message
        messages.append(msg)  # 把模型的回复也记进历史
        if not msg.tool_calls:
            return msg.content or "（无回答）"
        for call in msg.tool_calls:
            fn, _ = TOOLS[call.function.name]
            try:
                result = fn(**json.loads(call.function.arguments))
            except Exception as e:
                result = f"工具出错：{e}"
            messages.append({
                "role": "tool",
                "tool_call_id": call.id,
                "content": str(result),
            })
    return "步数用完，我主动停下来了（防止死循环）"


if __name__ == "__main__":
    print(run(input("你：")))`}</code></pre>
      </React.Fragment>
    ),
  },
  {
    id: 'appendix-lines',
    title: '行数分布',
    body: (
      <React.Fragment>
        <p>把这 95 行的去向摊开看看——搞懂 Agent 之前，先看清楚代码都花在了哪儿。</p>
        <ul>
          <li><strong>工具定义，约 25 行。</strong>两个普通函数，加上它们各自的 JSON Schema 声明。</li>
          <li><strong>循环，约 25 行。</strong><code>run()</code> 函数负责调模型、执行工具、回填结果、再调模型。</li>
          <li><strong>消息历史，约 5 行。</strong><code>messages</code> 列表的初始化，这就是 Agent 的记忆。</li>
          <li><strong>错误处理，约 5 行。</strong><code>try/except</code> 把工具报错原样喂回去，不让程序直接崩掉。</li>
          <li><strong>护栏，约 5 行。</strong><code>max_steps</code> 步数上限，防死循环。</li>
          <li><strong>其余约 30 行。</strong>配置、客户端初始化、系统提示词与命令行入口。</li>
        </ul>
      </React.Fragment>
    ),
  },
];

export function PostMiniAgent() {
  return (
    <PostLayout
      title="100 行代码写一个 Agent，手写 ReAct 循环"
      dek="不用急着背框架 API。一个 for 循环加两个普通函数，剥到最里层，这就是 Agent 的全部。"
      dateTime="2026-11-14"
      date="2026 年 11 月 14 日"
      readingTime="约 6 分钟"
      metaDescription="不用任何框架，不到 100 行 Python 手写一个能跑的 DeepSeek Agent：拆透 ReAct 循环、工具声明、消息历史、步数护栏，以及从最小循环到生产系统中间隔着什么。"
      toc={TOC_ITEMS}
      references={REFERENCES}
      appendixSections={APPENDIX}
    >
      <p>拿文末那份 DeepSeek 版代码第一次跑通的时候，我随手丢给它一句任务：「读一下 README，再写个总结保存到 summary.txt。」</p>
      <p>回车敲下去，我就在旁边看着。它自己先调了 <code>read_file</code> 把文件读出来，接着又调了 <code>write_file</code> 把总结写进磁盘，中间一步没让我插手。跑完那一刻其实挺祛魅的——大家天天挂在嘴边的 Agent，剥到最里层，说白了就是一个循环。</p>
      <p>完整代码贴在文末附录里，算上注释和空行统共 95 行。先装好 <code>openai</code>，配好 <code>DEEPSEEK_API_KEY</code>，照着抄下来就能跑。</p>

      <Heading id="intro">引言</Heading>
      <p>想动手学 Agent 开发的人，第一步特别容易卡在「选哪个框架」上。我挺理解这种感觉——打开社区满屏都是新框架、新概念，文档翻了一堆，代码一行还没跑，先被阵仗唬住了。</p>
      <p>我自己的看法倒挺直接：一开始根本不用自己设计一套 Agent 加 harness。harness 固然重要，但最核心的那一块比想象中简单得多。想把 Agent 摸透，最快也最不绕弯路的办法，就是亲手把最核心的循环写一遍。</p>
      <p>这 100 行就是那次练手。一个 ReAct 循环，两个文件工具，接一个 DeepSeek 模型。它能读文件、写文件，自己决定先读再写，工具出错也能自己接住。RAG、多 Agent、记忆系统全都没写。东西看着极简，但它确实是一个货真价实的 Agent，也是看懂所有复杂 Agent 的起点。</p>

      <Heading id="loop">核心就一个循环</Heading>
      <p>ReAct 这词听着挺学术，翻成人话其实就六个字：想、动、看结果——然后接着想、接着动、接着看，直到想明白为止。论文里叫 Thought、Action、Observation，落到代码里，就是一个平平无奇的 <code>for</code> 循环，分别对应模型想、代码执行、结果再回到模型手里。</p>

      <img
        src={`${process.env.PUBLIC_URL}/mini-agent-100-lines-illustrations/01-loop-track.png`}
        alt="小黑坐环形轨道小车上，手里捏着纸条，先想想、动手、看结果、再想一遍"
        width="2048"
        height="1152"
        decoding="async"
      />

      <p><code>run()</code> 函数就是这个循环的全部，完整贴在下面：</p>
      <pre><code>{`def run(user_input: str, max_steps: int = 10) -> str:
    messages = [
        {"role": "system", "content": SYSTEM},
        {"role": "user", "content": user_input},
    ]
    for _ in range(max_steps):
        resp = client.chat.completions.create(
            model=MODEL,
            messages=messages,
            tools=[spec for _, spec in TOOLS.values()],
        )
        msg = resp.choices[0].message
        messages.append(msg)  # 把模型的回复也记进历史
        if not msg.tool_calls:
            return msg.content or "（无回答）"
        for call in msg.tool_calls:
            fn, _ = TOOLS[call.function.name]
            try:
                result = fn(**json.loads(call.function.arguments))
            except Exception as e:
                result = f"工具出错：{e}"
            messages.append({
                "role": "tool",
                "tool_call_id": call.id,
                "content": str(result),
            })
    return "步数用完，我主动停下来了（防止死循环）"`}</code></pre>
      <p>分工其实特别清楚。模型只动嘴，决定说什么话、要调什么工具；代码才动手，老老实实去执行，把结果端回来。每一轮模型都能看到完整的历史，顺着上一轮工具吐出来的结果，自己判断下一步该干嘛。循环这么转起来，Agent 就越跑越明白。</p>

      <Heading id="tools">工具就是函数加一段描述</Heading>
      <p>那工具又是什么？别被 Function Calling 这名字吓到，工具本身就是普通函数。<code>read_file</code> 读文件，<code>write_file</code> 写文件，跟你平时写的函数一模一样。真正让它变成 Agent 工具的，是函数旁边配的那段声明。</p>
      <pre><code>{`"read_file": (
    read_file,
    {"type": "function", "function": {
        "name": "read_file",
        "description": "读取指定文件的内容",
        "parameters": {"type": "object",
                       "properties": {"path": {"type": "string"}},
                       "required": ["path"]},
    }},
)`}</code></pre>
      <p>这段声明是一个 JSON Schema，拆开看就四块：<code>type</code> 固定写 <code>function</code>，告诉接口这是个函数工具；<code>name</code> 是模型调用时点名用的，代码靠它找回对应的 Python 函数；<code>description</code> 是一句话用途说明，模型选不选得准全靠它，写得越准、调得越准；<code>parameters</code> 用来约定参数，<code>properties</code> 列名字和类型，<code>required</code> 列必填项。模型照着这个格式吐出参数，代码拿 <code>json.loads</code> 解出来传给函数。</p>
      <p>别小看 <code>description</code> 这短短一行。要是手滑把读文件的描述写成了写入文件，模型想读文件的时候就会乖乖去调写文件。工具声明就是写给模型看的接口文档，糊弄不得。</p>

      <img
        src={`${process.env.PUBLIC_URL}/mini-agent-100-lines-illustrations/03-infographic-drawer-manual.png`}
        alt="文件柜两个抽屉，抽屉上贴着 read_file 和 write_file 的描述卡片，声明是给模型看的接口文档"
        width="2048"
        height="1152"
        decoding="async"
      />

      <Heading id="memory">记忆就是消息历史</Heading>
      <p>循环跑起来之后，你可能会问：下一轮模型怎么知道自己上一轮干了什么？</p>
      <p>答案朴素得很——全靠 <code>messages</code> 这个列表。系统提示词、用户问题、每轮模型的回复、每个工具吐出来的结果，全都按顺序攒在里头。列表一清空，模型当场失忆，上一轮调过啥工具、拿回啥结果，一问三不知。</p>
      <p>代码里把工具结果 <code>append</code> 回历史的那一行，就是 ReAct 里 Observation 回到模型手里的关键一跃。循环能越跑越明白，靠的就是这个列表在一轮一轮攒上下文。</p>
      <p>当然，上下文窗口就那么大，对话一长列表迟早撑爆，进生产就得做压缩和摘要。但底层机制就是这么一个列表，先把机制摸透，再谈优化。</p>

      <img
        src={`${process.env.PUBLIC_URL}/mini-agent-100-lines-illustrations/02-memory-stack.png`}
        alt="小黑踮脚顶着一摞歪歪斜斜的纸，列表一空就失忆"
        width="2048"
        height="1152"
        decoding="async"
      />

      <Heading id="guard">护栏就是步数上限和错误处理</Heading>
      <p>循环能转起来是一回事，敢不敢放手让它一直跑是另一回事。下面这两个护栏摆在这儿，真出意外才不至于失控：</p>
      <ul>
        <li><strong><code>max_steps = 10</code>。</strong>模型偶尔会犯倔，一直不停地调工具。步数上限就是防死循环的刹车，走到第 10 步就主动停下来，返回一句话交代清楚。少了它，一次模型抽风就可能让程序无限跑下去。</li>
        <li><strong><code>try/except</code>。</strong>工具报错的时候，别让整个进程直接崩掉，而是把错误文本原样喂回给模型，让它自己判断是重试还是换个法子。记住一句话：工具出错是常态，崩掉才是事故。</li>
      </ul>
      <p>除了这两条明面上的护栏，还有一个经常被忽略的隐性护栏：只读与可控的工具边界。给 Agent 的工具越少、权限越小，翻车的代价就越低。读文件、查数据是最稳的起步选择；写文件会覆盖原内容，已经得留个心眼；至于删文件、直接改生产数据，压根不该出现在起步的工具箱里。</p>

      <img
        src={`${process.env.PUBLIC_URL}/mini-agent-100-lines-illustrations/04-infographic-step-brake.png`}
        alt="步数条走满 10 格，到了就停，工具出错喂回去，步数上限是死循环的刹车"
        width="2048"
        height="1152"
        decoding="async"
      />

      <Heading id="left-out">故意没写的东西</Heading>
      <p>看到这儿，你可能已经发现了：这 100 行里缺了一大堆常见名词。RAG 没写，多 Agent 没写，记忆系统没写，LangChain 这类框架也一个没上。</p>
      <p>不是忘了，是故意没写。</p>
      <p>那些东西全是在循环外面一层层加的模块，而 Agent 真正的骨架，就是里头这二十来行循环。20 行就能写明白的东西，根本不需要套个重框架把本质遮住。框架当然有用，它是给生产环境扛工程化脏活的——管重试、管观测、管权限、管部署。等你先把这个最小循环手写过一遍，再去翻任何框架的源码，每一层抽象在解决什么问题，一眼就能看透。</p>
      <p>把顺序走反，其实是初学者最容易绕的一条弯路：上来先啃框架 API，越用越心虚，最后还得回头补这个循环。倒过来走，理解来得更快，根基也更牢。</p>

      <Heading id="run">跑起来，DeepSeek 版</Heading>
      <p>动手跑一遍很简单：先 <code>pip install openai</code>，去 DeepSeek 平台申请一个 API Key，配好环境变量 <code>DEEPSEEK_API_KEY</code>，然后跑 <code>python mini-agent-deepseek.py</code> 就行。</p>
      <p>跑起来之后，可以试试开头那句：「读一下 README，再写个总结保存到 summary.txt。」亲眼看着它自己先调 <code>read_file</code>，再调 <code>write_file</code>，对 Agent 是怎么干活的，手感一下子就出来了。</p>
      <p>这里顺手标一个坑：模型一定选 <code>deepseek-chat</code>。<code>deepseek-reasoner</code> 是思考模型，不支持 Function Calling，填进去一调工具就会直接报错。真想用思考能力，可以另起一路只做纯文本推理，那是后面的进阶玩法，先把 <code>deepseek-chat</code> 这版稳稳跑通。</p>

      <Heading id="closing">收尾，从 100 行到生产系统</Heading>
      <p>聊到这儿，顺手把这 100 行和真实生产系统对个齐。它们之间其实就隔着三层：工具层放更多、更安全的工具；管控层管登录、审计、权限和部署；评测层管题库、打分和回归。循环本身理解透了，Agent 开发剩下的活，就是往循环外面加这三层东西。</p>
      <p>拿我之前做的 ERP 数据智能体对照一下特别直观：Hermes 内核底子就是这个循环，外面裹上了工具注册、会话管理和权限；数据服务那 7 个工具，其实就是 <code>TOOLS</code> 那个字典的放大版；评测就是盯着这个循环的每一步答得准不准。内核不用重写，循环永远是这一个，真正的定制全落在工具层、管控层和评测层。</p>
      <p>先把这 100 行跑通，再谈框架和平台。亲手写过一个 Agent，和只会调框架接口，对这件事的理解，真不是一回事。</p>
      <p>如果你想看看从这个最小循环一路往上长，工业级的运行框架最后长什么样，我在<a href="/posts/learnagentai-dsh-harness">图解 DSH</a>里拆过一遍约一百万行的源码，正好可以接着对照看。</p>
    </PostLayout>
  );
}

export default PostMiniAgent;
