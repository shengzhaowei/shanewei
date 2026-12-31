import React from 'react';
import { PostLayout, Heading } from '../../PostLayout';
import { Compare } from '../../figures';

const TOC_ITEMS = [
  { id: 'reviewer-first', label: '先看 code-reviewer，从只读开始' },
  { id: 'context-isolation', label: '子代理卖的是上下文隔离' },
  { id: 'contract', label: '一张 frontmatter，就是一份组织契约' },
  { id: 'cost-routing', label: '模型、effort 与成本路由' },
  { id: 'trust-boundary', label: '权限、Hook 与输出扫描，防失控' },
  { id: 'fork-choice', label: '分叉与子代理，什么时候别隔离' },
  { id: 'when-not', label: '什么时候别用子代理' },
];

const REFERENCES = [
  {
    href: 'https://code.claude.com/docs/zh-CN/sub-agents',
    label: 'Claude Code 官方文档 · 创建自定义 subagents（中文）',
    note: '本文的主要来源：内置子代理、作用域、frontmatter、模型与权限规则均出自这里',
  },
  {
    href: 'https://code.claude.com/docs/en/sub-agents',
    label: 'Claude Code Docs · Create custom subagents',
    note: '同一页的英文原版，核对字段名与版本说明时以它为准',
  },
  {
    href: 'https://code.claude.com/docs/zh-CN/sub-agents#code-reviewer',
    label: 'Claude Code 官方文档 · 示例 subagents：代码审查者',
    note: '本文的起点：只读审查者的设计，也是附录里那份改写版的对照',
  },
];

const APPENDIX = [
  {
    id: 'reviewer-file',
    title: '一份改写过的 code-reviewer',
    body: (
      <React.Fragment>
        <p>下面是我照着官方示例动手改过的版本，没原封不动照抄。一共动了三处：把输出格式写死进系统提示词，审查结果出来就能直接进待办；加了 <code>maxTurns</code>，防止一次审查拖着不收尾；原来靠一句话嘱咐「不准改文件」，现在直接从工具层把路封死。</p>
        <pre><code>{`---
name: code-reviewer
description: Expert code review specialist. Proactively reviews code for quality, security, and maintainability. Use immediately after writing or modifying code.
tools: Read, Grep, Glob, Bash
model: sonnet
maxTurns: 20
---
You are a senior code reviewer. You review code, you never modify it.

When invoked:
1. Run git diff HEAD to see recent changes, then read the changed files.
2. Check, in this order: correctness, security, error handling, then style.
3. Report only findings with evidence. For each finding give file and line, severity, what breaks, and one concrete fix.
4. If there is no real finding, say so in one line. Do not invent style issues to fill the report.`}</code></pre>
        <p>留意一下，<code>tools</code> 里给了 <code>Bash</code>，但把 <code>Edit</code> 和 <code>Write</code> 拿掉了。审查者能跑 <code>git diff</code>，也能看测试输出，就是手里没有改文件的家伙。真想顺手把 bug 修了，另建一个 debugger 子代理——那是另一个角色，千万别跟审查者混成同一个人。</p>
      </React.Fragment>
    ),
  },
  {
    id: 'frontmatter-cheat',
    title: 'frontmatter 速查',
    body: (
      <React.Fragment>
        <p>必填项其实就 <code>name</code> 和 <code>description</code> 两个，剩下的全是用来收紧边界的旋钮。下面按我自己平时用到的频率排了个序。</p>
        <ul>
          <li><strong>description。</strong>路由表。写清「什么时候用、用什么触发词」，别写成简历似的能力清单。</li>
          <li><strong>tools / disallowedTools。</strong>爆炸半径。只读审查者就只给读的工具；先卡白名单，再考虑黑名单。</li>
          <li><strong>model。</strong>成本与能力。探索用 Haiku，审查用 Sonnet，真正疑难的活才上 Opus。</li>
          <li><strong>permissionMode。</strong>默认继承主对话；主对话锁在 plan 模式时，子代理也跟着被锁在 plan 模式。</li>
          <li><strong>maxTurns。</strong>给长任务掐个停表，到了步数就先把部分结果交回来，主对话还能恢复它继续跑。</li>
          <li><strong>effort。</strong>low / medium / high / xhigh / max；注意环境变量优先级比它高。</li>
          <li><strong>memory。</strong>user / project / local；想进版本控制、全团队共用就选 project。</li>
          <li><strong>isolation: worktree。</strong>给子代理单独分一份仓库隔离副本，怎么改都不会污染你当前检出。</li>
          <li><strong>skills。</strong>启动时把完整 skill 内容直接预加载进去，不用等它临场现找。</li>
          <li><strong>hooks。</strong>只绑在这个子代理上的生命周期 hook，比如用 PreToolUse 硬拦写操作。</li>
          <li><strong>omitClaudeMd。</strong>设为 true 时启动不加载 CLAUDE.md，适合提示词里已经把信息给全的子代理。</li>
        </ul>
        <p>顺手提醒一个特别阴的坑：Claude Code 遇到不认识的 frontmatter 字段会静默忽略，连个报错都不给。字段名拼错一个字母，子代理照样欢快地跑，你的限制压根没生效。觉得不对劲的时候，跑一下 <code>claude --debug</code>，在调试日志里搜 <code>does not recognize or apply</code>。</p>
      </React.Fragment>
    ),
  },
  {
    id: 'new-agent-checklist',
    title: '新建子代理检查清单',
    body: (
      <ul>
        <li><strong>名字唯一。</strong>同一目录树下别重名；插件子代理的名字带作用域，比如 my-plugin:code-reviewer。</li>
        <li><strong>描述能当路由用。</strong>扫一眼就知道「什么任务该派给它」，所有描述加起来超过 15,000 token 时启动会警告。</li>
        <li><strong>工具走白名单。</strong>先问「它最少需要什么」，别先问「它还能用什么」。</li>
        <li><strong>委托提示词自包含。</strong>子代理看不到你的对话历史，背景、路径、验收标准得一次性塞进那次调用里。</li>
        <li><strong>返回格式有约定。</strong>文件与行号、严重程度、证据、建议修复，少一项报告都没法直接拿来用。</li>
        <li><strong>先拿真实任务试跑。</strong>用 --agents 临时挂一个，或者在项目里建个文件跑一趟，确认顺手再提交进版本控制。</li>
        <li><strong>想清楚放哪一层。</strong>自己用放 ~/.claude/agents/，团队共用放 .claude/agents/ 并提交，组织统一管就放托管设置。</li>
      </ul>
    ),
  },
];

