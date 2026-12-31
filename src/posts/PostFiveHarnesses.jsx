import React from 'react';
import { Link } from 'react-router-dom';
import { PostLayout, Heading } from '../PostLayout';

const TOC_ITEMS = [
  { id: 'why-mechanisms', label: '比机制，不比跑分' },
  { id: 'plugin-degree', label: '插件化程度' },
  { id: 'context-assembly', label: '上下文怎么组装' },
  { id: 'tools-permissions', label: '工具与权限' },
  { id: 'subagents-state', label: '子智能体、状态与恢复' },
  { id: 'how-to-choose', label: '怎么选，怎么学' },
];

const REFERENCES = [
  {
    href: 'https://www.learnagentai.top/',
    label: '图解五大 Agent Harness · learnagentai',
    note: '五门课的入口，本文对比的素材来自这里',
  },
  {
    href: 'https://shengzhaowei.me/posts/learnagentai-dsh-harness',
    label: '把一百万行源码做成一包卡片',
    note: '本站文章，DSH 与 Cordis 的图解做法',
  },
  {
    href: 'https://shengzhaowei.me/posts/claude-code-subagents-code-reviewer',
    label: 'Subagent 不是多开一个聊天框',
    note: '本站文章，子智能体的隔离与返回契约',
  },
];

const APPENDIX = [
  {
    id: 'course-scale',
    title: '五门课的规模',
    body: (
      <React.Fragment>
        <p>learnagentai.top 上五门课的体量，数字来自课程站本身的编排，可以当作每个 Harness 机制复杂度的一个粗略侧写。</p>
        <ul>
          <li><strong>DSH。</strong>5 章 15 课 90 步，五门里最大，因为它要讲清约一百万行代码和 Cordis 插件母板。</li>
          <li><strong>Pi。</strong>4 章 8 课 48 步。</li>
          <li><strong>Codex。</strong>6 章 10 课 60 步，章数最多，机制切分最细。</li>
          <li><strong>Claude Code。</strong>4 章 8 课 48 步。</li>
          <li><strong>LangChain。</strong>4 章 8 课 48 步。</li>
          <li><strong>合计。</strong>23 章 49 课 294 步。</li>
        </ul>
      </React.Fragment>
    ),
  },
];

