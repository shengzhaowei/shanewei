import React from 'react';
import { PostLayout, Heading } from '../../PostLayout';

const TOC_ITEMS = [
  { id: 'intro', label: '引言' },
  { id: 'one-loop', label: '一个 Agent 还是一个循环' },
  { id: 'patterns', label: '五种组织方式' },
  { id: 'cost', label: '什么时候不该用多智能体' },
  { id: 'langgraph', label: 'LangGraph，把路由画成图' },
  { id: 'crewai', label: 'CrewAI，把团队写成角色和任务' },
  { id: 'autogen', label: 'AutoGen，把协作写成群聊' },
  { id: 'metagpt', label: 'MetaGPT，把协作写成软件公司的 SOP' },
  { id: 'agents-sdk', label: 'OpenAI Agents SDK，把移交写成工具' },
  { id: 'adk', label: 'Google ADK，把流程写成树' },
  { id: 'choose', label: '怎么选，三张对照表' },
  { id: 'closing', label: '收尾，先手撕，再选框架' },
];

const REFERENCES = [
  {
    href: 'https://www.anthropic.com/engineering/building-effective-agents',
    label: 'Building effective agents',
    note: 'Anthropic 对 Agent 与工作流的分界，以及协调员-工人等五种模式的出处',
  },
  {
    href: 'https://www.anthropic.com/engineering/built-multi-agent-research-system',
    label: 'How we built our multi-agent research system',
    note: 'Anthropic 的多智能体研究系统：领队加并行子 Agent 的做法与 token 代价',
  },
  {
    href: 'https://arxiv.org/abs/2308.00352',
    label: 'MetaGPT: Meta Programming for A Multi-Agent Collaborative Framework',
    note: 'MetaGPT 论文：角色、SOP 与共享消息池，ICLR 2024',
  },
  {
    href: 'https://arxiv.org/abs/2210.03629',
    label: 'ReAct: Synergizing Reasoning and Acting in Language Models',
    note: '单 Agent 循环的出处，也是所有多智能体模式的地基',
  },
  {
    href: 'https://langchain-ai.github.io/langgraph/concepts/multi_agent/',
    label: 'LangGraph: Multi-agent systems',
    note: 'LangGraph 官方对 Supervisor 与 Swarm 两种编排的说明',
  },
];

const APPENDIX = [
  {
    id: 'appendix-handmade',
    title: '手撕版核心代码（delegate_task 的全部）',
    body: (
      <React.Fragment>
        <p>下面这几十行，就是把手撕版从单 Agent 变成多智能体的核心代码，原样摘自 <code>multi_agent.py</code>。完整版 224 行，带了假模型和测试，这里只放最关键的一段。</p>
        <pre><code>{`@dataclass
class Agent:
    name: str
    system: str
    tools: dict = field(default_factory=dict)


def run(agent: Agent, task: str, depth: int = 0) -> str:
    tools = dict(agent.tools)
    if depth == 0:
        def delegate_task(agent_name: str, task: str) -> str:
            # 子 Agent 是全新对话，只拿到 task，
            # 看不到父 Agent 的历史。
            return run(AGENTS[agent_name], task, depth + 1)
        tools["delegate_task"] = (
            delegate_task, _tool(
                "delegate_task",
                "派生一个子 Agent，只返回它的最终摘要",
                {"agent_name": "researcher / analyst / writer",
                 "task": "交给子 Agent 的任务"}))
    messages = [{"role": "system", "content": agent.system},
                {"role": "user", "content": task}]
    for step in range(1, MAX_STEPS + 1):
        content, calls = call_model(agent, messages, specs)
        if not calls:
            return content or "（无回答）"
        # 同一轮的多个 delegate_task 用线程池并行跑
        # 结果按原顺序 append 回去，tool_call_id 对得上
        ...`}</code></pre>
        <p>三条安全线是刻意焊死在代码里的：只允许派生一层，<code>depth == 0</code> 才给 <code>delegate_task</code>；并行走 <code>ThreadPoolExecutor</code>；上下文隔离直接写在 <code>messages</code> 的初始化里，不靠提示词口头嘱咐。</p>
      </React.Fragment>
    ),
  },
  {
    id: 'appendix-cheatsheet',
    title: '选型速查表',
    body: (
      <React.Fragment>
        <ul>
          <li><strong>流程固定、要可审计、要断点续跑，选 LangGraph 或 Google ADK。</strong>路由和顺序全写在代码里，出了事能按图索骥。</li>
          <li><strong>任务天然像一个团队，分工一眼看清，选 CrewAI。</strong>角色、任务、Crew 三个词就能讲明白，演示和中小项目很顺手。</li>
          <li><strong>要辩论、要评审、要让 Agent 互相挑刺，选 AutoGen（0.2 风格 / AG2）。</strong>群聊是最自然的形态，千万别忘了设 max_round。</li>
          <li><strong>产出是结构化文档，一步扣一步，选 MetaGPT。</strong>SOP 配共享消息池，各角色按订阅领自己那份活。</li>
          <li><strong>客服式分流，一个入口分给多个专员，选 OpenAI Agents SDK。</strong>handoffs 是最短路径，还顺带拿了 guardrails 和 tracing。</li>
          <li><strong>只做拆任务、并行干、汇总，真不用上框架，手撕 150 行够了。</strong>先跑通，真需要第 3、4 层能力再请框架进场。</li>
        </ul>
      </React.Fragment>
    ),
  },
  {
    id: 'appendix-terms',
    title: '术语，sub-agent 与 multi-agent',
    body: (
      <React.Fragment>
        <p><strong>sub-agent（子代理）</strong>是被派生出来的单个 Agent 实例。它带着明确的父子关系，活在任务周期里，交完活就退场。它最值钱的用处是上下文隔离，并行只是顺带赚的。Claude Code 的 <code>code-reviewer</code>、Hermes 里 <code>delegate_task</code> 派出去的那个，都是 sub-agent。</p>
        <p><strong>multi-agent（多智能体）</strong>则是多个 Agent 一起协作的系统与架构。它可以有上下级，也可以平起平坐，可以设协调员，也可以谁都不当老大。手撕版里 coordinator 加上 researcher、analyst、writer 四个角色合起来，才叫一套 multi-agent 系统。</p>
        <p>一句话就能分清：sub-agent 管怎么派活，multi-agent 管怎么组队。没有 sub-agent 的 multi-agent 一样成立，比如三个 Agent 平级辩论、投票、互相审稿。</p>
      </React.Fragment>
    ),
  },
];