export function PostClaudeSubagents() {
  return (
    <PostLayout
      title="Subagent 不是多开一个聊天框"
      dek="翻完九百多行 Claude Code subagent 文档，我才意识到它卖的不是并行多开，而是上下文隔离。从只读的 code-reviewer 聊起，把 frontmatter 契约、成本路由和权限边界一次说透。"
      dateTime="2026-11-12"
      date="2026 年 11 月 12 日"
      readingTime="约 10 分钟"
      metaDescription="精读 Claude Code 官方 subagents 文档：从只读的 code-reviewer 出发，拆解上下文隔离、frontmatter 组织契约、模型与 effort 成本路由、权限与 Hook 边界，以及什么时候别用子代理。"
      link={{
        href: 'https://code.claude.com/docs/zh-CN/sub-agents#code-reviewer',
        label: '原文：Claude Code 官方文档',
      }}
      toc={TOC_ITEMS}
      references={REFERENCES}
      appendixSections={APPENDIX}
    >
      <p>第一次点开 Claude Code 的 subagent 文档，说实话差点被长度劝退——足足九百多行，字段表、权限表、作用域表一张接一张。</p>
      <p>硬着头皮扫完第一遍，我脑子里其实只留了一个刻板印象：哦，不就是给 AI 多开几个聊天框，让它们并行干活吗？</p>
      <p>直到翻到 <code>code-reviewer</code> 那个示例，这个印象才彻底翻了篇。子代理真正值钱的地方，压根不在「多开」，而在「隔离」。有些活一干起来就会吐出铺天盖地的中间输出，把它关进一个独立的上下文窗口，只把干净的摘要还给你；把某个角色的权限收紧到它真正需要的那几把工具，它想越界也越不了。</p>
      <p>下面咱们就从 <code>code-reviewer</code> 开始聊。文里的事实和数字都按官方文档来，判断是我自己的。</p>

      <Heading id="reviewer-first">先看 code-reviewer，从只读开始</Heading>
      <p>官方示例里的代码审查者，是个彻头彻尾的只读 subagent——只审代码，绝不改代码。它的工具列表干净得很：只有 <code>Read</code>、<code>Grep</code>、<code>Glob</code>、<code>Bash</code>，没有 <code>Edit</code>，也没有 <code>Write</code>。系统提示词把要查什么、按什么顺序查、报告长什么样写得明明白白。组合看着朴素，但用来摸透子代理的骨头，够了。</p>
      <p>「不能改代码」这件事，靠提示词嘱咐是不顶用的。提示词会被模型忘掉，会被长上下文带偏，甚至会被你一句客气的「要不顺手帮我修了」绕过去。工具列表不会。一个手里压根没有 <code>Edit</code> 的审查者，哪怕看着那行 bug 手再痒，也只能老老实实把修复建议写进报告里。审查和执行，就这么干脆利落地分了家——一个能动手，一个动不了手。</p>
      <p>我之所以把 <code>code-reviewer</code> 当成第一个要建的子代理，原因也在这儿。很多人第一次搭 Agent 系统，上来总想先造一个无所不能的执行者，跑起来觉得不放心，事后再补一个审查环节。我觉得这顺序完全反了。审查者应该先存在，而且必须先以只读形态存在——它会倒逼着你先想清楚：到底什么算问题，什么算证据，报告要交成什么样。要是连审查标准本身都是糊的，执行者再能干，也不过是在高速批量生产一堆没人审得动的产出。</p>
      <p>拉回我之前画的那套 Agent 平台架构图看，这一点就更清楚了。图里 <code>Router → Agent / Worker → Reviewer</code> 这条链路，本质上就是把 <code>code-reviewer</code> 放大了一级：执行者在沙箱里闷头干活，审查者在另一个独立上下文里做判断，交付前必须过它这一关。Claude Code 厉害的地方，是把整套模式压成了一个 Markdown 文件加几行 frontmatter，上手门槛砍掉了一大截，底层的架构逻辑却一点没变。审查和执行分开，边界焊死在机制上，别指望模型靠自觉。</p>
      <blockquote>
        <p>审查者值钱的地方，在它改不了。</p>
      </blockquote>

      <img
        src={`${process.env.PUBLIC_URL}/claude-code-subagents-code-reviewer-illustrations/01-hands-tied-reviewer.png`}
        alt="小黑双手被绳子绑在身后，弯腰读代码纸，锤子够不着还打了红叉"
        width="2048"
        height="1152"
        decoding="async"
      />

      <p>当然，只读也有它的代价。审查者看不到你刚才在主对话里来回拉扯的方案取舍，除非你在派活时写清楚；它也没法顺手改一行代码跑个测试验证。官方文档里专门配的 debugger 示例，就是用来接这一棒的。同一个任务，审查归只读角色，修复归能改代码的角色，两边靠报告交接。一个人，别同时攥着两把钥匙。</p>

      <Heading id="context-isolation">子代理卖的是上下文隔离</Heading>
      <p>文档开篇其实就把话挑明了：如果一个辅助任务会用搜索结果、日志或者文件内容「充斥」主对话，而你后面又不会再引用这些过程材料，那就派子代理。每个子代理跑在自己的 context window 里，带着自己的系统提示、工具白名单和独立权限，干完活，只把结果交回来。</p>
      <p>这句话里最扎眼的就是「充斥」两个字。你想想平时跑测试、翻日志、全库扫代码是什么场面——中间产物动辄几千行，可你主对话里真正想要的，往往就一句结论：「三处失败全在同一个模块，根因是超时配置。」要是把这几千行日志全留在主对话里，后面你每问一句，都得给这堆垃圾上下文重复付 token，还得提防模型被里面某行无关报错带偏。子代理干的事特别实在：把这堆脏活累活关进一个用完即弃的隔离箱里。</p>
      <p>内置的 <code>Explore</code> 和 <code>Plan</code> 把这个思路做到了极致。它们俩都是只读代理，启动时干脆连 <code>CLAUDE.md</code> 和 git 状态快照都不加载，图的就是调研跑得更快、更省钱。<code>Explore</code> 还贴心地分了三档彻底程度：quick、medium、very thorough。官方自己都在明示你——探索做到多深，是按上下文预算拍板的。先想清楚这次要挖的信息值多少钱，再决定派多重的侦察兵出去。</p>
      <p>很多人聊起子代理，张口就是「并行研究」。文档确实也写了，互相独立的调查可以同时派好几个子代理，最后由主对话汇总。但在我看来，并行只是隔离顺带赚到的红利。要不要派子代理，核心只看一件事：中间输出有多脏、有多不值得留在主对话里。如果这次任务吐出来的东西，本身就是你接下来要反复引用的核心材料，留在主对话里反而更顺，硬派子代理只会多折腾一次转述损耗。</p>
      <p>还有个新手十有八九会忽略的坑：子代理是从零开始的。它看不到你之前的对话历史，看不到你调用过的 skill，也看不到你刚读过的文件。它手里唯一的线索，就是主对话发给它的那条委托消息。所以委托提示词写得清不清，差不多直接决定了子代理好不好用。「帮我看看这段代码」和「审查这次提交里新增的鉴权逻辑，重点看越权与错误处理，输出文件与行号加严重程度」，看着都在派活，其实是两码事——前者是把判断责任甩锅给子代理，后者才把判断标准稳稳抓在自己手里。</p>

      <img
        src={`${process.env.PUBLIC_URL}/claude-code-subagents-code-reviewer-illustrations/02-context-box-sealed.png`}
        alt="小黑把皱纸塞进纸箱封好，只递出一张干净纸条"
        width="2048"
        height="1152"
        decoding="async"
      />

      <Heading id="contract">一张 frontmatter，就是一份组织契约</Heading>
      <p>子代理的定义方式，简单得甚至有点反直觉：就一个 Markdown 文件，脑袋顶上挂一段 YAML frontmatter，下面接系统提示词。frontmatter 里只有 <code>name</code> 和 <code>description</code> 必填，其余全是可选项。这份极简是刻意设计的——文件放哪儿，决定谁能用它；frontmatter 怎么填，决定它能干啥。</p>
      <p>文件位置直接对应作用域，优先级一层压一层：托管设置最高，往下是启动时通过 <code>--agents</code> 传入的会话级定义，再往下是项目里的 <code>.claude/agents/</code>、用户级的 <code>~/.claude/agents/</code>，最后是插件里的 <code>agents/</code> 目录。撞名了高优先级盖低优先级，项目里离当前工作目录越近越优先。这套规则读着像普通配置文件，真用进团队里，它其实是一份组织契约——公司层面能统一发审查底线，项目组能按自家代码库微调，个人习惯也能安安静静待在自己目录里，三层各走各的，互不打架。</p>
      <p>整篇文档里，最戳中我的一条建议，是「把项目级子代理提交进版本控制」。你把 <code>.claude/agents/code-reviewer.md</code> 往仓库里一推，整个团队跑的就是同一套审查标准、同一种报告格式。代码审查不再靠队里某位大神私藏的提示词手艺。它变成了一份实打实的代码资产，能提 PR review，能 git revert，还能跟着业务代码一块演进。这跟把 lint 规则、CI 脚本放进仓库是一个理儿——凡是你想让团队保持一致的东西，就该进版本控制，别散落在个人电脑的本地配置里。</p>
      <p>再说一个整份契约里最容易被随便糊弄过去的字段：<code>description</code>。Claude 决定什么时候派出哪个子代理，靠的就是它，它本质上是路由表。文档建议你在里头写上 <code>use proactively</code> 这类触发短语，同时提醒了一句：所有子代理的描述加起来超过 15,000 个 token，启动就会报警告。我自己的体会是，<code>description</code> 是写给路由器看的，别当成简历写给人看。把触发条件交代利落，少堆能力清单，细枝末节全挪进系统提示词里——那边只有在子代理真被叫起来干活时才加载，不白占入口预算。</p>

      <img
        src={`${process.env.PUBLIC_URL}/claude-code-subagents-code-reviewer-illustrations/03-infographic-signpost-routing.png`}
        alt="岔路口的路牌：description 是路由表，触发条件通向一扇门，系统提示词通向另一扇门"
        width="2048"
        height="1152"
        decoding="async"
      />

      <p>入口的路由信息要轻，进屋后的执行信息要全。这个取舍跟我之前项目里做 Router 撞上了同一个道理——Router 只管接待分流，绝不自己下场扛重活。入口背的东西越轻，越不容易被拖垮。Claude Code 干脆直接把这条工程纪律写成了 15,000 token 的红线，超了就拉警报。</p>

      <Heading id="cost-routing">模型、effort 与成本路由</Heading>
      <p>聊完边界，聊点实在的——花钱。子代理选哪个模型，文档给了一条非常干脆的优先级链：单次调用传的 <code>model</code> 参数最大，其次是定义文件里的 <code>model</code> 字段，再其次是 <code>CLAUDE_CODE_SUBAGENT_MODEL</code> 环境变量，全都没配才继承主对话的模型。要是想一刀切把所有子代理锁死在同一个模型上，再加一个 <code>CLAUDE_CODE_SUBAGENT_MODEL_FORCE=1</code>。</p>
      <p>光看这个优先级，就能品出背后那套成本观：越具体的指定越说了算，越全局的越拿来兜底。平时配子代理也可以顺着这个思路来——默认直接继承主对话模型，只在少数边界清晰的角色上显式升降级。像探索代码、查资料、翻日志这种读得多、判断轻的体力活，派 Haiku 就够；代码审查这类要动脑子推理的，上 Sonnet；真碰到啃不动的硬骨头，再请 Opus 出山。看看官方自己配的内置子代理也是这个路数：Explore 在不少场景下跑 Opus 或主对话模型，而 <code>claude-code-guide</code> 这种查文档问答角色，直接交给 Haiku。</p>
      <p>除了换模型，下面还藏着第二个旋钮：<code>effort</code>，一共五档——low、medium、high、xhigh、max。它能覆盖当前会话的 effort 级别，但压不过 <code>CLAUDE_CODE_EFFORT_LEVEL</code> 环境变量。我一直觉得，模型和 effort 其实是两条独立的成本线：模型决定「谁来想」，effort 决定「想多深」。给审查者调一档趁手的 effort，很多时候比无脑升顶配模型划算得多——一次 medium 的 Sonnet 审查，往往比一次 low 的 Opus 既稳当，又便宜。</p>

      <img
        src={`${process.env.PUBLIC_URL}/claude-code-subagents-code-reviewer-illustrations/04-infographic-model-ladders.png`}
        alt="三把高低不同的梯子：Haiku 轻活、Sonnet 审查、Opus 疑难，附 effort 五档与并发、嵌套上限"
        width="2048"
        height="1152"
        decoding="async"
      />

      <p>顺手再记两个护栏数字：并发子代理默认上限是 20 个，超了就直接拒绝新建，得等正在跑的退下来腾位子；嵌套深度默认最多 3 层，再往下钻，<code>Agent</code> 工具直接被收走。20 和 3 听着都不算大，但我觉得恰恰是这份克制最合理。子代理本来就是用来隔离的，一下子撒出去几十上百个，光汇总就能把人绕晕。要是真有那种需要长期并行、或者根本塞不进一个上下文窗口的重活，文档也给了出路——开独立会话，让 Claude 在会话之间传递发现。那已经是另一个层级的编排了。</p>

      <Heading id="trust-boundary">权限、Hook 与输出扫描，防失控</Heading>
      <p>真把子代理放进生产代码库，大家最担心的肯定是「万一它抽风给我删库或者强推代码怎么办」。Claude Code 给的能力控制叠了三层，越往下越硬核。</p>
      <p>第一层是工具白名单与黑名单。<code>tools</code> 是白名单，<code>disallowedTools</code> 是黑名单，两边同时配了的时候，先抠掉黑名单，再解析白名单，两边都出现的一律踢掉。这里藏着一个特别容易踩的坑，单独拿出来说：如果你在 <code>disallowedTools</code> 里写 <code>Bash(git push *)</code> 这种带命令说明符的条目，它并不是只禁 <code>git push</code>，而是把整个 <code>Bash</code> 工具一锅端了。真想精准封某一条命令，得去 <code>permissions.deny</code> 里加规则，那套规则同时罩着主对话和子代理。</p>
      <p>第二层是 <code>permissionMode</code>。子代理默认继承主对话的权限模式，但有两种情况主对话会强行压过它：主对话开在 <code>bypassPermissions</code>、<code>acceptEdits</code> 或自动模式时，子代理跟着走；主对话锁在 plan 模式时，子代理不管怎么配都得老老实实待在 plan 模式里。这条设计我特别认同，它承认了一个朴素的工程常识——下属的权限，绝不能比派活的上级还大。审查者再靠谱，也不能在主对话已经上锁的时候，替你把锁撬开。</p>
      <p>第三层是 <code>Hook</code>。文档里那个数据库查询验证器的例子特别直观：挂一个 <code>PreToolUse</code> hook，每回跑 <code>Bash</code> 命令之前都过一遍安检，只放行 <code>SELECT</code>，碰上写操作直接吐退出码 2 拦死，子代理屏幕上就收到一个冷冰冰的 <code>Blocked</code>。Hook 妙就妙在它是一道机械门禁，卡在工具真正执行之前、模型意图之外。提示词是求它「别这么干」，Hook 是直接告诉它「你干了我也拦住」。对只读审查者来说，白名单加 Hook 两层叠一块，防线才算真正闭环。</p>
      <p>最后聊一下输出扫描，这一段不少人读完容易会错意。主对话在读子代理交回来的最终报告之前，Claude Code 会先扫一遍：报告里要是夹带了模仿系统提示的文本，它会插进反斜杠打断；要是提到了 <code>bypassPermissions</code> 这类权限词，会在开头贴一行 <code>[harness: ...]</code> 提醒。不过文档自己把话说得特别实诚——扫描既不判定内容有没有恶意，也不改写指令效果；主对话看完报告真要去调工具，照样得过权限检查和沙箱隔离这两道关。</p>
      <blockquote>
        <p>扫描防的是报告里的文字被误读成你的指令。边界在权限与沙箱那里。</p>
      </blockquote>
      <p>这话给所有正在搭 Agent 平台的人都提了个醒。我自己的项目里 Reviewer 后面同样接着交付环节，道理一模一样：审查报告写得再头头是道，它也只是一份输入材料。最后能不能落盘、能不能执行，永远是执行侧的权限与沙箱拍板。指望靠「提示词写严点」或者「输出扫过一遍了」来买安全感，那是把防盗门装错了楼层。</p>

      <Heading id="fork-choice">分叉与子代理，什么时候别隔离</Heading>
      <p>一路看下来，好像隔离包治百病？翻到文档后半段的「分叉（fork）」，我才反应过来，隔离也有反面——如果一个辅助任务需要背着前面一大堆背景才能干好，强行隔离反而成了累赘。</p>
      <p>分叉就是冲着这个痛点来的。它不从零开局，而是把到目前为止的整段对话原样继承过去：相同的系统提示、工具、模型和消息历史，唯一隔离的是它自己产生的工具调用，不会把主对话弄脏。干完活把结果递回来，主对话上下文照样清清爽爽。</p>
      <p>文档把分叉和子代理摆在一起比，区别一眼见底：分叉继承完整历史，子代理只拿干净上下文加一条委托提示；分叉跟主会话共享提示缓存，第一发请求就能蹭到缓存，反而更省钱，子代理得自己另起炉灶建缓存。所以你想站在同一个讨论节点上并行试两种思路，或者主线继续写实现、旁边让它顺手起草测试用例，用分叉比派子代理顺手得多。</p>
      <p>我自己的拿捏标准很简单：任务吃背景吃得越深、跟主线咬得越紧，越往分叉靠；任务越独立、中间输出越脏、越需要硬卡工具权限，越往子代理靠。审一份新提交的 diff，背景一次就能给全，妥妥选子代理；但要是在一个已经来回讨论了半小时的方案上换个角度重推，选分叉——你重新把半小时前因后果复述一遍的功夫，早就比隔离省下的那点上下文贵多了。</p>
      <Compare
        title="主对话、分叉、子代理，三者各站什么位置"
        caption="对照来自官方文档，分叉和子代理区别、主对话和子代理怎么选这两节。左边是每种方式的起点，右边是它换来的东西。"
        pairs={[
          {
            id: 'main',
            prompt: '任务就在当前对话里，改动很小，要反复确认？',
            before: { label: '主对话', body: '直接在主对话里做。频繁来回、共享大量上下文、延迟重要时，别派子代理。' },
            after: { label: '子代理', body: '从零开始，要花时间收集上下文。只适合输出脏、能一次说清、能返回摘要的任务。' },
          },
          {
            id: 'fork',
            prompt: '辅助任务需要主对话的全部背景？',
            before: { label: '子代理', body: '新鲜上下文，只拿到委托提示。背景讲不全，结果就容易走偏。' },
            after: { label: '分叉', body: '继承完整对话历史、系统提示、工具与模型，共享提示缓存。适合从相同起点并行尝试多种方法。' },
          },
          {
            id: 'review',
            prompt: '审查代码，怕审查者顺手改了？',
            before: { label: '全能执行者', body: '既能读又能改，审查标准写在提示词里，能不能守住全看模型自觉。' },
            after: { label: '只读 code-reviewer', body: '工具列表里没有 Edit 与 Write。想改，就得另派一个 debugger，报告交接。' },
          },
        ]}
      />
      <p>再补一个挺舒服的操作细节。默认情况下，主对话派出的子代理直接在后台起跑，不耽误你手头继续干活；只有前台子代理才会卡住主对话等你。后台子代理真碰到需要授权的地方，权限弹窗会顺着冒到主会话里，你点一下批准，它接着跑。用起来其实挺像带真实团队——派出去的人不用你每一步都趴在肩头盯着，真到了要拍板的关口回来问你一声就行。</p>

      <Heading id="when-not">什么时候别用子代理</Heading>
      <p>文档收尾给了两条「别用」的忠告，我觉得特别实在，值得原样记下来：第一，如果你想要的是一套可复用的提示词或工作流，而且希望它就跑在主对话上下文里，用 <code>Skill</code>；第二，如果只是顺口问一句当前对话里已经出现过的内容，用 <code>/btw</code>，它不调工具，回答也不会塞进历史记录。</p>
      <p>这两条往一块儿一拼，另一道边界就清晰了。子代理是派个人出门干活，Skill 是给自己摊开一本操作手册，<code>/btw</code> 就是转头随口问一嘴。三者的开销从低到高，隔离程度也从低到高。很多人——包括以前的我自己——毛病都出在手里只攥着子代理这一把锤子，看啥都像钉子，问个小问题也要兴师动众派个代理出去查一圈，查完还顺手把一堆废话塞进历史记录里。</p>
      <p>所以真要落地，我的建议其实很克制：别一上来就攒十几个角色凑热闹，先建两到三个就够了。一个专门读代码库的探索者，一个只读的 <code>code-reviewer</code>，再贴着你自己的项目补一个领域角色——比如我那套平台里的 Worker，或者一个专门跑测试的。而且每一个子代理都必须先签好返回契约：报告长什么格式、严重程度分几档、证据要精确到什么粒度，全写死。没有契约的子代理，忙活半天吐回来一大段散文，主对话还得从头再读一遍、再提炼一次，隔离费劲省下来的上下文，全在转述里又吐回去了。</p>
      <p>要是你现在只打算建第一个子代理，闭眼选 <code>code-reviewer</code> 就对了。只读、便宜、好验收，最关键的是，它会逼着你把「什么叫好代码、什么叫真问题」白纸黑字写下来。这一步是所有 Agent 系统里最难啃的骨头，也是最值得放在第一天做的事。</p>
      <p>顺带一提，子智能体在不同运行框架里的隔离方式差得还挺远，我在<a href="/posts/five-harness-comparison">五个 Harness 的机制对比</a>里专门把这一维拎出来横评过，有兴趣可以连着看。</p>
    </PostLayout>
  );
}

export default PostClaudeSubagents;