export function PostFiveHarnesses() {
  return (
    <PostLayout
      title="五个 Harness 的机制对比：DSH、Pi、Codex、Claude Code、LangChain"
      dek="不比跑分，比机制。插件化、上下文组装、工具权限、子智能体、状态恢复，五套运行框架各自的取舍摆在一起看。"
      dateTime="2026-12-30"
      date="2026 年 12 月 30 日"
      readingTime="约 6 分钟"
      metaDescription="DSH、Pi、Codex、Claude Code、LangChain 五个 Agent Harness 的机制对比，讲取舍不讲跑分，素材来自 learnagentai 五门课。"
      link={{ href: 'https://www.learnagentai.top/', label: 'learnagentai 课程站' }}
      toc={TOC_ITEMS}
      references={REFERENCES}
      appendixSections={APPENDIX}
    >
      <p>先给结论。选 Agent 运行框架，也就是 Harness（智能体运行框架，管模型怎么调工具、怎么组上下文、怎么存状态的那一层），最不该比的是跑分，最该比的是机制。跑分测的是某个模型在某个题库上的表现，换个模型就翻盘；机制决定的是你的系统能不能扩展、能不能管住权限、出了事能不能恢复，这些才是跟你三年五年的东西。</p>
      <p>我在 <a href="https://www.learnagentai.top/" target="_blank" rel="noopener noreferrer">learnagentai.top</a> 把五个 Harness 做成了五门图解课：DSH 5 章 15 课 90 步、Pi 4 章 8 课 48 步、Codex 6 章 10 课 60 步、Claude Code 4 章 8 课 48 步、LangChain 4 章 8 课 48 步，合计 23 章 49 课 294 步。这篇把五套机制摆在一起对比，维度是我拆源码时反复用的那几个：插件化程度、上下文组装、工具与权限、子智能体、状态与恢复。拿不准的内部细节我会写成观察角度，不编数字。</p>

      <Heading id="why-mechanisms">比机制，不比跑分</Heading>
      <p>跑分的问题在于，它把模型、提示词、工具、题库全搅在一起，最后给你一个数字，你却不知道这个数字里哪部分是框架的功劳。更麻烦的是，跑分高不代表上线稳：一个框架在题库上表现亮眼，可能恰恰因为它把权限放得很开、把确认省掉了，而这些在企业环境里全是扣分项。</p>
      <p>机制对比看的是另一组问题。想加一个新能力，要改框架源码还是写个插件？上下文是谁组装的，能不能插手？工具调用有没有权限层，写操作能不能拦下来确认？任务跑一半崩了，能不能从断点恢复？这些问题没有标准答案，只有取舍，而取舍背后是每个框架对「Agent 应该怎么被使用」的理解。理解取舍，你才能判断哪个框架和你的场景合拍。</p>
      <p>还有个现实原因：模型在快速迭代，今天的最优搭配半年后就过时了，但框架的机制一旦选定，迁移成本极高。把选型押在机制上，是押在相对稳定的东西上；押在跑分上，是押在最容易变的东西上。</p>

      <Heading id="plugin-degree">插件化程度</Heading>
      <p>插件化是我拆这五个框架时感受最深的差异。DSH 走到了极端：约一百万行代码里，519 个文件 import 了 Cordis，Cordis 是它的插件母板，真实 Cordis 只有 2693 行，我用约 680 行做了一个迷你复刻。它的哲学是「一切皆插件」，连 Agent 循环本身都是插件拼出来的。好处是扩展性拉满，坏处是理解成本高，你要先懂母板，才看得懂上面插的每块板子。我在<Link to="/posts/learnagentai-dsh-harness">图解 DSH 那篇</Link>里细讲了这个结构。</p>
      <p>光谱的另一端是更偏应用形态的框架，能力以成品功能的形式给出，你配置、你开关，但很难把核心机制拆开重组。中间地带是库形态的框架，比如 LangChain，它的抽象层很多，组件可以拼装，学习曲线主要来自概念的数量而不是单个概念的深度。Pi 和 Codex、Claude Code 各自的位置，我在课程里逐个拆，这里只给观察方法：看一个新能力是官方内置、插件实现还是要改源码，看插件的生命周期管得多细，看插件之间能不能互相通信。这三个问题问完，插件化程度基本就摸清了。</p>
      <p>插件化不是越高越好。极端插件化适合要长期演进、能力边界不断扩张的系统，代价是团队要为理解母板付出成本；成品形态适合快速落地、需求相对确定的场景，代价是撞到边界时只能等官方或绕路。先想清楚你的系统三年后要长成什么样，再决定要多大的扩展性。</p>

      <Heading id="context-assembly">上下文怎么组装</Heading>
      <p>上下文组装是 Harness 的心脏。每一轮对话，模型看到的不是原始聊天记录，而是框架拼出来的一包东西：系统提示、工具描述、历史消息、检索结果、文件内容，拼的顺序、截断的策略、压缩的时机，全由框架决定。拼得好，模型聪明又省钱；拼得差，模型被无关信息淹没，账单还居高不下。</p>
      <p>对比时我看三件事。第一，组装过程透不透明，你能不能看到每一轮到底喂了什么，出了问题能不能定位是哪一段污染了上下文。第二，能不能插手，自己的业务信息、权限过滤后的数据、领域知识，能不能以可控的方式注入，而不是只能往系统提示里塞。第三，超长时怎么处理，是简单截断、摘要压缩，还是分层记忆，压缩会不会把关键信息压没。</p>
      <p>这几个问题在五个框架里的答案各不相同，也最能暴露设计取向：有的把上下文当黑盒优化，追求开箱即用的效果；有的把组装权交给你，追求可控。企业场景里我偏向可控，因为上下文里装着企业数据，装什么、不装什么，必须能审计。效果可以慢慢调，不可控是硬伤。</p>

      <Heading id="tools-permissions">工具与权限</Heading>
      <p>工具与权限这一维，我的立场在权限文里写得很明确：权限不能只靠提示词，要有硬的拦截层。所以对比框架时，我先看工具调用链上有没有可以挂校验和确认的钩子，写操作能不能被拦下来等人点头，工具的权限能不能按用户、按场景收窄。</p>
      <p>有的框架把权限做成一等公民，工具分级、确认流程、审计日志都是内置机制；有的框架默认信任模型，把安全留给使用方自己补。两种取向没有对错，但你要知道自己选的是哪种：如果框架不提供拦截层，你就要在外面自己包一层，这层包裹的成本和可靠性，都要算进选型账里。</p>
      <p>还要看工具的注册方式。是静态写死在代码里，还是运行时动态注册；工具描述是人写的还是自动生成的；第三方工具接进来时有没有审查环节。工具是权力，这句话在哪个框架上都成立，区别只是框架帮你管了多少、留了多少给你自己管。</p>

      <Heading id="subagents-state">子智能体、状态与恢复</Heading>
      <p>子智能体，也就是 Subagent，是主 Agent 派出去干活的分身。对比时看的是隔离程度和返回契约：子智能体的上下文和主对话隔不隔离，它的工具集能不能单独收窄，它返回的是结构化报告还是一段散文。我在<Link to="/posts/claude-code-subagents-code-reviewer">Subagent 那篇</Link>里讲过，只读审查者为什么是第一个该做的子智能体，核心就是隔离加契约，这套标准拿来量任何框架都适用。</p>
      <p>状态与恢复是生产环境最现实的一维。任务跑到一半，进程崩了、机器重启了、用户把页面关了，回来之后能不能接着跑？状态存在哪里，是内存、文件还是数据库？恢复时工具调用会不会重复执行，写操作会不会执行两遍？演示环境里没人问这些，上线第一周全是这些。</p>
      <ul>
        <li><strong>状态存哪。</strong>内存里的是玩具，落了盘、进了库的才谈得上恢复。</li>
        <li><strong>恢复粒度。</strong>从头重跑和从断点续跑，成本和体验天差地别。</li>
        <li><strong>写操作幂等。</strong>恢复重放时，同一笔写操作不能生效两次。</li>
        <li><strong>子智能体隔离。</strong>上下文、工具、权限能不能单独收窄。</li>
      </ul>
      <p>这一维也是我拆源码时最花时间的地方，因为它藏在细节里，文档往往一笔带过。我的经验是，直接看状态的存储结构和恢复路径的代码，半小时就能判断这个框架是为演示设计的，还是为生产设计的。</p>

      <Heading id="how-to-choose">怎么选，怎么学</Heading>
      <p>选型的顺序，我建议反过来：先列你的硬约束，再看框架。数据能不能出内网，权限要管到什么粒度，任务要不要断点恢复，团队愿意为扩展性付多少学习成本。硬约束列完，候选名单自己就短了。剩下的再比生态、文档、社区活跃度，这些是锦上添花，不能替代机制判断。</p>
      <p>学习的方法，我的体会是拆一个不如对比五个。只看一个框架，你会把它的取舍当成天经地义；五个摆在一起，你立刻能看出哪些是共识、哪些是各家的选择。共识部分是 Agent 工程的基本功，选择部分才是你的选型空间。learnagentai 的五门课就是按这个思路编的，每门先讲机制，再留对比的钩子，294 步走完，五套取舍基本就摸清了。</p>
      <p>最后说一句实在的：框架会过时，机制理解不会。你今天拆 DSH 的插件母板、看 Codex 的机制切分、量 Claude Code 的子智能体隔离，攒下的判断力，换到下一个框架上照样能用。跑分榜每月都在变，能陪你走远的是看机制的眼光。</p>
    </PostLayout>
  );
}

export default PostFiveHarnesses;