export function PostMultiAgent() {
  return (
    <PostLayout
      title="Multi-Agent 不是多开几个 Agent：从手撕 150 行到六个开源项目的拆解"
      dek="一个 Agent 是一个循环，多智能体是一套分工、通信与汇总的组织方式。先手撕 150 行把底细看穿，再挨个拆 LangGraph、CrewAI、AutoGen、MetaGPT、OpenAI Agents SDK 和 Google ADK，看它们各自把哪一步做死了。"
      dateTime="2026-11-15"
      date="2026 年 11 月 15 日"
      readingTime="约 12 分钟"
      metaDescription="多智能体不是多开几个 Agent：先手撕 150 行代码看透派生、上下文隔离与汇总，再横向拆解 LangGraph、CrewAI、AutoGen、MetaGPT、OpenAI Agents SDK 与 Google ADK 的设计取舍与选型边界。"
      link={{ href: 'https://github.com/shengzhaowei/shanewei', label: '本文代码与配图所在的仓库' }}
      toc={TOC_ITEMS}
      references={REFERENCES}
      appendixSections={APPENDIX}
    >
      <p>协调员第一步同时派出去两个人：调研员去查三家门店的销量，分析员去算数，各自领了任务头也不回地走了。写手压轴上场，把两边的产出整理进 <code>brief.md</code>——总销量 425，平均 141.7，丰台店最高。</p>
      <p>跑完这一整套，代码一共就 150 行。四个 Agent，底下还是那一个循环，没有半行多余的框架封装。</p>
      <p>说实话，多开几个 Agent 一点都不难，难的是让它们各自闷头干活、互不串台，最后还能严丝合缝拼出一份能直接用的简报。这篇文章就聊这件事：先拿手撕版把派活、隔离、汇总看个透，再回头拆六个主流开源项目，看看大家到底是把同一件事写成了什么模样。</p>

      <Heading id="intro">引言</Heading>
      <p>上一篇的 100 行 Agent，剥到最后就剩一个循环：模型决定调什么工具，代码跑完把结果喂回去，一直转到模型不再调工具为止。多智能体并没有发明什么新循环，它只是在循环外面包了三样东西——派生，把子 Agent 派出去干活；通信，父子之间递任务和交结果；汇总，把几份零散结果攒成一份最终答案。</p>
      <p>我见过不少刚入坑的朋友，最容易走偏的一步就是上来直接背框架 API，等踩了坑再回头补原理。结果每个框架的术语都混了个脸熟，换一个库照样两眼一抹黑。我自己把最小多智能体手敲了一遍，再打开那些框架源码，突然全顺了——它们都在回答同一组问题，只是把答案塞在了不同的地方。</p>
      <blockquote>
        <p>循环还是那个循环。变的是循环外面谁派活、谁说话、谁汇总。</p>
      </blockquote>

      <Heading id="one-loop">一个 Agent 还是一个循环</Heading>
      <p>手撕版拢共 150 行左右，一共四个角色：协调员 coordinator、调研员 researcher、分析员 analyst、写手 writer。任务很朴素，给三家门店出一份销量简报。协调员自己不查数、不算账、也不碰文件，专心干三件事：拆任务、派专员、收汇总。</p>
      <p>那怎么让一个单 Agent 摇身一变成多智能体？其实就多加了一个工具：</p>
      <pre><code>{`def delegate_task(agent_name: str, task: str) -> str:
    return run(AGENTS[agent_name], task, depth + 1)`}</code></pre>
      <p>对协调员来说，调 <code>delegate_task</code> 跟调 <code>lookup</code>、<code>calc</code> 没有任何区别。别看它只有两行，Hermes 里的 <code>delegate_task</code>、OpenAI Agents SDK 里的 handoff，掀开盖子底下也是这个工具，无非外面多包了一层路由、日志和权限。完整核心代码我放在文末附录了。</p>
      <p>跑起来一共三步。第 1 步，协调员一次连调两个 <code>delegate_task</code>，并行把调研员和分析员派出去；拿到他俩交回来的结果后，第 2 步派写手落盘写文件；第 3 步把最终结果汇总给用户。手头没 Key 也能直接验证，假模型照着剧本跑完，写出来的 <code>brief.md</code> 就是总销量 425，平均 141.7，丰台店最高。</p>
      <img
        src={`${process.env.PUBLIC_URL}/multi-agent-guide-illustrations/01-paper-planes.png`}
        alt="协调员小黑站在凳上同时掷出两架纸飞机，两边小桌上的小黑伸手接"
        width="2048"
        height="1152"
        decoding="async"
      />
      <p>活就是这么派出去的。仔细看子 Agent 拿到的东西：一段全新的对话，里面只有分给它的那句任务，完全看不到父 Agent 的聊天历史；反过来，父 Agent 也只收到子 Agent 交回的一句话摘要，看不到它中间翻了多少工具、走了多少弯路。这就是上下文隔离，也是 sub-agent 存在的真正理由——并行，只是顺带赚到的收益。</p>
      <p>隔离当然不是白嫖的。好处是每个人的上下文窗口都干净小巧，不会互相污染；代价则是摘要一定会丢细节。协调员派活时把任务写得越具体、把返回格式卡得越结构化，信息折损就越少。后面拆六个开源项目的时候，你会反复撞见同一个取舍，只不过各家给它换了不同的马甲。</p>

      <Heading id="patterns">五种组织方式</Heading>
      <p>大家嘴上都在说「多智能体」，其实一个词底下藏着五种完全不同的队形。把它们一眼分开的标准特别简单，就问一句：下一步归谁定？</p>
      <img
        src={`${process.env.PUBLIC_URL}/multi-agent-guide-illustrations/03-turntable-patterns.png`}
        alt="小黑转动怪转盘，指针指向不同的工位牌"
        width="2048"
        height="1152"
        decoding="async"
      />
      <ul>
        <li><strong>协调员-工人（Orchestrator-Worker）。</strong>协调员临场拆活派单，工人并行去干，最后全交回协调员汇总。这是生产环境里最常见的队形，Anthropic 在《Building effective agents》里专门点过名。它的妙处在于子任务不事先写死，全看输入现拆——同一套系统，查个简单事实就派 1 个工人，做竞品对比派 2 到 4 个，碰上大范围调研直接撒出去 10 个以上。</li>
        <li><strong>流水线（Pipeline）。</strong>先后顺序写死在代码里，上一棒吐出来的就是下一棒吃进去的。查、算、写三步固定，适合那些「流程本身就是答案一部分」的任务。好处是可预测、好审计；短板也很直白，中间哪一环歪了，后面一路跟着歪，而且没回头路，除非外面再套一层评审循环。</li>
        <li><strong>并行扇出（Parallel Fan-out）。</strong>子任务事先定好，齐步开跑，最后汇总。它跟协调员-工人的差别只在一个问题：谁来拆任务？这里是程序员写代码时就切好了，不用模型临场发挥。便宜、好推理，分段清楚的任务用它最稳。</li>
        <li><strong>群体移交（Swarm / Handoff）。</strong>干脆取消协调员，谁接到球，谁决定传给下一位。客服把咨询转给账单专员、账单再转退款，天生就是这个形状。省掉中间人确实少花一次模型调用，但路由责任也跟着散进了每个 Agent 的提示词里，真出了岔子，你得把每个 Agent 的记录翻个底朝天才能定位。</li>
        <li><strong>辩论与评审（Debate / Critic）。</strong>各自关门出方案，再互相挑刺，最后由评审或投票拍板。精髓全在「独立」两个字——挑错的人必须有自己干净的上下文窗口，否则它大概率只是在换个措辞复述第一个方案。成本最高，只适合答案真有对错、值得多花一倍预算验货的场景。</li>
      </ul>
      <p>市面上的文章再怎么发明新词，剥开来看十有八九还是这五种里的某一种。以后读任何框架文档，别急着背概念，先找它的路由写在哪儿：写死在代码里的是流水线和扇出，交给协调员模型的是协调员-工人，分散给每个 Agent 自己定的是群体移交，各自独立跑完再裁决的是辩论。</p>

      <Heading id="cost">什么时候不该用多智能体</Heading>
      <p>聊框架之前，得先把账单摆在桌面上。很多人一听多智能体就两眼放光，觉得三个臭皮匠一定顶个诸葛亮。先看一组特别诚实的数字：Anthropic 在 2025 年 6 月公开过自家多智能体研究系统的实测，在内部研究评测上，Opus 4 当领队、Sonnet 4 当工人的组合，比单 Agent 的 Opus 4 高出了 90.2%。但同一篇文章紧接着就摊开了价格——多智能体系统大概要吃掉单轮对话 15 倍的 token，单 Agent 大概是 4 倍。</p>
      <p>这两个数一定要绑在一起读。90.2% 是人家内部研究评测的成绩，不是对所有业务的打包票；15 倍 token 则是为并行探索和多份上下文实打实掏出去的钱。要是你的任务压根没有并行空间，这笔钱就纯属打水漂。那些环环相扣的顺序推理，硬拆成多智能体反而更慢、更贵，还凭空多了一层汇总丢信息的风险。</p>
      <img
        src={`${process.env.PUBLIC_URL}/multi-agent-guide-illustrations/02-cost-scale.png`}
        alt="天平左盘一枚奖牌、右盘堆满硬币压得翘起，小黑踮脚再添一枚"
        width="2048"
        height="1152"
        decoding="async"
      />
      <ul>
        <li><strong>值得拆。</strong>调研、对比、代码或文档审查。子任务彼此基本独立，各自配得上一个独立上下文窗口，最后要的是一份综合结论。</li>
        <li><strong>不值得拆。</strong>一步错步步错的长推理链、围着同一份文件反复微调的活、答案本身就两三句话的问答。老老实实单 Agent 配个好工具，往往又快又省。</li>
        <li><strong>拆了准出事。</strong>好几个工人同时去写同一份文件、改同一张表。协调员派活时必须先把写作用域划死，一人一块不重叠的地盘，不然汇总的时候你光顾着解决冲突救火了。</li>
      </ul>
      <p>顺手补三条硬护栏，我手撕版里直接写死了，上框架也千万别省：第一，扇出上限，一个简单问题别让模型抽风派出去 10 个工人；第二，递归深度上限，只允许派生一层，防着工人自己又转包给二级工人；第三，汇总格式，工人只交结构化短摘要，别把几千字思考过程全倒回父上下文。</p>
      <p>说句实在话，多智能体线上最常见的死法，往往不是答错了，而是跑起来根本停不下来。</p>
      <img
        src={`${process.env.PUBLIC_URL}/multi-agent-guide-illustrations/06-infographic-three-brakes.png`}
        alt="三道刹车：扇出上限、递归深度上限、汇总格式三个圆角信息框并排"
        width="2048"
        height="1152"
        decoding="async"
      />

      <Heading id="langgraph">LangGraph 把路由画成一张图</Heading>
      <p>铺垫完，开始逐个拆开源项目。第一个看 LangGraph，它的核心思路特别工科：直接把路由画成一张图。状态在节点之间流转，边说了算下一步去哪儿。仓库在 <code>langchain-ai/langgraph</code>。</p>
      <p>底层的原语就俩，<code>StateGraph</code> 和共享状态。每个 Agent 是一个节点，读状态、写状态；边可以写死，也可以挂条件边，让普通 Python 函数的返回值决定拐向哪条路。官方给了两种多智能体编排：Supervisor 就是协调员-工人，每跑完一棒控制权都交回协调员，由它决定继续派谁还是收工；Swarm 则是群体移交，Agent 之间直接用 <code>Command</code> 把接力棒递给下一位，绕开协调员省一次调用，代价就是路由散落各处。</p>
      <p>用官方现成的 <code>create_supervisor</code>，十几行就能拉起一套协调员-工人：</p>
      <pre><code>{`from langgraph.prebuilt import create_react_agent
from langgraph.supervisor import create_supervisor

researcher = create_react_agent(
    model, tools=[search], prompt="只查数据，返回要点。")
analyst = create_react_agent(
    model, tools=[calc], prompt="只算数，返回结果。")
supervisor = create_supervisor(
    [researcher, analyst], model=model,
    prompt="拆任务、派给专员、汇总结果。")
app = supervisor.compile()
app.invoke({"messages": [("user", "做一份销量简报")]})`}</code></pre>
      <p>真要扒它源码，我建议先盯三处：<code>StateGraph</code> 的节点和边怎么拼、<code>create_handoff_tool</code> 里的 <code>Command(goto=...)</code> 指向哪儿、检查点（checkpointer）是怎么配的。把流程画成图，最大的安全感是线上出事能按图查——卡在哪条边上一目了然。反面就是图得提前画好，临场动态变形的能力不如纯提示词驱动的协调员。</p>
      <p>所以怎么取舍很清楚：流程里有分支回退、要断点续跑、每一步都得能审计的生产系统，LangGraph 很稳；如果只是拆个任务、并行跑完汇总的一次性小活，自己手撕反而轻快。</p>

      <Heading id="crewai">CrewAI 把团队写成角色和任务</Heading>
      <p>换个画风，看 CrewAI。它压根不跟你扯图论，直接用三个大白话搭起一个团队：Agent、Task、Crew。仓库在 <code>crewAIInc/crewAI</code>，MIT 协议开源，而且不绑 LangChain。</p>
      <p>它的抽象最贴近日常说话。Agent 有 <code>role</code>、<code>goal</code>、<code>backstory</code> 和工具；Task 有 <code>description</code>、<code>expected_output</code>、<code>agent</code> 和依赖的 <code>context</code>；Crew 把人和活装进一个组，<code>process</code> 选 <code>sequential</code>（顺着跑）或者 <code>hierarchical</code>（带经理管）。</p>
      <pre><code>{`from crewai import Agent, Task, Crew, Process

researcher = Agent(role="调研员",
    goal="查准三家门店的销量",
    backstory="你只认查到的数据，不编数字。")
research = Task(description="查三家门店的销量",
    expected_output="每家销量与备注的列表",
    agent=researcher)
crew = Crew(agents=[researcher, writer],
    tasks=[research, brief],
    process=Process.sequential)
crew.kickoff(inputs={"topic": "销量简报"})`}</code></pre>
      <p>翻它源码重点看三个开关：Agent 的 <code>allow_delegation</code>（允不允许它再转包）、Task 的 <code>context</code>（上游依赖怎么挂）、Crew 的 <code>process</code> 和记忆配置。CrewAI 最讨喜的是可读性——哪怕一个没写过 Agent 的产品经理扫一眼这段代码，也能立刻看懂这个小团队在干嘛。可它的软肋也长在同一个地方：业务一旦复杂起来，满屏的角色背景和任务声明越写越像一份庞大的配置文件，真出 bug 时你得在声明和实际运行轨迹之间反复对表。</p>
      <p>分工一眼望穿的中小项目、做演示或者团队内部教学，用 CrewAI 特别省心；要是路由得跟着输入拐八道弯、状态流转本身就很复杂，那还是老老实实回 LangGraph 的图里画。</p>

      <Heading id="autogen">AutoGen 把协作写成群聊</Heading>
      <p>AutoGen 的脑洞跟前两个完全不同：它把多智能体干脆写成了一场群聊。几个 Agent 围成一圈轮流发言，互相辩论、挑错、慢慢收敛，直到撞上终止条件。微软研究院在 2023 年 10 月发出来的老牌项目，仓库是 <code>microsoft/autogen</code>。</p>
      <p>核心原语是 <code>ConversableAgent</code>——一个能开口聊天的 Agent，自带系统提示、模型配置和对话策略。两个 Agent 对话是一对一，三个以上直接拉进 <code>GroupChat</code>，由 <code>GroupChatManager</code> 点名下一位谁发言。还有个关键角色叫 <code>UserProxyAgent</code>，替人或者程序跑代码、把运行结果贴回群里。AutoGen 最经典的闭环，就是写代码的助手和跑代码的代理你来我往：代码一报错，traceback 甩回群里，助手顺着报错改完再试。</p>
      <pre><code>{`# 0.2 风格的 API，AG2 沿用；0.4 是重写版，见正文提醒
from autogen import AssistantAgent, UserProxyAgent
from autogen import GroupChat, GroupChatManager

coder = AssistantAgent(name="coder",
    system_message="只写代码，不解释。",
    llm_config=llm_config)
critic = AssistantAgent(name="critic",
    system_message="只挑错，不写代码。",
    llm_config=llm_config)
chat = GroupChat(agents=[user_proxy, coder, critic],
    messages=[], max_round=12,
    speaker_selection_method="auto")
manager = GroupChatManager(groupchat=chat,
    llm_config=llm_config)
user_proxy.initiate_chat(manager,
    message="写一个 CSV 解析器，并通过评审。")`}</code></pre>
      <p>这里必须插一句版本提醒，不然你把代码拷回去大概率直接报错。AutoGen 走到 2026 年已经分了叉：微软的 0.4 是一次异步事件驱动的彻底重写，社区另起炉灶 fork 出来的 <code>AG2</code> 延续了 0.2 的设计，后来微软又把 AutoGen 和 Semantic Kernel 合进了 Agent Framework。上面那段是 0.2 风格，也是网上大多数教程的写法；好在核心概念几代都通——群聊、选发言者、<code>max_round</code>——具体 API 签名前面装了哪个版本就对照哪个版本的官方文档。</p>
      <p>看它源码抓三处就够：<code>speaker_selection_method</code> 怎么选下一位发言人（模型挑、轮询还是自定义函数）、终止条件是认 TERMINATE 关键词还是卡死 <code>max_round</code>、以及代码执行放在哪儿——千万留意，默认在本地直接跑模型吐出来的代码，真上生产必须关进沙箱或容器里。群聊的好处是做辩论、做评审顺理成章；烦人的是这种涌现式对话最难 debug，因为流程压根不在代码里，全散在聊天记录里。</p>
      <p>需要几个角色互相挑刺、反复打磨的研究或工程探索，AutoGen 很对味；要是业务要求流程固定、每一步都可审计，就别拉群聊了。</p>

      <Heading id="metagpt">MetaGPT 把协作写成一家软件公司的 SOP</Heading>
      <p>MetaGPT 走的是另一个极端——不闲聊，直接把一群 Agent 排成一家规规矩矩的软件公司。产品经理、架构师、项目经理、工程师、QA 各坐各的工位，按标准 SOP 交接结构化文档。论文在 arXiv 2308.00352（ICLR 2024），仓库现在叫 <code>FoundationAgents/MetaGPT</code>，早年叫 <code>geekan/MetaGPT</code>。</p>
      <p>它的骨架是 <code>Role</code> 和 <code>Action</code>。每个 Role 带着自己的名字、画像、目标、约束和一组 Action，并用 <code>_watch</code> 声明自己盯着哪类上游消息。所有产出统一进一个共享消息池，按类型分发——不是自由灌水群聊，谁订阅了什么，就只领自己那份工单。产品经理交 PRD，架构师出设计，项目经理拆任务，工程师写代码，QA 写测试，工位之间靠结构化文档本身做接口。</p>
      <pre><code>{`class SimpleWriteCode(Action):
    async def run(self, instruction: str):
        return await self._aask(instruction)

class SimpleCoder(Role):
    def __init__(self, **kwargs):
        super().__init__(**kwargs)
        self._watch([UserRequirement])
        self._actions = [SimpleWriteCode]`}</code></pre>
      <p>上面就是官方入门教程的最小结构：一个 Action 干一件具体事，一个 Role 订阅一类消息、挂一组 Action。把写代码、写测试、写评审三个 Role 排成一串，一条微型 SOP 就转起来了。顺手标明出处再提一组论文数据：MetaGPT 在 HumanEval 上报了 85.9%、MBPP 上报了 87.7% 的 Pass@1——记住，这是论文在基准集上的结果，不是对所有业务需求的承诺。</p>
      <p>看源码重点盯三块：Role 的 <code>_watch</code> 订阅链（谁吃谁的输出）、Action 的结构化输出 schema（文档格式就是上下游契约）、以及工程师的执行反馈环——写测试、跑测试、失败重试，论文里把重试上限卡在了 3 次。MetaGPT 产出的东西最像正经团队交出来的工程交付物；短板也很现实，整套角色和 SOP 是事先刻死在代码里的，跨到另一个行业，基本等于要重新开一家公司。</p>
      <p>一环扣一环、交付物是标准结构化文档的任务（比如一句话需求生代码加测试），它很趁手；路由要临场现拆、角色要动态变化的场景，就不适合硬套。</p>

      <Heading id="agents-sdk">OpenAI Agents SDK 把移交写成一个工具</Heading>
      <p>看累了重型框架，OpenAI Agents SDK 进来像一阵清风——它只把「把活交给另一个 Agent」做成了头等原语 handoff，其余全砍到最薄。仓库是 <code>openai/openai-agents-python</code>，一行 <code>pip install openai-agents</code> 就能装。</p>
      <p>整个 SDK 拢共就三个核心概念：Agent（模型、指令、工具、移交列表）、handoff（交出控制权）、Runner（驱动整条循环，调模型、跑工具、跟移交、过护栏，直到吐出最终答案）。站在模型视角，handoff 长得跟普通工具一模一样，比如叫 <code>transfer_to_billing_agent</code>。差别在调用之后：普通工具是拿回一段 JSON 接着自己想，handoff 则是当前 Agent 直接下班，另一个 Agent 拎着完整对话历史原地接棒。</p>
      <pre><code>{`from agents import Agent, Runner

billing = Agent(name="Billing Agent",
    instructions="处理账单问题。",
    handoff_description="处理发票、扣费与退款。",
    tools=[lookup_invoice, issue_refund])
triage = Agent(name="Triage Agent",
    instructions="只做路由，不直接回答。",
    handoffs=[billing, tech_agent])
result = Runner.run_sync(triage,
    "这个月我被重复扣费了。")
print(result.final_output)`}</code></pre>
      <p>用它有两个细节最容易踩坑，顺手点出来。第一，<code>handoff_description</code> 不是写给人看的注释，它是路由模型用来分诊的「岗位说明」，写得越具体，分流越准。第二，移交时默认把整段对话历史一并带走，好处是专员不用让用户复述一遍；要是嫌历史太长或者有敏感内容不想带，SDK 也留了输入过滤器和 <code>on_handoff</code> 回调，方便你在交接那一刻打日志或预取数据。</p>
      <p>读它源码很快，盯三处就行：<code>handoffs</code> 列表怎么自动包装成 <code>transfer_to_*</code> 工具、guardrails 卡在什么位置（输入护栏拦在主模型之前，输出护栏拦在答案发出去之前）、以及内置 tracing 默认记了哪些字段。优点是真短——一个分诊加两个专员，二十来行就能跑起来；缺点是编排层极薄，真要写复杂路由或并行扇出，还得你自己拿 <code>asyncio.gather</code> 去拼。</p>
      <p>客服分流这种「一个总入口、按意图分给专员」的场景，它是目前最短的路；真要画图、搭流水线或者搞辩论，别难为它。</p>

      <Heading id="adk">Google ADK 把流程写成一棵树</Heading>
      <p>最后一个看 Google ADK，它的选择同样很有性格：把整个应用写成一棵 Agent 树。根 Agent 接用户输入，子 Agent 一层层往下派，叶子节点去调工具。流程骨架由确定性代码钉死，不让模型临场即兴发挥。它是 2025 年 4 月随 Google Cloud Next 发布的，仓库在 <code>google/adk-python</code>，Apache 2.0 开源。</p>
      <p>ADK 把原语干脆分成两拨。会思考的推理型就一种，<code>LlmAgent</code>，带着系统提示、工具和模型干判断。管流程的流程型有三种，全是纯路由逻辑、自己压根不调模型：<code>SequentialAgent</code> 按顺序接力，<code>ParallelAgent</code> 同时扇出，<code>LoopAgent</code> 循环跑直到满足条件或者撞到 <code>max_iterations</code>。上下游传数据靠共享的 <code>session.state</code>——上游把结果塞进 <code>output_key</code>，下游在提示词里用 {'{key}'} 模板直接取。</p>
      <pre><code>{`from google.adk.agents import LlmAgent
from google.adk.agents import SequentialAgent

research = LlmAgent(name="research",
    model="gemini-2.5-flash",
    instruction="查数据，写进 output_key。",
    output_key="findings")
writer = LlmAgent(name="writer",
    model="gemini-2.5-flash",
    instruction="按 {findings} 写简报。")
pipeline = SequentialAgent(name="pipeline",
    sub_agents=[research, writer])`}</code></pre>
      <p>ADK 这棵树有一条硬规矩：不允许在 Agent 层级画环。真要循环，乖乖用 <code>LoopAgent</code>，别让两个 Agent 互相指着踢皮球。这也是它和 LangGraph 最根本的分叉点——LangGraph 的图允许有环，灵活；ADK 的树砍掉了环，换回来的是流程永远可预测。另外生态上三张牌也挺实在：原生接 MCP 调外部工具、原生支持跨框架 Agent 通信协议 A2A，还有一键部署到 Vertex AI Agent Engine 的现成通道。</p>
      <img
        src={`${process.env.PUBLIC_URL}/multi-agent-guide-illustrations/07-comparison-tree-vs-graph.png`}
        alt="左右对照：左边 ADK 的树没有环，右边 LangGraph 的图可以绕回来"
        width="2048"
        height="1152"
        decoding="async"
      />
      <p>翻它源码我先看三处：<code>sub_agents</code> 的树形约束（每个 Agent 只能认一个父节点）、<code>output_key</code> 跟 <code>session.state</code> 的传值链路、以及 <code>LoopAgent</code> 靠 <code>max_iterations</code> 或子 Agent 主动升级退出的机制。强项是确定性拉满、云上部署链路完整；弱项是动态路由最不拿手，让协调员临场自由发挥不是它的主场。</p>
      <p>流程稳、要求强可预测、本来就要往 Google Cloud 上落的生产系统，ADK 非常顺；反过来，子任务要按输入动态拆解的探索型任务，换别家更合适。</p>

      <Heading id="choose">怎么选，看三张表</Heading>
      <p>六个项目一路拆下来，其实选型没那么纠结，理清三张对照就够了。第一张，还是按那句老问题分——下一步归谁定？</p>
      <ul>
        <li><strong>写死在代码里。</strong>LangGraph 的图、Google ADK 的树与三种流程 Agent、MetaGPT 的 SOP。换来的是可预测、可审计、能断点续跑。</li>
        <li><strong>交给协调员模型现拆。</strong>LangGraph 的 Supervisor、手撕版的 coordinator、OpenAI Agents SDK 的 triage。够灵活，代价是每次路由都得掏一次模型调用的钱。</li>
        <li><strong>交给每个 Agent 自己。</strong>LangGraph 的 Swarm、OpenAI Agents SDK 的点对点 handoff、AutoGen 的群聊。省掉中间人，但一出问题最难追责。</li>
        <li><strong>各自独立再裁决。</strong>AutoGen 的群聊评审、辩论模式。最烧钱，只配用在值得验货的关键答案上。</li>
      </ul>
      <p>第二张，直接按你眼下最想要什么来对号入座：想走最短路径，选 OpenAI Agents SDK；想要流程最确定，选 Google ADK；想要图编排加检查点，选 LangGraph；想要团队分工一眼看懂，选 CrewAI；想要辩论与互相挑错，选 AutoGen；想要结构化文档流水线，选 MetaGPT。没有哪一个能通吃所有维度，因为它们从第一天起就在赌不同的权衡。</p>
      <p>第三张，顺手补两个特别值得读的参照物，因为它们回答了上面六个没展开的问题。一个是 <code>camel-ai/camel</code>（CAMEL），最早把角色扮演做成多智能体研究框架的项目——两个 Agent 一个扮用户、一个扮助手，用 inception 提示词互相出题、互相干活，重点在研究「Agent 之间怎么协作」本身，压根没奔着交付业务产品去。另一个是我自己在本地核查过的 <code>Eynzof/Hermes-CN-Core</code>：内核原生带着 <code>delegate_task</code>（单批并行派子 Agent）和 <code>agent_swarm</code>（按模板批量派生，上限 128 个），默认只放一层派生、最多 10 个并发，子 Agent 继承父 Agent 的 MCP 工具集，同时直接禁掉 <code>delegate_task</code> 等六个工具。你看，跟我手撕版里那三条安全线是同一套工程直觉，只是人家直接焊进了内核。</p>
      <img
        src={`${process.env.PUBLIC_URL}/multi-agent-guide-illustrations/04-three-bricks.png`}
        alt="小黑把派活、隔离、汇总三块砖砌成一面小墙"
        width="2048"
        height="1152"
        decoding="async"
      />
      <p>把外壳全剥掉，多智能体其实就三块砖：派活、隔离、汇总。如果你只需要拆任务、并行干、再汇总，第 2 层手撕就够扛了；真要上分支回退、断点续跑、全链路审计，才轮到第 3、4 层进场。绝大多数框架真正值钱的，恰恰都在第 4 层——检查点、追踪、权限、审批、超时和重试上限。</p>

      <Heading id="closing">收尾，先手撕，再选框架</Heading>
      <p>兜了这么一大圈回到开头：多开几个 Agent 真不难，难的是让它们看不见不该看的东西、只交回该交的东西、最后拼出一份人能直接用的答案。手撕那 150 行里，这三件事对应的其实就是三行代码——<code>delegate_task</code>、全新对话的 <code>messages</code> 初始化，还有只返回摘要的约定。</p>
      <p>以后再翻任何多智能体框架的文档，直接拿这三把尺子去量就行：派生写在哪儿？上下文隔离是真隔离，还是偷偷共用一份历史？汇总走结构化摘要，还是把全文垃圾全倒给协调员？三问全对得上，这框架的底你就摸清了；对不上，八成是它在解另一个问题。</p>
      <p>要是你打算亲手试一下，最顺手的下一步练习，是把手撕版里的 <code>lookup</code> 换成一个真工具——读本地文件、调业务接口、查数据库都行。换完跑一遍你会发现，协调员的代码一行不用改，变的只有专员手里的工具箱。</p>
      <p>这大概也是多智能体给人最诚实的一课：组织方式对了，加能力只是给专员换工具；组织方式错了，加再多 Agent，也只是把混乱成倍放大。</p>
    </PostLayout>
  );
}

export default PostMultiAgent;
