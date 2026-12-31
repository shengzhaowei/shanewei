import React from 'react';

/* ==========================================================================
   Claude Code 电子书 · 章节数据
   双轨结构参考 dg-ai-notes Pi Agent Book：
   - 实战上手（P01–P04）：跑通、看全貌、跟主循环、收尾与避坑
   - 源码精读（M01–M08）：开篇坐标 + 六大隐藏/核心模块逐行拆解 + 工具与权限
   - 每条结论都落到文件路径与行号，附录给出「知识点—源码对照」与未核实清单
   - 数字保留两个口径：README 写的，以及在克隆仓库里实测数出来的
   正文事实来源：pengchengneo/Claude-Code 单提交 b78dd22，
   核心循环、工具/权限两组已逐行核对；隐藏功能五组待核对清单见附录。
   ========================================================================== */

export const BOOK = {
  brand: 'Claude Code',
  crumb: 'Claude Code Book',
  heroTitle: 'Claude Code',
  heroSubFirst: '从上手到深入，',
  heroSubAccent: '翻开还原源码，聊透 Claude Code 内核',
  aboutHeading: '◆ 关于这本书',
  aboutDesc:
    '基于 pengchengneo 从 npm 包 source map 还原出的 Claude Code 源码写成。翻开这 1,987 个文件你会发现，你平时用不到的终端电子宠物、关掉窗口还在跑的助手、云端深度规划，其实早就藏在代码里了。',
  aboutGithub: 'https://github.com/pengchengneo/Claude-Code',
  tracks: [
    {
      id: 'internals',
      roman: 'I',
      eyebrow: '源码学习',
      label: '源码精读',
      tagline: '8 章把一套没发布的 Claude Code 拆开看个明白',
      badge: null,
    },
    {
      id: 'practice',
      roman: 'II',
      eyebrow: '实战上手',
      label: '实战上手',
      tagline: '4 章先跑通还原版，认清路牌再往深处翻',
      badge: 'NEW',
    },
  ],
};

export const REFERENCES = [
  {
    href: 'https://github.com/pengchengneo/Claude-Code',
    label: 'pengchengneo/Claude-Code',
    note: '全书素材出处：还原出来的源码树、README 与 docs/01–07 七篇分析',
  },
  {
    href: 'https://github.com/buchidonggua/dg-ai-notes',
    label: 'buchidonggua/dg-ai-notes',
    note: '排版与双轨结构的灵感来源：左目录、右大纲，把源码当书一样读',
  },
  {
    href: 'https://dg-ai-notes.pages.dev',
    label: 'dg-ai-notes 在线电子书',
    note: 'Pi-Agent 电子书在线版，对照着读更能看清开源 SDK 和商业产品的取舍',
  },
  {
    href: 'https://www.npmjs.com/package/@anthropic-ai/claude-code',
    label: 'npm · @anthropic-ai/claude-code',
    note: '还原的数据源头：官方 npm 包里的 cli.js.map，源码版权归 Anthropic',
  },
  {
    href: 'https://code.claude.com/docs/en/overview',
    label: 'Claude Code 官方文档',
    note: '想学官方版怎么用，以这里为准，别把还原仓库当使用手册',
  },
];

export const CHAPTERS = [
  {
    id: 'm01',
    code: 'M01',
    track: 'internals',
    title: '开篇——先把话挑明',
    words: 1300,
    outline: [
      { id: 'verdict', label: '一、先把底牌亮出来' },
      { id: 'what-is-it', label: '二、这包源码到底靠不靠谱' },
      { id: 'how-to-read', label: '三、这本小书打算怎么翻' },
      { id: 'numbers', label: '四、为什么我要自己重新数一遍数' },
      { id: 'next', label: '五、先别急着读代码' },
    ],
    body: (
      <React.Fragment>
        <h2 id="verdict">一、先把底牌亮出来</h2>
        <p>动笔之前，我得先把最容易让人误会的事挑明了。</p>
        <p>pengchengneo/Claude-Code 不是官方开源的 Claude Code。它的来历其实挺直接：官方发到 npm 上的 @anthropic-ai/claude-code 包里，附带了一个 cli.js.map，里面打包了完整的 sourcesContent。作者把这些内容抽出来，重新拼成了一棵能跑的 TypeScript 源码树。README 第一行就标了「可本地运行」，紧跟着就是红字提醒：非官方、仅供研究学习，源码版权归 Anthropic。</p>
        <p>所以这本小书也不是 Claude Code 使用手册。如果你想学怎么装、怎么写 CLAUDE.md、怎么配 MCP，直接去 code.claude.com 翻官方文档，比看我在这儿拆代码省事得多。</p>
        <p>我想干的就一件事——把这包还原出来的源码摊在桌上，咱们像两个对终端 Agent 好奇的工程师，边翻文件边聊：Anthropic 自己手里的命令行 Agent 到底是怎么搭起来的？那些你在正式版里根本见不着的功能，在代码里又长什么样？</p>
        <h2 id="what-is-it">二、这包源码到底靠不靠谱</h2>
        <p>聊源码前，总得先盘盘手里的材料有多硬。</p>
        <p>因为来源是 source map 里的 sourcesContent，也就是构建发布那一刻原封不动打进去的源码快照，所以构建产物和源码是一一对应的。大框架非常扎实：目录怎么切、函数叫什么、常量填了多少、开关叫啥名字，都是发版那一秒的真实切片。</p>
        <p>但丑话也得说在前头，它终究不是上游原生仓库。</p>
        <p>翻开 git log，整个仓库只有孤零零的一条 first commit，没有分支，没有 PR 讨论，也没有一个功能从草稿改到上线的来龙去脉。你看到的是一张高清定格照，不是连续剧。仓库里的 AGENTS.md 对此写得很坦白：</p>
        <blockquote>
          <p>This is a reconstructed source tree, not pristine upstream. Prefer minimal, auditable changes, and document any workaround added because a module was restored with fallbacks or shim behavior.</p>
        </blockquote>
        <p>还有两个坑，提前踩平免得后面犯迷糊。第一，它的版本号写着 999.0.0-restored，别拿它去对官方版本号，那只是还原仓库给自己贴的标签，意思就是「我不是官方发过的任何一个版本」。第二，仓库里没有测试套件，没有 lint，也没有跑单测的命令。AGENTS.md 的原话很实在：改了 TypeScript 模块，就起一下 CLI，顺着你改的路手动走一遍。具体怎么跑、怎么验，下一章 P01 我带你走一遍。</p>
        <h2 id="how-to-read">三、这本小书打算怎么翻</h2>
        <p>整本书的架子借了 dg-ai-notes 那本 Pi 电子书的双轨结构，我觉得特别顺手，就沿用了。</p>
        <p>一条线是「实战上手」，一共 4 章：P01 先把仓库跑起来，P02 站高处看清全貌，P03 顺着一次问答跟完主循环，P04 聊聊怎么接着挖以及哪几条红线别碰。另一条线是「源码精读」，M01 就是你现在读的这篇开篇，M02 到 M06 一个模块一个模块地拆那些藏在门后的功能，M07 专门聊 Anthropic 的三层门控，M08 把工具和权限整条线剥开。右边栏的大纲就是地图，回头想查哪个函数、哪条链，直接点过去就行。</p>
        <p>坦率讲，12 章加附录全啃完挺花时间的。如果你今天只挤得出半小时，我建议直接挑三章看：P03、M07、M08。</p>
        <p>为什么是这三章？P03 是一次问答的主循环，整台机器的心脏；M07 是三层门控，解释了为什么你装在自己电脑上的 Claude Code 和 Anthropic 内部那份压根不是同一个东西；M08 是工具与权限，讲清楚模型的手脚是怎么伸出去、又是怎么被摁住的。这三根柱子立住了，剩下那些电子宠物、永不关机、云端规划，全都是挂在这三根柱子上的房间。</p>
        <h2 id="numbers">四、为什么我要自己重新数一遍数</h2>
        <p>读源码有个老毛病，太容易信 README 里的数字。这次我把仓库克隆下来，老老实实用 find、grep、wc -l 自己从头数了一遍，结果还真发现不少对不上的地方。</p>
        <p>不是说 README 在瞎写，而是口径不一样。所以我立了个规矩：凡是书里出现数字的地方，一律把 README 的口径和我实测的口径都摆出来，对不上就写清为什么对不上。完整核对表放在附录，这里先看两个最典型的例子：</p>
        <ul>
          <li><strong>工具。</strong>README 写着 53 个工具。但我去数 src/tools/，下面确实有 53 个目录，可里面 shared/ 和 testing/ 压根不是工具，真正的工具目录是 51 个——README 数的是目录总数。</li>
          <li><strong>斜杠命令。</strong>README 写着 87 个命令。我数出来 src/commands/ 下面其实有 102 个条目：87 个子目录，外加 15 个顶层文件。README 只数了子目录。再往注册表里一翻，无条件常驻的其实只有 70 个，剩下的全靠开关和身份动态展开。</li>
        </ul>
        <p>写 Pi 电子书那会儿 dg-ai-notes 也踩过一样的坑，专门拉了一节交代口径。做技术拆解，数字对得上号，后面聊架构心里才踏实。</p>
        <h2 id="next">五、先别急着读代码</h2>
        <p>话先说到这儿。接下来去 P01，我们先把这个还原版在本地跑通——代码在终端里真正亮起来之前，那些文件名和行号都是飘在纸上的。</p>
      </React.Fragment>
    ),
  },
  {
    id: 'p01',
    code: 'P01',
    track: 'practice',
    title: '跑起来——十分钟把还原版点亮',
    words: 1330,
    outline: [
      { id: 'problem', label: '一、读源码前，先让它动起来' },
      { id: 'commands', label: '二、三条命令背后各在忙什么' },
      { id: 'boot-chain', label: '三、顺着启动链摸到 REPL' },
      { id: 'no-tests', label: '四、没有测试套件，怎么读才心安' },
      { id: 'next', label: '五、跑通之后往哪看' },
    ],
    body: (
      <React.Fragment>
        <h2 id="problem">一、读源码前，先让它动起来</h2>
        <p>每次啃一个陌生的代码库，我最怕的不是代码长，而是盯着满屏目录干瞪眼，连它怎么启动都没见过。</p>
        <p>所以这一章不讲高深架构，就干一件事：把这包还原源码在本地跑起来，顺便搞清楚你敲下启动命令的那一秒，到底发生了什么。</p>
        <p>先看环境门槛。package.json 里写得很明确：Bun 不低于 1.3.5，Node 不低于 24。这里 Bun 不是可选项，是硬门槛。整个仓库的构建、运行，包括后面 M07 要拆的三层门控第一层（死代码消除），全指着 Bun 的打包器干活。没有 Bun，后面很多设计你光看代码是没法体感的。</p>
        <h2 id="commands">二、三条命令背后各在忙什么</h2>
        <p>README 里的快速开始干净得只有三行：</p>
        <pre><code>{`bun install       # 安装依赖（需要 Bun ≥ 1.3.5、Node.js ≥ 24）
bun run dev       # 启动 CLI
bun run version   # 验证版本`}</code></pre>
        <p>看着简单，其实每一行都有门道。bun install 不光是装 npm 依赖，还会把本地的 shim 包挂进来——它们藏在 shims/ 目录下，专门顶替那些还原环境里缺掉的原生模块。bun run dev 拉起还原版的交互式 CLI 入口。bun run version 最省事，用来验活：能顺利吐出版本号，就说明启动链没断。</p>
        <p>你看到的输出会是 999.0.0-restored。再次提醒，别拿着这个号去对照官方发版记录，它就是还原仓库给自己打的防伪印章，意思是「这是还原件，不是原厂货」。对了，package.json 里还有个 bun run start，本质就是 bun run dev 的别名。AGENTS.md 里写得一清二楚：</p>
        <blockquote>
          <p>Use Bun for local development. bun install: install dependencies and local shim packages. bun run dev: start the restored CLI entrypoint interactively. bun run version: verify the CLI boots and prints its version.</p>
        </blockquote>
        <h2 id="boot-chain">三、顺着启动链摸到 REPL</h2>
        <p>敲下 bun run dev 之后，代码是怎么一路跑到终端交互界面的？顺着入口摸一遍，其实就两段路。</p>
        <p>第一段是 src/dev-entry.ts，还原仓库专属的 dev 入口，满打满算 145 行。它像个尽职的门卫，进门先办两件事。先是塞入 MACRO 宏的默认值——版本号、构建时间、包名、反馈渠道全在这儿落定，其中 VERSION 直接读 package.json 里的 999.0.0-restored。紧接着，它会把全仓库的相对导入扫一遍，确认缺失导入数为 0，才肯放行交给真正的入口 src/entrypoints/cli.tsx。</p>
        <p>我觉得这个设计特别懂还原仓库的痛点：从 source map 里倒出来的代码，最怕哪个相对路径少了个文件，跑到一半才炸。干脆进门前先清点一遍，缺零件直接拦下，省得带着断链往下跑。</p>
        <pre><code>{`// src/dev-entry.ts:10-20 —— MACRO 宏的默认值
const defaultMacro: MacroConfig = {
  VERSION: pkg.version,          // 999.0.0-restored
  BUILD_TIME: '',
  PACKAGE_URL: pkg.name,
  NATIVE_PACKAGE_URL: pkg.name,
  VERSION_CHANGELOG: '',
  ISSUES_EXPLAINER:
    'file an issue at https://github.com/anthropics/claude-code/issues',
  FEEDBACK_CHANNEL: 'github',
}`}</code></pre>
        <p>过了门卫，真正的大戏在 src/main.tsx 的 main() 里，从第 585 行拉开帷幕。这函数看着吓人，拆开其实就是五步走：</p>
        <p>第一步先给 argv 做个「整形」。比如还原出来的调试别名 -d2e，Commander 见到多字符短 flag 会直接报错，所以提前替换成 --debug-to-stderr；顺手还把 Windows 的环境变量 NoDefaultCurrentDirectoryInExePath 设成 1，防止系统误执行当前目录下的同名可执行文件。第二步就是常规的 Commander 参数注册，--model、--max-turns、--dangerously-skip-permissions 全挂在这儿。</p>
        <p>第三步进到 action 里，先做会话 ID 校验和 Kairos 检查。--session-id 挺挑食，必须配着 --continue 或 --resume 再加 --fork-session 才能用，不然直接报错退出；而 Kairos 检查卡在 setup() 前面，工作目录没通过信任检查就先黄字警告，再决定要不要开助手模式。第四步是第 1933 行起的 setup()，建会话、建权限上下文、搭工作区。第五步，如果带了 --continue 或 --resume 就先恢复历史会话，最后一路落到第 3140 行的 launchRepl——你在终端里看到的那个输入框，就是从这行诞生的。</p>
        <pre><code>{`// src/main.tsx:585-597 —— main() 开头
export async function main() {
  profileCheckpoint('main_function_start');

  // Preserve the restored debug alias without registering an invalid
  // multi-character short flag in Commander.
  if (process.argv.includes('-d2e')) {
    process.argv = process.argv.map(arg => arg === '-d2e' ? '--debug-to-stderr' : arg);
  }

  // SECURITY: Prevent Windows from executing commands from current directory
  process.env.NoDefaultCurrentDirectoryInExePath = '1';`}</code></pre>
        <p>这五步骨架先记在脑子里，后面几章咱们会反复拐回来：P03 跟一次问答循环，起点就是 launchRepl 里敲回车的那一刻；M03 拆 Kairos，门禁就立在第三步；M08 聊权限，起点就是 setup() 建好的那套权限上下文。</p>
        <h2 id="no-tests">四、没有测试套件，怎么读才心安</h2>
        <p>说实话，刚克隆完仓库发现连 test/ 目录都没有的时候，我心里也咯噔了一下。package.json 里既没 lint 也没 test 脚本，AGENTS.md 给的验证办法朴素得只有三条：bun run dev 拉起来、bun run version 看版本号，然后自己走一遍改动的路径。真要补测试，就近放到被改模块旁边，文件名跟着模块走。</p>
        <p>转念一想也正常。1,987 个文件是从 source map 里硬倒出来的，能编译、能启动已经够不容易，上游的测试基建根本没跟着打包进 npm。</p>
        <p>但这给我们读源码定了一个很现实的门槛：你没法靠单测去反推「这个函数设计上应该干嘛」。想搞明白一段逻辑，只能硬着头皮看函数本体、追调用方、抠注释。这也是为什么我在全书和附录里死磕「文件路径 + 行号」——没有测试托底，每一条判断就必须贴着源码走，核实不到的地方绝不脑补。</p>
        <p>另外前面提过，git 历史只有一条 first commit。AGENTS.md 里虽然建议提交信息用短祈使句（比如 Fix MCP config normalization），PR 要写清可见影响、还原取舍和验证步骤，但对我们这些读源码的人来说，心态一定要摆正：眼前是一张切片，别试图从提交记录里考古。</p>
        <h2 id="next">五、跑通之后往哪看</h2>
        <p>终端亮起来了，心里就有底了。下一章 P02 咱们把镜头拉远，俯瞰这 1,987 个文件是怎么排兵布阵的，再把最重的三个大文件先拎出来认个脸熟。</p>
      </React.Fragment>
    ),
  },
  {
    id: 'p02',
    code: 'P02',
    track: 'practice',
    title: '全貌——1,987 个文件怎么排兵布阵',
    words: 1300,
    outline: [
      { id: 'numbers', label: '一、先盘家底：实测数字与 README 对账' },
      { id: 'map', label: '二、顶层目录地图' },
      { id: 'big-files', label: '三、先记住三个最大块头的文件' },
      { id: 'deps', label: '四、依赖方向：谁在调谁' },
      { id: 'next', label: '五、有了地图，该进引擎室了' },
    ],
    body: (
      <React.Fragment>
        <h2 id="numbers">一、先盘家底：实测数字与 README 对账</h2>
        <p>进一座陌生大楼，我习惯先在一楼看眼楼层索引，再决定坐哪部电梯。</p>
        <p>站远一点看 src/，核心源码一共 1,987 个 TS 和 TSX 文件，这点和 README 严丝合缝。但再往下细数，分歧就冒出来了。先把账对明白，免得你自己敲命令一数，心里犯嘀咕「怎么跟书里写的不一样」。完整表格在附录，这里挑关键的摊开说：</p>
        <ul>
          <li><strong>源文件。</strong>README 写 1,987 个，我跑 find src -name *.ts -o -name *.tsx 数出来也是 1,987 个，一分不差。</li>
          <li><strong>工具。</strong>README 写 53 个。我去数 src/tools/ 下的目录，确实 53 个，但 shared/ 和 testing/ 不是工具，真正干活的工具目录是 51 个。再钻进注册表 getAllBaseTools() 看，无条件常驻的其实只有 21 个，剩下的全看 feature() 开关、USER_TYPE 和环境变量脸色，M08 会细拆。</li>
          <li><strong>斜杠命令。</strong>README 写 87 个。实测 src/commands/ 下有 102 个条目：87 个子目录加 15 个顶层文件（12 个 .ts，加上 install.tsx、statusline.tsx、ultraplan.tsx）。README 数的是子目录，而注册表 COMMANDS() 里无条件列出的只有 70 个。</li>
          <li><strong>终端 UI 组件。</strong>README 写 148 个，src/components/ 顶层数出来 146 个条目。少了的那 2 个大概率藏在子目录里，但我没递归核完，附录里老实标了未核实。</li>
          <li><strong>Hooks。</strong>README 写 87 个，src/hooks/ 顶层是 85 个条目（83 个文件加上 notifs/、toolPermission/ 两个子目录），差 2 的原因同样没核实。这里顺手踩掉一个大坑：src/hooks/ 里装的是 React Hooks，不是生命周期 Hooks！真正管工具前后拦截的生命周期 Hooks 藏在 src/utils/hooks.ts 里，整整 27 个事件，M08 专门拆。</li>
          <li><strong>Bridge。</strong>README 写 31 个文件，我数 src/bridge/ 有 33 个。顺手翻了翻仓库自带的 docs/06，人家写的也是 33 个——看来是 README 自己前后没对齐。</li>
          <li><strong>feature 开关。</strong>README 列了大约 50 个核心开关，我全仓 grep 出了 89 个不重样的 feature(…) 开关名。多出来的那几十个大多是底层基建开关，像判 libc 类型的 IS_LIBC_MUSL、做性能追踪的 PERFETTO_TRACING，平时读业务功能可以先跳过。</li>
        </ul>
        <p>两个口径并排摆着，谁怎么数出来的清清楚楚，读源码就该这样。</p>
        <h2 id="map">二、顶层目录地图</h2>
        <p>账对清了，来看看整个仓库的楼层分布。核心在 src/，外围配着 shims/（原生模块兼容替代）和 vendor/（原生绑定源码），切分得挺利落：</p>
        <pre><code>{`src/                    # 核心源码（1,987 个 TS/TSX）
├── tools/              # 工具实现，51 个真实工具目录 + shared/ + testing/
├── commands/           # 斜杠命令，87 个子目录 + 15 个顶层文件
├── commands.ts         # 命令注册表 COMMANDS()
├── tools.ts            # 工具注册表 getAllBaseTools()
├── services/           # 服务：api/、compact/、mcp/、analytics/、oauth/、lsp/
├── components/         # 终端 UI（Ink 的 React 组件），146 个顶层条目
├── hooks/              # React Hooks 状态逻辑，85 个顶层条目
├── query.ts            # 一次问答的循环 query() / queryLoop()
├── QueryEngine.ts      # 会话与查询生命周期，QueryEngine 类
├── main.tsx            # 启动组装，4,690 行
├── buddy/              # 电子宠物系统
├── assistant/          # KAIROS 助手模式
├── coordinator/        # 多 Agent 协调器
├── bridge/             # 远程控制桥接，33 个文件
├── proactive/          # 主动模式
├── vim/                # Vim 模式引擎
└── voice/              # 语音交互
shims/                  # 原生模块兼容替代
vendor/                 # 原生绑定源码`}</code></pre>
        <p>这张图脱胎于 README，我就动手改了两处：tools/ 后面把实打实的目录构成写清了，commands/ 后面补上了那 15 个顶层文件。扫一眼这份清单，你就能感觉到 Claude Code 早就不是个「套壳调 API」的小脚本了——宠物、助手、多 Agent 协调器、远程桥接、Vim 引擎、语音交互，全塞在一棵树里。</p>
        <h2 id="big-files">三、先记住三个最大块头的文件</h2>
        <p>近两千个文件不可能挨个读，擒贼先擒王。把三个体量最重的核心文件先钉在墙上，整座建筑的承重墙就出来了：</p>
        <p>老大是 src/main.tsx，4,690 行。它管启动和组装：argv 预改写、Commander 参数、会话 ID 校验、Kairos 门禁、setup()、恢复会话、launchRepl 全归它。它像个总装车间，import 了几乎所有人，自己反倒不写具体业务逻辑。</p>
        <p>老二是 src/query.ts，1,729 行。这就是一次问答的发动机：query()、queryLoop()、工具执行入口、四层上下文压缩的调用点全在这儿。</p>
        <p>老三是 src/QueryEngine.ts，1,295 行。管的是会话与查询的生命周期。类注释写得明明白白「一会话一实例」——ask() 是 async generator，submitMessage() 负责开启新的一轮，消息记录、文件缓存、token 用量这些家当，全靠它跨轮兜着。</p>
        <p>你看，三个文件刚好切出 Agent 的三层分工：main.tsx 管「怎么开机」，QueryEngine.ts 管「这场对话怎么留状态」，query.ts 管「这一轮问答怎么转起来」。下一章 P03 咱们死盯第三层，但心里得时刻装着上面这两层。</p>
        <h2 id="deps">四、依赖方向：谁在调谁</h2>
        <p>看懂一个大仓是不是「意大利面条」，查一遍 import 方向最快。</p>
        <p>Claude Code 的分层其实挺规矩，大体是单向往上叠的。最底下是 utils/，几乎谁都能 import 它，但它绝不反咬业务层；往上一层是 services/api/（调模型）和 services/tools/（编排工具）；再往上是 tools/（工具实现，各占一个目录，共用 src/Tool.ts 基类）和 commands/（薄薄一层调度）；最顶上是 components/（Ink 写的终端 UI）和 hooks/（状态逻辑）；最后 main.tsx 站山顶，把所有人串成一台机器。</p>
        <p>全仓唯一的双向循环发生在 hooks/ 和 components/ 之间：components/ import hooks/ 55 次，hooks/ 反过来 import components/ 18 次。写过 React 的朋友一看就懂，UI 要用状态 Hook，Hook 跑着跑着又要弹个权限确认框，难免互相拉扯。知道有这么个例外就行，别被它带偏，主干依然是干干净净的单向分层。</p>
        <p>翻 tools/ 内部互引的时候，我还顺手抓到一个挺有意思的数据：各工具目录里被引用最多的内部文件是 ./prompt（33 次），排第二的是 ./constants（20 次），第三是 ./UI（13 次）。这说明什么？说明每个工具几乎都自带一份 prompt.ts，模型脑子里对每个工具的认知，就是靠这些独立说明书一块块拼出来的。这部分留到 M08 再细聊。</p>
        <h2 id="next">五、有了地图，该进引擎室了</h2>
        <p>楼层摸清了，承重墙也认出来了。下一章 P03，咱们钻进全书最核心的地方——跟着一条消息，从你在终端敲下回车开始，看看它到底在源码里跑了多远。</p>
      </React.Fragment>
    ),
  },
  {
    id: 'p03',
    code: 'P03',
    track: 'practice',
    title: '循环——一次问答走了多远',
    words: 2980,
    outline: [
      { id: 'intro', label: '一、先退一步：用大模型的三种姿势' },
      { id: 'concepts', label: '二、两个硬概念：Turn 与 9 种退出原因' },
      { id: 'journey', label: '三、全景：敲下回车后发生的一切' },
      { id: 'source', label: '四、钻进 queryLoop 的骨架' },
      { id: 'streaming', label: '五、流式请求与上下文怎么拼' },
      { id: 'session', label: '六、落盘、恢复与四层压缩漏斗' },
      { id: 'models', label: '七、这轮到底叫谁来答：模型选择' },
      { id: 'design', label: '八、聊完主循环，留下五句话' },
    ],
    body: (
      <React.Fragment>
        <h2 id="intro">一、先退一步：用大模型的三种姿势</h2>
        <p>钻进 src/query.ts 之前，咱们先退一步。其实「用大模型干活」这件事，翻来覆去也就三种姿势。先把这三档分清，你待会儿看到 while (true) 才不会觉得「写个循环有啥稀奇的」。</p>
        <p><strong>第一档，直接调用——「模型，回答我」。</strong>最朴素的用法。拼好提示词，发一次 API，拿回答案，结束。一问一答没有回头路，核心功夫全花在写提示词上。翻译、摘要、代码补全，干这些活够用了。</p>
        <p><strong>第二档，Workflow——「先干第一步，我验一下，再干第二步」。</strong>任务一复杂，单次调用兜不住，你就把它切成流水线。每步调一次模型，但什么时候走下一步、走哪条分支，方向盘死死攥在你的代码手里。文档流水线、代码审查自动化、RAG，大多落在这档。</p>
        <p><strong>第三档，Agent Loop——「工具给你，自己看着办」。</strong>到这一档，方向盘交出去了。接下来要走几步、调什么工具，不再由代码写死，全听模型输出内容指挥。你的代码退居幕后，只干两件事：把用户输入和工具结果喂给模型；模型开口要工具，你就帮它执行；它不开口要了，你就收工。</p>
        <p>「该调什么、调几次」归模型管，「什么时候算完、什么时候得踩刹车」归人类定规则。这就是 Agent Loop。</p>
        <pre><code>{`用户输入 → 调模型 → 模型说“我需要读文件” → 执行读文件 → 模型看结果
         → 模型说“还需要搜索代码” → 执行搜索 → 模型看结果
         → 模型说“我知道了，答案是...” → 输出 → 结束`}</code></pre>
        <table>
          <thead>
            <tr><th>维度</th><th>直接调用</th><th>Workflow</th><th>Agent Loop</th></tr>
          </thead>
          <tbody>
            <tr><td>决策者</td><td>用户</td><td>你的代码</td><td>模型</td></tr>
            <tr><td>模型调用次数</td><td>1 次</td><td>N 次（由代码控制）</td><td>不确定（由模型控制）</td></tr>
            <tr><td>核心工作</td><td>写提示词</td><td>设计流程</td><td>定义工具和循环</td></tr>
            <tr><td>模型角色</td><td>执行者</td><td>流水线环节</td><td>自主决策者</td></tr>
            <tr><td>典型场景</td><td>翻译、摘要</td><td>文档流水线、RAG</td><td>编程助手、自动化任务</td></tr>
          </tbody>
        </table>
        <h2 id="concepts">二、两个硬概念：Turn 与 9 种退出原因</h2>
        <p>翻源码前，先把两个容易混掉的词钉死。</p>
        <p>一个是 Turn。在 Claude Code 里，一个 Turn 的定义非常严格：<strong>一次模型调用，加上这次调用触发的所有工具执行</strong>。模型吐出 tool_use，代码跑完那批工具，把结果塞回去再调下一次模型——到这儿才算进入下一个 Turn。哪怕模型这一轮一口气要你连调 3 个工具，它们也都在同一个 Turn 里，因为源头是同一次模型调用。</p>
        <p>那问题来了，这个循环什么时候停？</p>
        <p>我在 src/query.ts 里把退出分支全扒了一遍，总共 9 种退出原因，一张表看全：</p>
        <table>
          <thead>
            <tr><th>退出原因</th><th>含义</th></tr>
          </thead>
          <tbody>
            <tr><td>completed</td><td>正常结束：流式返回里没有 tool_use 块</td></tr>
            <tr><td>max_turns</td><td>达到 --max-turns 上限（只在 --print 模式下生效）</td></tr>
            <tr><td>aborted_tools</td><td>工具执行中被中止</td></tr>
            <tr><td>aborted_streaming</td><td>流式输出中被中止</td></tr>
            <tr><td>hook_stopped</td><td>Hook 要求停下（shouldPreventContinuation）</td></tr>
            <tr><td>stop_hook_prevented</td><td>Stop Hook 阻止了继续</td></tr>
            <tr><td>blocking_limit</td><td>撞上阻塞上限</td></tr>
            <tr><td>prompt_too_long</td><td>提示词过长</td></tr>
            <tr><td>model_error</td><td>模型调用出错</td></tr>
          </tbody>
        </table>
        <p>表里最让我停下来多看两眼的，是第一行。</p>
        <p>如果你之前写过 Agent，大概第一反应是去判断 API 返回的 stop_reason === &apos;tool_use&apos;。可 src/query.ts 第 552 行的注释写得特别直白：stop_reason === &apos;tool_use&apos; 靠不住，它并不总能被正确设上！</p>
        <p>所以 Claude Code 认的唯一信号，是流式返回里到底有没有出现 tool_use 块。流式收尾时一个 tool_use 块都没有，循环就停（当然 Stop Hook 还能再续一轮）。说白了，<strong>整台循环的油门和刹车不在某个布尔开关上，全看模型这次吐出来的东西里有没有工具调用</strong>。模型说了算，代码只负责兜底。</p>
        <h2 id="journey">三、全景：敲下回车后发生的一切</h2>
        <p>假如你在终端敲了一句「帮我读一下 src/main.ts」，按下回车。先别一头扎进代码行里，咱们把全过程摊成一张大图，心里先有个全貌：</p>
        <pre><code>{`你按下回车：“帮我读一下 src/main.ts”
│
│  ① 你的输入变成一条用户消息
│
UserMessage { role: "user", content: "帮我读一下 src/main.ts" }
│
│  ② 进入循环：query() 是 async generator，只做一件事——交给 queryLoop()
│
└── queryLoop() —— while (true)，turnCount 从 1 开始
    │
    │  ③ 每轮先过四层压缩（365 / 414 / 433 / 454 行）
    │     边界裁剪 → microcompact → context collapse → autocompact
    │
    │  ┌── Turn 1 ──────────────────────────────────────────┐
    │  │  ④ 调模型（每 Turn 仅一次模型调用）                   │
    │  │     deps.callModel → queryModelWithStreaming          │
    │  │     流式返回里出现 tool_use 块 → 循环继续的唯一信号    │
    │  │  ⑤ 执行工具：runTools(toolUseBlocks, ...)            │
    │  │     工具结果拼回消息列表，交给下一轮                  │
    │  └─────────────────────────────────────────────────────┘
    │
    │  循环判断：有 tool_use → 下一轮；没有 → 走 Stop Hooks 后 completed
    │
    │  ┌── Turn 2 ──────────────────────────────────────────┐
    │  │  ⑥ 第二次调模型（工具结果已追加到消息列表）           │
    │  │     模型看到文件内容，开始解释，没有工具调用           │
    │  │     → completed，一个问答结束，共 2 个 Turn           │
    │  └─────────────────────────────────────────────────────┘`}</code></pre>
        <p>你看，来回打转的就四个角色：你的话变成消息（Message），循环请模型（Model）动脑子，模型想动的手脚交给工具（Tool），工具干完活的结果再拼回消息列表。把这四样串起来转的，就是主角 queryLoop。</p>
        <h2 id="source">四、钻进 queryLoop 的骨架</h2>
        <p>翻开 src/query.ts 第 219 行，入口 query() 是个 async generator。看它的函数体你会笑——它几乎什么重活都不干，就干了一件事：把接力棒直接 yield* 给 queryLoop()，再把最后的终端状态交回去。</p>
        <pre><code>{`// src/query.ts:219-230 —— query() 是 async generator
export async function* query(
  params: QueryParams,
): AsyncGenerator<
  | StreamEvent
  | RequestStartEvent
  | Message
  | TombstoneMessage
  | ToolUseSummaryMessage,
  Terminal
> {
  const consumedCommandUuids: string[] = []
  const terminal = yield* queryLoop(params, consumedCommandUuids)`}</code></pre>
        <p>真正的引擎在紧接着的第 241 行，queryLoop()。状态里的 turnCount 从 1 起步，一头扎进一个庞大的 while (true)。每一圈的动作都很规整：先过压缩，再调模型，再跑工具，最后拼出下一圈的 state。</p>
        <pre><code>{`// src/query.ts:1714-1728 —— 工具结果拼回消息列表，成为下一轮的输入
    queryCheckpoint('query_recursive_call')
    const next: State = {
      messages: [...messagesForQuery, ...assistantMessages, ...toolResults],
      toolUseContext: toolUseContextWithQueryTracking,
      autoCompactTracking: tracking,
      turnCount: nextTurnCount,
      ...
      transition: { reason: 'next_turn' },
    }
    state = next
  } // while (true)`}</code></pre>
        <p>看到这一行没有？messages: [...messagesForQuery, ...assistantMessages, ...toolResults]。</p>
        <p>很多刚接触 Agent 的朋友总以为代码里藏着什么玄乎的「记忆引擎」，其实拆开一看，记忆就是这个消息数组本身。上一轮模型说了啥、工具吐了啥，原封不动往数组尾巴上拼，下一轮模型就能看见全部前情提要。也正因为什么都往里塞，数组迟早撑爆上下文窗口——第六节要聊的四层压缩，就是专门给这个数组瘦身的。</p>
        <p>顺手拆掉两个特别容易看岔的误区。</p>
        <p>第一个，关于轮数上限。maxTurns 只在 --print 模式下由 --max-turns 传进来，日常交互模式并不走这个开关。--max-turns 定义在 src/main.tsx 第 982 行，描述里写明了 only works with --print，甚至还顺手加了个 hideHelp 把它藏了起来。第二个，工具到底在哪跑？src/query.ts 第 1382 行调的是 runTools()，从 src/services/tools/toolOrchestration.ts 引进来。query.ts 自己不碰具体工具执行，只管「什么时候问模型、什么时候该收手」，工具怎么并发、怎么审批，全甩给编排层（M08 细拆）。</p>
        <p>再往上一层看，包着 query() 的是 src/QueryEngine.ts。第 1186 行的 ask() 同样是 async generator：先起一个 QueryEngine 实例，再 yield* engine.submitMessage(prompt)。类头上的注释写得直截了当——「一会话一实例」：</p>
        <blockquote>
          <p>QueryEngine owns the query lifecycle and session state for a conversation. One QueryEngine per conversation. Each submitMessage() call starts a new turn within the same conversation. State (messages, file cache, usage, etc.) persists across turns.</p>
        </blockquote>
        <p>第 684 行起的 submitMessage() 负责用 for await (const message of query(...)) 消费流，把每条产出写回会话，并把 querySource 标成 sdk。理一下这三层套娃，别绕晕了：你在 REPL 里每敲一次回车，是一次 submitMessage；一次 submitMessage，对应一次 query()；一次 query() 里面，又是好几个 Turn 的 while 循环。</p>
        <h2 id="streaming">五、流式请求与上下文怎么拼</h2>
        <p>调模型走的是流式通道。queryLoop 调 deps.callModel，默认落到 queryModelWithStreaming（src/query/deps.ts 第 23、35 行）。底层调的是 anthropic.beta.messages.create 并开启 stream: true，但翻到 src/services/api/claude.ts 第 1818 行，你会发现它刻意避开了 SDK 自带的 BetaMessageStream。</p>
        <p>为啥放着现成的封装不用？作者把原因直接写进了注释：</p>
        <blockquote>
          <p>Use raw stream instead of BetaMessageStream to avoid O(n²) partial JSON parsing. BetaMessageStream calls partialParse() on every input_json_delta, which we don&apos;t need since we handle tool input accumulation ourselves.</p>
        </blockquote>
        <p>这坑踩得太真实了。SDK 的包装会在每一个 input_json_delta 分片到达时都跑一遍 partial JSON 解析，一旦工具入参很大（比如写一个大文件），性能直接掉成 O(n²)。既然 Claude Code 自己会攒工具参数，干脆直接吃原始流。万一流式挂了，第 709、864 行还备着非流式回退 queryModelWithoutStreaming。</p>
        <p>流上面还拴了一条看门狗：超过 90 秒没收到新 chunk 就主动掐断。因为 SDK 的请求超时只管得了最初那次 fetch()，流式 body 传输中途如果连接悄悄死了，会话就会卡死在那儿一动不动。这 90 秒可以用环境变量 CLAUDE_STREAM_IDLE_TIMEOUT_MS 自己改。</p>
        <p>那每次发给模型的上下文，究竟是由哪几块拼起来的？其实就三块：</p>
        <p>第一块是 system prompt，由 fetchSystemPromptParts 攒起来（QueryEngine.ts 第 284 行起），再由 asSystemPrompt 定稿：有自定义提示词就顶掉默认的，再拼上记忆机制提示词，最后贴上追加提示词。第二块是 system context，由 appendSystemContext（src/utils/api.ts 第 437 行）按 key: value 格式接在 system prompt 屁股后面。第三块是 user context，由 prependUserContext 塞成一条 isMeta 用户消息顶在前面，开头带着 system-reminder，意思是提醒模型「答问题时可以把下面这些环境信息用上」。三块拼齐，才算喂给模型的一顿完整饭菜。</p>
        <p>顺带一提，这一轮到底用哪个模型，是由 getRuntimeMainLoopModel 现场算的（query.ts 第 573 行）。比如 plan 模式下，要是最近一条助手消息超过 200k token，它就会中途换模型。模型不是开机定死一次就不管了，而是每转一圈重新掂量一次。</p>
        <h2 id="session">六、落盘、恢复与四层压缩漏斗</h2>
        <p>聊完怎么转，再看看对话怎么存盘、怎么续命。</p>
        <p>所有会话都按 JSONL 格式写在 ~/.claude/projects/&lt;项目目录&gt;/&lt;sessionId&gt;.jsonl 里，落盘入口是 recordTranscript（src/utils/sessionStorage.ts 第 1408 行）。有意思的是读盘设了道 50MB 的硬顶（MAX_TRANSCRIPT_READ_BYTES）。注释解释得很现实：重度会话的 JSONL 文件真能涨到几个 GB，调用方如果傻傻全读进内存，直接 OOM 崩给你看，超线就干脆放弃。</p>
        <p>恢复历史会话分两条岔路。--continue 省心，直接调 loadConversationForResume(undefined)，过一遍 processResumedConversation 就送进 launchRepl。--resume 则先拿参数当文件路径试着读（src/main.tsx 第 3634 行），撞上文件不存在（ENOENT）再改按 session ID 找。两条路殊途同归，最后都汇进同一个还原函数。</p>
        <p>接下来这块，是我觉得整包源码里工程味最浓的设计之一：<strong>四层上下文压缩</strong>。</p>
        <p>每轮 queryLoop 开跑前，消息数组都要先过四道筛子：边界裁剪（getMessagesAfterCompactBoundary，第 365 行）→ microcompact（第 414 行）→ context collapse（第 433 行）→ autocompact（第 454 行）。</p>
        <p>自动压缩什么时候触发？不是拍脑袋定的死数，是一套公式：<strong>有效上下文窗口减去 13,000 token</strong>。有效窗口怎么算？模型总窗口减去 min(最大输出 token, 20,000)。默认总窗口是 200,000，支持 1M 上下文的模型（claude-sonnet-4 和 opus-4-6）能撑到 1,000,000。警告和错误阈值各再往回扣 20,000，手动 /compact 留的缓冲是 3,000。要是自动压缩连着失败 3 次，直接熔断不试了；不想让它管的话，DISABLE_COMPACT 和 DISABLE_AUTO_COMPACT 两个环境变量能分别关掉手动和自动压缩。</p>
        <pre><code>{`// src/services/compact/autoCompact.ts:33-89 —— 阈值公式
export function getEffectiveContextWindowSize(model: string): number {
  const reservedTokensForSummary = Math.min(
    getMaxOutputTokensForModel(model),
    MAX_OUTPUT_TOKENS_FOR_SUMMARY,
  )
  ...
}
export const AUTOCOMPACT_BUFFER_TOKENS = 13_000
export const WARNING_THRESHOLD_BUFFER_TOKENS = 20_000
export const ERROR_THRESHOLD_BUFFER_TOKENS = 20_000
export const MANUAL_COMPACT_BUFFER_TOKENS = 3_000`}</code></pre>
        <p>压缩完，旧消息也不是凭空蒸发，而是换成了顺序写死的一组新消息（src/services/compact/compact.ts 第 330 行，buildPostCompactMessages）：边界标记 → 摘要消息 → 保留消息 → 附件 → Hook 结果。注释专门强调过，把顺序钉死是为了让所有压缩路径产出一致。压完先把这批消息 yield 出去，再接着跑本轮查询。手动敲 /compact（src/commands/compact/index.ts）也是类似套路：先跑一遍 microcompact 挤水分，再调 compactConversation() 让模型总结前文，开了 DISABLE_COMPACT 就直接禁用这条命令。</p>
        <h2 id="models">七、这轮到底叫谁来答：模型选择</h2>
        <p>模型 ID 常量列在 src/constants/prompts.ts 第 118 行起：Opus 4.6、Sonnet 4.6、Haiku 4.5。但默认给你派谁上场，是分「出身」的——src/utils/model/model.ts 第 178 行写得明明白白：内部 ant 员工默认拿 Opus 1M（或者 flag 配的 defaultModel）；Max 和 Team Premium 付费档默认 Opus；其余人默认 Sonnet 4.6。</p>
        <pre><code>{`// src/utils/model/model.ts:178-200 —— 默认模型分等级
export function getDefaultMainLoopModelSetting(): ModelName | ModelAlias {
  // Ants default to defaultModel from flag config, or Opus 1M if not configured
  if (process.env.USER_TYPE === 'ant') {
    return (
      getAntModelOverrideConfig()?.defaultModel ??
      getDefaultOpusModel() + '[1m]'
    )
  }
  // Max users get Opus as default
  if (isMaxSubscriber()) {
    return getDefaultOpusModel() + (isOpus1mMergeEnabled() ? '[1m]' : '')
  }
  // Team Premium gets Opus (same as Max)
  if (isTeamPremiumSubscriber()) {
    return getDefaultOpusModel() + (isOpus1mMergeEnabled() ? '[1m]' : '')
  }
  // PAYG (1P and 3P), Enterprise, Team Standard, and Pro get Sonnet as default
  return getDefaultSonnetModel()
}`}</code></pre>
        <p>如果同时配了好几个地方，听谁的？同一个文件第 49 行起写了五档优先级：第一档是会话里敲 /model 覆盖，老大；第二档是启动参数 --model；第三档是环境变量 ANTHROPIC_MODEL；第四档是 settings 里的 model；第五档才是上面那套内置默认。--model 定义在 src/main.tsx 第 999 行，偷懒传别名（sonnet、opus）行，写全名（claude-sonnet-4-6）也行。</p>
        <h2 id="design">八、聊完主循环，留下五句话</h2>
        <p>这一章信息量挺大，临走前把最硬核的五点装进口袋就行：</p>
        <ul>
          <li><strong>认的信号只有一个：tool_use 块。</strong>stop_reason 不可靠，流式里只要没冒出工具调用就停。走不走下一步模型说了算，规则只负责收尾和兜底。</li>
          <li><strong>记忆没那么玄乎，就是消息列表。</strong>回答和工具结果一路往尾巴上拼，下一轮全看得见；压缩干的活，就是不让这个数组把窗口撑炸。</li>
          <li><strong>三层套娃，各司其职。</strong>敲回车触发 submitMessage，里面包着 query()，query() 里面才是多轮 Turn 的 while 循环。启动、会话、单轮循环切得清清楚楚。</li>
          <li><strong>大工程的细节都在坑里。</strong>放弃 BetaMessageStream 是为了躲开 O(n²) 的 partial JSON 解析；加 90 秒闲置看门狗是为了补 SDK 超时管不到的流式 body。</li>
          <li><strong>压缩是四层漏斗，不是一刀切。</strong>边界裁剪、microcompact、context collapse、autocompact 逐级收紧，阈值靠公式算，压完后的消息顺序也是锁死的。</li>
        </ul>
        <p>心脏看明白了，实战上手的最后一步 P04，咱们聊点更实在的：接下来沿着哪几条线继续挖最值，以及读这份源码绝不能碰的三条红线。</p>
      </React.Fragment>
    ),
  },
  {
    id: 'm08',
    code: 'M08',
    track: 'internals',
    title: '工具与权限——模型的手脚怎么被管住',
    words: 3410,
    outline: [
      { id: 'problem', label: '一、先踩掉一个同名大坑' },
      { id: 'interface', label: '二、工具长什么样：Tool 接口' },
      { id: 'registry', label: '三、注册表：工具集是现场算出来的' },
      { id: 'four-tools', label: '四、四个核心工具拆开细看' },
      { id: 'hooks', label: '五、Hooks：27 个生命周期事件' },
      { id: 'permissions', label: '六、权限：五种模式与五步审批流水线' },
      { id: 'details', label: '七、藏在边角里的五个狠细节' },
      { id: 'design', label: '八、把缰绳的设计收一收' },
    ],
    body: (
      <React.Fragment>
        <h2 id="problem">一、先踩掉一个同名大坑</h2>
        <p>如果说 queryLoop 是 Agent 的大脑，那工具就是它的手脚，权限和 Hooks 就是拴在手脚上的缰绳。</p>
        <p>模型能摸到哪些工具、传参怎么验、动手之前要不要弹窗问你——这一章把整条链拆到底。不过动刀之前，我先替你排个雷，这个坑我刚开始翻代码的时候差点就一脚踩进去：</p>
        <p>src/hooks/ 不是生命周期 Hooks 系统！它里面那 85 个顶层条目，全都是终端 UI 用的 React Hooks。真正管工具执行前后拦截的生命周期 Hooks，藏在 src/utils/hooks.ts 里，一个整整 5,022 行的大块头。名字长得一模一样，干的事风马牛不相及，先把这俩分家，后面就不容易看串行。</p>
        <h2 id="interface">二、工具长什么样：Tool 接口</h2>
        <p>所有工具无论干啥，都得套进 src/Tool.ts 第 362 行起的同一个接口里。挑几个最关键的字段看看：</p>
        <p>name 是工具名；description() 动态生成给模型看的短说明；prompt() 则是长篇大论的系统提示；inputSchema 是 zod schema，入参合不合法全靠它把关；call() 是真正挽起袖子干活的函数；isEnabled() 决定此刻能不能露面；isReadOnly() 判断这次调用是不是只读；isDestructive?() 标记会不会干出删除、覆盖、发送这种覆水难收的事；还有个很实用的 maxResultSizeChars，决定结果撑到多大就得先落盘。</p>
        <pre><code>{`// src/Tool.ts:362-410 —— 工具接口核心字段（节选）
export type Tool<
  Input extends AnyObject = AnyObject,
  Output = unknown,
  P extends ToolProgressData = ToolProgressData,
> = {
  call(
    args: z.infer<Input>,
    context: ToolUseContext,
    canUseTool: CanUseToolFn,
    parentMessage: AssistantMessage,
    onProgress?: ToolCallProgress<P>,
  ): Promise<ToolResult<Output>>
  description(
    input: z.infer<Input>,
    options: {
      isNonInteractiveSession: boolean
      toolPermissionContext: ToolPermissionContext
      tools: Tools
    },
  ): Promise<string>
  readonly inputSchema: Input
  isEnabled(): boolean
  isReadOnly(input: z.infer<Input>): boolean
  /** Defaults to false. Only set when the tool performs irreversible operations (delete, overwrite, send). */
  isDestructive?(input: z.infer<Input>): boolean`}</code></pre>
        <p>构造工具走第 748 行起的 buildTool()，注释挺骄傲地写着能实现「0-error typecheck across all 60+ tools」。每个工具目录下几乎都有自己的 prompt.ts，比如 Bash 的长篇使用规范就写在 src/tools/BashTool/prompt.ts 的 getSimplePrompt() 里，连超时数字都是动态拼进提示词的。</p>
        <p>这里得单独夸一下 maxResultSizeChars（src/Tool.ts 第 463 行）。工具输出一超线，Claude Code 不会硬塞进对话撑爆上下文，而是由 persistToolResult 写进会话目录的 tool-results/&lt;toolUseId&gt;.txt 或 .json，只给模型发一段 2,000 字节的预览加文件路径，想看全貌就自己用 Read 翻。有意思的是各家上限不同：Bash 是 30,000，Agent 和 MCP 是 100,000，而 Read 干脆设成了 Infinity。为什么？注释一句点破：如果 Read 的结果也落盘，模型再去 Read 落盘的文件，不就成「Read → 写文件 → Read」的套娃死循环了吗？工具自己带限额就够了。</p>
        <h2 id="registry">三、注册表：工具集是现场算出来的</h2>
        <p>工具总花名册在 src/tools.ts，第 184 行起的 getAllBaseTools() 自称「全部内置工具的唯一事实来源」。往下接两步：getTools(permissionContext) 负责按模式和 deny 规则筛一遍，assembleToolPool() 再把 MCP 工具并进来、按名去重，同名时内置工具说了算。</p>
        <p>但别以为花名册是张死表——同一份源码，你是内部 ant 还是外部用户、feature() 开关开没开、环境变量怎么设，最后端到模型面前的工具清单完全不同。翻源码就能抓到三处铁证：</p>
        <p>第一，src/tools.ts 里挂着 5 个工具目录，你在还原仓库里根本搜不到实体：SuggestBackgroundPRTool、PushNotificationTool、SubscribePRTool、CtxInspectTool、ListPeersTool。因为它们用的是 feature(...) ? require(...) : null，外部打包时直接被死代码消除砍掉了。第二，像 ConfigTool、TungstenTool、REPLTool 这些 ant 专属工具，全都锁在 process.env.USER_TYPE === &apos;ant&apos; 的条件下面。第三，如果构建产物里嵌了高速搜索工具，连 Glob 和 Grep 都不要了——注释说得很酷，ant 原生构建把 bfs/ugrep 直接塞进了 bun 二进制里，shell 里的 find/grep 会 alias 过去，专门弄俩搜索工具反而多余。</p>
        <p>算下来，不管什么身份、什么开关都稳稳常驻的内置工具，其实只有 21 个。要是开了 CLAUDE_CODE_SIMPLE=1，更是瘦身到只剩 Bash、FileRead、FileEdit 三件套；Coordinator 模式下再额外配齐 AgentTool、TaskStopTool、SendMessageTool。</p>
        <pre><code>{`// src/tools.ts:188-201 —— 条件编译的两个例子
    // Ant-native builds have bfs/ugrep embedded in the bun binary (same ARGV0
    // trick as ripgrep). When available, find/grep in Claude's shell are aliased
    // to these fast tools, so the dedicated Glob/Grep tools are unnecessary.
    ...(hasEmbeddedSearchTools() ? [] : [GlobTool, GrepTool]),
    ...
    ...(process.env.USER_TYPE === 'ant' ? [ConfigTool] : []),
    ...(process.env.USER_TYPE === 'ant' ? [TungstenTool] : []),`}</code></pre>
        <p>再看一个容易一扫而过、但其实很见功力的细节：assembleToolPool() 会把内置工具排前面、MCP 工具排后面，各自排好序再拼一块，绝不混在一起按字母排。为啥这么讲究？为了保住提示缓存（Prompt Cache）！全局缓存断点插在最后一个内置工具后面，如果混排，哪怕新挂一个 MCP 工具插进了内置工具中间，后面整段缓存键瞬间全废。工具排序都不是随手写的，全是在给缓存命中率抠钱。</p>
        <h2 id="four-tools">四、四个核心工具拆开细看</h2>
        <p>五十多个工具不可能挨个念，挑出四个最有代表性的拆开看，基本就把这套工具体系的脾气摸透了。</p>
        <p><strong>Bash。</strong>默认超时 2 分钟，最高 10 分钟（src/utils/timeouts.ts），都能用环境变量调。带 run_in_background 就进后台任务系统，输出落盘、跑完发通知。助手模式下更果断：阻塞命令扛过 15 秒自动转后台（BashTool.tsx 第 56 行，ASSISTANT_BLOCKING_BUDGET_MS = 15_000）。像 sleep 这种干等的命令会被直接拦下，劝你换 run_in_background 或 Monitor 工具，实在要等也别超过 2 秒。命令是不是只读由 checkReadOnlyConstraints 判，只有 isReadOnly 为真才够格免审批。权限入口在 src/tools/BashTool/bashPermissions.ts 第 1663 行的 bashToolHasPermission()，旁边还放着管沙箱的 shouldUseSandbox.ts（具体触发条件我没细读，附录标了未核实）。</p>
        <p><strong>文件读写。</strong>Read 默认最多吐 25,000 token、单文件大小上限 0.25MB，超标就报错让你用 offset/limit 分段看，图片则另走 imageProcessor.ts。Edit 很倔：old_string 在文件里必须恰好只出现一次，撞了多处就拒绝，让你加长上下文或显式传 replace_all: true；old_string 跟 new_string 一模一样也直接打回。</p>
        <p>三件套里最讲究的是 Write，它死磕「先读后写」：目标文件明明存在却没读过，拒（errorCode 2）；读完之后文件被外部改过、mtime 变了，照样拒（errorCode 3）。更贴心的是，每次动笔前它都会先调 fileHistoryTrackEdit 做一次按内容哈希去重的 v1 备份，而且备份动作排在 staleness 检查前面——注释写得特别实在：就算检查没过，最多多留一份没用的备份，总比把状态搞坏强。</p>
        <pre><code>{`// src/tools/FileWriteTool/FileWriteTool.ts:196-216 —— 先读后写校验
    const readTimestamp = toolUseContext.readFileState.get(fullFilePath)
    if (!readTimestamp || readTimestamp.isPartialView) {
      return {
        result: false,
        message:
          'File has not been read yet. Read it first before writing to it.',
        errorCode: 2,
      }
    }
    const lastWriteTime = Math.floor(fileMtimeMs)
    if (lastWriteTime > readTimestamp.timestamp) {
      return {
        result: false,
        message:
          'File has been modified since read, either by the user or by a linter. Read it again before attempting to write it.',
        errorCode: 3,
      }
    }`}</code></pre>
        <p><strong>Agent / Task。</strong>走进 AgentTool 的 call()，先看是不是在拉「团队队友」：只要传了 team_name 和 name，就调 spawnTeammate() 原地起队友，返回 status: &apos;teammate_spawned&apos;。否则走正常的异步生成器 runAgent()（src/tools/AgentTool/runAgent.ts 第 248 行）。这块有四个细节特别值得记：第一，子代理拿到的是调用方提前算好的独立工具池 availableTools，既防循环依赖，又确保父级的 allow 规则不会悄悄漏下去——只要显式传了 allowedTools，就会整包替换掉原来的 allow 规则。第二，同步等结果行，传 run_in_background: true 放后台也行，后面拿 TaskOutputTool 读输出（虽然这工具在 description() 里自己标了 [Deprecated]，劝你直接 Read 任务输出文件）。第三，同步跑的时候拿 Promise.race 让「下一条消息」和「转后台信号」赛跑，耗久了就在界面上弹后台提示。第四，严防套娃爆炸：队友不能再派队友（注释一句「the team roster is flat」），fork 出来的子代理也不能再 fork，靠 querySource 检查加消息扫描双保险。子代理还能单独指定权限模式，比如只给 plan。</p>
        <p><strong>MCP 工具。</strong>翻开 src/tools/MCPTool/MCPTool.ts 你会发现它就是个空壳模板，name 写着 mcp，call() 返回空串，注释指路「Overridden in mcpClient.ts」。真正的变身发生在 src/services/mcp/client.ts 第 1744 行的 fetchToolsForClient()：连上每个 server 后调 tools/list，把外部工具一个个翻译成内置 Tool 对象，名字统一拼成 mcp__&lt;server&gt;__&lt;tool&gt;（除非在 SDK 模式且开了 CLAUDE_AGENT_SDK_MCP_NO_PREFIX）。描述太长就截断贴上 … [truncated]；能不能并行、是不是只读、有没有破坏性，全从 MCP 自带的 annotations（readOnlyHint、destructiveHint、openWorldHint）抄过来；真正执行走 callMCPToolWithUrlElicitationRetry，带 abort 信号，遇到失败会话最多重试 1 次。</p>
        <h2 id="hooks">五、Hooks：27 个生命周期事件</h2>
        <p>回到开头排过的那个雷。生命周期 Hooks 住在 src/utils/hooks.ts（5,022 行），配置管理归 src/utils/hooks/hooksConfigManager.ts 和 hooksSettings.ts，事件类型写在 src/entrypoints/sdk/coreSchemas.ts 和 coreTypes.ts 里。我两头核了一遍，不多不少正好 27 个事件，两边一字不差：</p>
        <p>PreToolUse、PostToolUse、PostToolUseFailure、Notification、UserPromptSubmit、SessionStart、SessionEnd、Stop、StopFailure、SubagentStart、SubagentStop、PreCompact、PostCompact、PermissionRequest、PermissionDenied、Setup、TeammateIdle、TaskCreated、TaskCompleted、Elicitation、ElicitationResult、ConfigChange、WorktreeCreate、WorktreeRemove、InstructionsLoaded、CwdChanged、FileChanged。</p>
        <p>怎么配？写在 settings.json 的 hooks 字段里，对应 src/schemas/hooks.ts 第 211 行的 HooksSchema：事件名映射到 matcher 数组，每个 matcher 长成 {'{'} matcher（可选，用来按工具名过滤，比如 Write）、hooks（HookCommand 数组） {'}'}。来源按优先级一层层叠：用户、项目、本地、策略 settings，再加上插件 hook、会话 hook、内置 hook。</p>
        <p>每条 Hook 命令按 type 分四种形态：command（跑 shell 命令）、prompt（发给模型）、agent（拉子代理）、http（发 HTTP 请求）。最常用的 command 类型带四个字段：command、shell（默认 bash，PowerShell 环境会起 pwsh -NoProfile -NonInteractive）、timeout（秒）、if（条件）。跑的时候直接 spawn 子进程，把输入 JSON 灌进 stdin（src/utils/hooks.ts 第 1006 行，child.stdin.write(jsonInput + &apos;\n&apos;)），再把 stdout 当 JSON 读回来。所有事件公共的 stdin 字段有 session_id、transcript_path、cwd，视情况带上 permission_mode、agent_id、agent_type；到了 PreToolUse 还会额外塞进 hook_event_name、tool_name、tool_input、tool_use_id 四个字段。</p>
        <p>超时分三档：默认 TOOL_HOOK_EXECUTION_TIMEOUT_MS 宽容到 10 分钟；单条 hook 可以自己写 timeout（单位秒）；唯独 SessionEnd 催得紧，默认只有 1,500 毫秒，真不够用得靠 CLAUDE_CODE_SESSIONEND_HOOKS_TIMEOUT_MS 调。</p>
        <p>退出码的规矩一定要记牢。按 hooksConfigManager.ts 第 33 行在 PreToolUse 里的定义：返回 0，风平浪静，stdout/stderr 都不展示；返回 2，直接把 stderr 甩给模型看，并且拦下这次工具调用；其他非零码，只把输出给用户瞧一眼，工具照跑不误。换到 Stop 事件，返回 2 变成「把 stderr 给模型并强行续上对话」；换到 UserPromptSubmit，返回 2 是「直接拦下、擦掉原 prompt、只把 stderr 甩给用户」。不仅如此，Hook 返回的 JSON 里还能直接用 decision（approve 或 block）、hookSpecificOutput.permissionDecision（allow、deny、ask，仅 PreToolUse）改判权限，甚至能用 hookSpecificOutput.updatedInput 偷偷把模型传进来的参数改写掉。</p>
        <h2 id="permissions">六、权限：五种模式与五步审批流水线</h2>
        <p>终于聊到最硬的缰绳——权限。</p>
        <p>对外的权限模式有 5 种（src/types/permissions.ts 第 15 行）：acceptEdits、bypassPermissions、default、dontAsk、plan。内部还藏着两种：auto（得开 TRANSCRIPT_CLASSIFIER 开关）和 bubble。平时存在 settings.json 的 permissions.defaultMode 里，启动时也能拿 --permission-mode 盖掉。</p>
        <p>细粒度规则写在 settings.json 的 permissions 段，PermissionsSchema 给了 allow、deny、ask 三个数组，里面填 Bash(npm test)、Edit、mcp__server 这种规则，外加 defaultMode、disableBypassPermissionsMode（锁死 bypass）和 additionalDirectories。最终裁决就三态：allow、deny、ask。来源优先级从高到低覆盖：userSettings、projectSettings、localSettings、flagSettings、policySettings、cliArg 等。</p>
        <p>一次工具调用真要落地，得先过 src/services/tools/toolExecution.ts 第 599 行起的 checkPermissionsAndCallTool，整整五步流水线：</p>
        <p>第一步，zod 验入参格式；第二步，走各工具自己的 validateInput 业务自检；第三步，遇到 Bash 就抢跑——提前把 allow 分类器检查发出去，让它跟 pre-tool hooks、deny/ask 分类器、权限弹窗准备并行跑，省时间；第四步，跑 runPreToolUseHooks，Hook 到这步还能临门一脚改判定、甚至改参数；第五步，canUseTool 下最终判决，判 ask 就弹窗问人。如果是 auto 模式，canUseTool 还会等分类器（side_query）的结果回来再拍板。</p>
        <pre><code>{`// src/services/tools/toolExecution.ts:731-735 —— 投机分类器
  // Speculatively start the bash allow classifier check early so it runs in
  // parallel with pre-tool hooks, deny/ask classifiers, and permission dialog
  // setup. The UI indicator (setClassifierChecking) is NOT set here — it's
  // set in interactiveHandler.ts only when the permission check returns 'ask'
  // with a pendingClassifierCheck. This avoids flashing "classifier running"
  // for commands that auto-allow via prefix rules.`}</code></pre>
        <p>这里面有个特别干净的设计：<strong>deny 规则是在模型看见工具之前就生效的</strong>。src/tools.ts 第 259 行的 filterToolsByDenyRules 注释写得很明白，像 mcp__server 这种前缀 deny，会在组装工具池时直接把整个 server 的工具全剥干净，不光调用时拦，干脆连菜单都不让模型看见。</p>
        <p>至于大家熟悉的 --dangerously-skip-permissions（src/main.tsx 第 982 行），官方描述透着股求生欲：「Bypass all permission checks. Recommended only for sandboxes with no internet access.」旁边还配了个 --allow-dangerously-skip-permissions，只允许切过去、不默认开。如果你启动时压根没带这个 flag，半路想切到 bypassPermissions 会直接撞报错（print.ts 第 4595 行）。更绝的是还有个远程总闸——src/utils/permissions/bypassPermissionsKillswitch.ts，真出事了 Anthropic 能在服务端一把掐掉你的 bypass。</p>
        <h2 id="details">七、藏在边角里的五个狠细节</h2>
        <p>主干拆完，翻边角料的时候我还捡到五个特别见功力的工程细节，顺手摆出来：</p>
        <p><strong>流式并行执行。</strong>StreamingToolExecutor 的类注释写明：不用傻等模型整段话吐完，工具调用只要流式到了就能开跑；并发安全的工具放开并行，不安全的必须独占；最后再按工具到达的顺序把结果缓冲排好队交回去。另外挂了子级 AbortController——同一批里的某个 Bash 一报错，兄弟子进程立刻被干掉，不白烧机器。要是模型幻觉出一个不存在的工具名，直接回 &lt;tool_use_error&gt;Error: No such tool available: 名字&lt;/tool_use_error&gt;。</p>
        <p><strong>把错误装进信封喂给模型。</strong>zod 校验不过、或者工具自己的 validateInput 报错，都不会把程序直接崩掉，而是包成带 is_error: true 的 &lt;tool_use_error&gt;...&lt;/tool_use_error&gt; 退回给模型，让它自己反省重调。前面 FileWrite 的「未读先写」（errorCode 2）和「读后被改」（errorCode 3），走的就是这套路子。</p>
        <p><strong>防注入的纵深防御。</strong>toolExecution.ts 第 753 行起有个细节看得我很乐：_simulatedSedEdit 是权限系统在用户点头后才能塞进去的内部字段。要是模型自己耍小聪明在入参里偷偷传了这个字段，代码会直接把它剥掉——注释称之为 defense-in-depth，哪怕 zod 的 strictObject 理论上早该拦住，也绝不多信一步。MCP 工具的 searchHint 也会把所有空白折叠掉，因为 _meta 是外部 MCP server 随便填的，万一混进一个换行符，就能在延迟工具列表里伪造出一行假工具。</p>
        <p><strong>干到一半用户插嘴怎么办。</strong>Tool 接口有个 interruptBehavior()，返回 cancel 还是 block：cancel 是立刻掐掉当前工具、结果不要了；block 是把手头活干完，新消息先排队，不实现就默认 block。Bash、Agent、FileEdit 都没重写它，全都是默认 block。</p>
        <p><strong>延迟加载。</strong>工具多了光说明书就能吃掉半个上下文，所以接口里有 shouldDefer（调用前得先走 ToolSearch 捞出来）和 alwaysLoad（MCP 工具靠 _meta[&apos;anthropic/alwaysLoad&apos;] 声明首轮必须露脸）。getAllBaseTools 结尾的注释提到，只要工具搜索「可能启用」，ToolSearchTool 就会乐观地塞进列表，到底延不延迟，留到发请求那一刻再定。</p>
        <h2 id="design">八、把缰绳的设计收一收</h2>
        <p>拆完这一整章，你会发现给模型套缰绳绝不是加几个 if 弹窗那么简单，背后其实压着五条很清醒的原则：</p>
        <ul>
          <li><strong>注册即策略。</strong>工具列表不是静态数组，是 getAllBaseTools() 按 feature 开关、USER_TYPE 和环境变量现场算出来的，不同身份看到的工具箱天然不同。</li>
          <li><strong>看不见比拦下来更省心。</strong>deny 在组装工具池时就剥掉了，模型压根不知道有这把刀，也就不会伸手去拿。</li>
          <li><strong>审批是五步流水线。</strong>入参校验、工具自检、投机分类器、PreToolUse hooks、canUseTool 终裁环环相扣，Hook 甚至能在半路改判定、改入参。</li>
          <li><strong>报错首先是给模型看的。</strong>校验失败不炸进程，包成 &lt;tool_use_error&gt; 递回去让模型自纠；写文件先备份再做 staleness 检查，宁可多留一份废备份，绝不弄脏现场。</li>
          <li><strong>顺序和并发全算过账。</strong>按到达顺序吐结果、并发安全逐个判、内置工具排在 MCP 前面保提示缓存、Bash 翻车顺带清掉兄弟进程——没一处是拍脑袋写出来的。</li>
        </ul>
      </React.Fragment>
    ),
  },
  {
    id: 'm07',
    code: 'M07',
    track: 'internals',
    title: '三层门控——门控清单才重要',
    words: 1420,
    outline: [
      { id: 'intro', label: '一、功能清单不重要，门控清单才重要' },
      { id: 'layer1', label: '二、第一层：编译时就把代码砍干净' },
      { id: 'layer2', label: '三、第二层：USER_TYPE 一刀切出两个世界' },
      { id: 'layer3', label: '四、第三层：不发版也能开关的远程总闸' },
      { id: 'design', label: '五、把这三道闸合起来看' },
    ],
    body: (
      <React.Fragment>
        <h2 id="intro">一、功能清单不重要，门控清单才重要</h2>
        <p>如果你顺着前面的章节一路翻下来，大概率会发现一个反复出现的台词：这功能代码都在，但你能不能用上，得看门控。</p>
        <p>Anthropic 管一个功能到底让不让你看见，用的不是一把锁，而是三道闸：</p>
        <pre><code>{`┌─────────────────────────────────────────────────┐
│  第一层：编译时开关 feature()                      │
│  代码包含 or 移除（Dead Code Elimination）          │
├─────────────────────────────────────────────────┤
│  第二层：运行时 USER_TYPE                          │
│  'ant'（内部）vs 'external'（外部）                 │
├─────────────────────────────────────────────────┤
│  第三层：GrowthBook 远程 A/B 测试                   │
│  tengu_ 前缀的远程开关，动态控制                     │
└─────────────────────────────────────────────────┘`}</code></pre>
        <p>三层不是并排的，是个逐级收窄的漏斗。编译时先砍掉一批，运行时按身份再锁死一批，最后远程开关还能随时把放出去的再收回一批。</p>
        <p>所以别怀疑自己的错觉——你装在电脑上的那份 Claude Code，和 Anthropic 员工自己电脑上跑的那份，从源码层面就不是同一个东西。这一章咱们一层一层拆，每层都拿源码当证据。</p>
        <h2 id="layer1">二、第一层：编译时就把代码砍干净</h2>
        <p>第一道闸是最狠的。feature() 来自 bun:bundle，构建打包的那一刻就决定一段代码配不配进产物，没选中的直接被死代码消除（Dead Code Elimination）连根拔起。像 BUDDY、KAIROS、ULTRAPLAN、COORDINATOR_MODE、BRIDGE_MODE、VOICE_MODE，全卡在这第一关。README 列了大约 50 个核心开关，我全仓 grep 出来其实有 89 个，多出来的多半是底层基础设施开关。</p>
        <p>这层为什么最狠？因为代码压根没进发布包，你哪怕把二进制翻个底朝天也找不着，连逆向的机会都不给。</p>
        <p>去工具注册表瞄一眼最直观。src/tools.ts 里挂着 5 个工具目录，在还原仓库里根本不存在：SuggestBackgroundPRTool、PushNotificationTool、SubscribePRTool、CtxInspectTool、ListPeersTool。写法清一色是 feature(...) ? require(...) : null——开关一关，打包器直接把 require 分支剃掉，整个目录连门都没进。src/tools.ts 第 15 行的 REPLTool 也是同一套手法：</p>
        <pre><code>{`// src/tools.ts:15-19 —— 条件 require，开关关着就被死代码消除
const REPLTool =
  process.env.USER_TYPE === 'ant'
    ? require('./tools/REPLTool/REPLTool.js').REPLTool
    : null`}</code></pre>
        <p>眼尖的话你可能注意到了，这行判断的是 USER_TYPE，不是 feature()。第一层和第二层经常揉在一块写，读的时候脑子得清醒：feature() 管的是「代码进不进包」，USER_TYPE 管的是「代码就算进了包，运行时让不让你走」。很多时候代码明晃晃躺在产物里，可只要 USER_TYPE 是 external，那条路永远走不进去。</p>
        <h2 id="layer2">三、第二层：USER_TYPE 一刀切出两个世界</h2>
        <p>翻遍源码，process.env.USER_TYPE === &apos;ant&apos; 这句判断像路标一样到处都是，粗算有 200 多处。</p>
        <p>ant 是 Anthropic 内部员工，全功能解锁，连 GrowthBook 远程配置都是每 20 分钟刷新一次；external 就是我们普通外部用户，拿到的裁剪版，GrowthBook 6 小时才刷一次。连默认模型都按身份排座次：ant 用户默认 Opus 1M，Max 和 Team Premium 用户默认 Opus，其余默认 Sonnet 4.6（P03 第七节刚看过源码）。</p>
        <p>第二层最极端、也最让人哭笑不得的例子，在 src/commands/ultraplan.tsx 里：isEnabled: () =&gt; &quot;external&quot; === &apos;ant&apos;。编译替换完直接落成了一个恒为 false 的字面量比较——代码就在你硬盘上，门从里面反锁得死死的。工具注册表里的 ConfigTool 和 TungstenTool 也一样，只在 process.env.USER_TYPE === &apos;ant&apos; 时才进列表（src/tools.ts 第 199 行起）。</p>
        <p>而且注意刚才那个刷新频率差：内部 20 分钟，外部 6 小时。同一个远程开关推上去，内部员工喝杯咖啡的工夫就切过来了，外部用户最长得等小半天。连开关生效的时差都是分层的。</p>
        <h2 id="layer3">四、第三层：不发版也能开关的远程总闸</h2>
        <p>过了前两关，还有第三道活闸——GrowthBook 上那一串带 tengu_ 前缀的远程开关。服务端动动鼠标就能改，根本不用发新版本。</p>
        <p>几个主角的开关名都在源码里露了脸：Kairos 是 tengu_kairos，做梦阈值归 tengu_onyx_plover，Ultraplan 挑哪个模型看 tengu_ultraplan_model，Bridge 看 tengu_ccr_bridge，会话记忆看 tengu_session_memory。对 Anthropic 来说，这层用来做灰度太顺手了；但对咱们读源码的人来说也挺折磨——你在代码里只能看到开关叫啥名字，至于此刻线上是开是关，源码里没答案。</p>
        <p>把三层合起来看，Kairos 的启动检查最有代表性（src/main.tsx 第 1039 行附近，具体激活判断在 1064 行起）：第一层 feature(&apos;KAIROS&apos;) 得开着，用户侧要打开助手模式（旧资料常说看 settings.json 里的 assistant: true，但我在 M03 逐行核对还原树时，实际代码只读了 CLAUDE_CODE_ASSISTANT_MODE 环境变量），工作目录得过信任检查，再过第三层 GrowthBook 的 tengu_kairos，最后才调 setKairosActive(true) 把全局状态拉起来。五道关少一道都不行。CLI 参数 --assistant 倒是可以跳过远程开关检查，那是给 Agent SDK 的 daemon 模式留的后门，但它照样越不过第一层——feature(&apos;KAIROS&apos;) 没编进去，代码压根不在包里。</p>
        <p>权限系统里也能撞见第三层的手笔。bypassPermissions 的 killswitch（src/utils/permissions/bypassPermissionsKillswitch.ts）允许远程一把掐掉 bypass；auto 权限模式也挂在 TRANSCRIPT_CLASSIFIER 开关上。就算二进制已经发到用户机器上，行为的缰绳依然攥在服务端手里。</p>
        <h2 id="design">五、把这三道闸合起来看</h2>
        <p>拆完这一圈，再回头听那句「外部发布版是个阉割版」，你会发现它真不是情绪吐槽，而是字面意义上的工程事实。对我来说，翻这包还原源码最大的收获，就是看透了这三层漏斗：</p>
        <ul>
          <li><strong>门控是漏斗，不是单个开关。</strong>编译时、用户类型、远程配置三层挨个收紧，读任何新功能前，先问清楚它卡在哪一层，再问它开没开。</li>
          <li><strong>第一层最绝，第二层最宽，第三层最活。</strong>编译时剃掉的代码连尸体都不留；USER_TYPE 一刀切出内外两个世界；GrowthBook 则让发出去的程序还能随时远程改脾气。</li>
          <li><strong>锁在哪一层，得一个个核实。</strong>Ultraplan 锁死在第二层恒为 false，Kairos 要闯五关，Bridge 要过三重检查——光看 README 里的功能清单，根本看不出水面下的锁。</li>
        </ul>
      </React.Fragment>
    ),
  },
  {
    id: 'p04',
    code: 'P04',
    track: 'practice',
    title: '收尾——怎么接着挖，以及三条红线',
    words: 1120,
    outline: [
      { id: 'problem', label: '一、坐标立住了，接下来怎么走' },
      { id: 'paths', label: '二、三条最划算的续读路线' },
      { id: 'red-lines', label: '三、三条绝对不能碰的红线' },
      { id: 'checklist', label: '四、临走前装进口袋的五句话' },
    ],
    body: (
      <React.Fragment>
        <h2 id="problem">一、坐标立住了，接下来怎么走</h2>
        <p>走到这儿，实战上手的四章就全部走完了。</p>
        <p>回头看，这套从 dg-ai-notes 借来的读法确实管用：先跑起来见活物，再拉远看全貌，接着死磕一条问答主循环，把大坐标钉死，最后再钻进具体模块里一块块拆。如果你还没读下篇的 M02 到 M08，现在脑子里已经有了骨架；如果你是全书一路顺着读完再回来看这章，那这章干的事也很简单——聊聊你接下来怎么自己往深处挖，以及哪几条红线千万别踩。</p>
        <h2 id="paths">二、三条最划算的续读路线</h2>
        <p><strong>第一条路，照着附录的核对表，自己把仓库克隆下来重新数一遍数。</strong>听着笨，其实是最便宜的读源码入场券。凡是你数出来跟 README 对不上的地方，几乎全是架构藏着门道的入口。比如 tools/ 下 53 个目录、真实工具 51 个、注册表无条件常驻 21 个——三个数往桌上一摆，工具系统的条件编译立马就立起来了。再比如 commands/ 下 102 个条目、87 个子目录、注册表无条件列出 70 个，顺藤摸瓜一查，命令的动态加载机制就全明白了。</p>
        <p><strong>第二条路，挑一个最勾你好奇心的隐藏功能，顺着它的开关一条线追到底。</strong>别贪多，泛泛翻十个目录不如把一条线打穿：从 feature() 的调用点出发，摸到命令注册表，再进具体实现文件，最后对上 GrowthBook 开关名。想看点轻松的就追 Buddy：查 feature(BUDDY) 在哪、/buddy 在 src/commands/ 里怎么挂、src/buddy/ 那 6 个文件各干啥、盐值 friend-2026-401 藏在哪一行。想看硬核工程就追 Bridge：把 feature(BRIDGE_MODE)、USER_TYPE、tengu_ccr_bridge 三重关卡和 src/bridge/ 的 33 个文件走一遍。只要亲手打通一条线，三层门控就不再是纸面上的框图。</p>
        <p><strong>第三条路，把这本小书和 dg-ai-notes 的 Pi 精读篇摆在一起对照着读。</strong>一边是 MIT 开源的教学级 SDK，讲的是「理想状态下该怎么设计」；一边是还原出来的商业产品，展露的是「真扛生产流量时到底怎么妥协」。一对照，工程取舍全现形了。比如 Pi 的 Agent Loop 放心地拿 stopReason 当唯一信号灯，而 Claude Code 在 queryLoop 注释里明说 stop_reason === &apos;tool_use&apos; 靠不住，只认流式里的 tool_use 块；再比如 Pi 讲工具只分「说明书、干活、框架兜底」，Claude Code 的 Tool 接口却长出了 isReadOnly、isDestructive、maxResultSizeChars 这一堆被真实业务逼出来的字段。两边对着翻，收获比单读任何一边都翻倍。</p>
        <h2 id="red-lines">三、三条绝对不能碰的红线</h2>
        <p>聊完怎么玩，得把规矩也说明白，三条底线绝不能含糊。</p>
        <p><strong>第一，别把还原仓库当成官方版来日常用。</strong>999.0.0-restored 的意思就是「不存在这个官方版本」，没测试套件，没发布流程，git 里只有一条 first commit，真出了问题没人给你兜底。</p>
        <p><strong>第二，绝不商用。</strong>源码版权清清楚楚归 Anthropic，仓库 README 也白纸黑字写着仅限技术研究与学习。那些被三层门控锁着的功能，锁本身就是产品设计的一部分，不是待修复的 bug。</p>
        <p><strong>第三，别指望改两行就把隐藏功能全跑通。</strong>Buddy、Kairos、Ultraplan、Bridge 这些模块，编译开关、用户类型、远程开关三层里至少锁了一层，甚至有些后端服务和缺失文件压根不在本地树里。Ultraplan 那句恒为 false 的 isEnabled 就是最直白的提醒：拿来学架构设计可以，想着魔改打包发出去不行。</p>
        <h2 id="checklist">四、临走前装进口袋的五句话</h2>
        <p>如果合上书之后，你只打算记住五句话，我建议留这五句。每一句在附录的源码对照表里都能查到精确行号：</p>
        <ul>
          <li>一次问答的核心就是 queryLoop() 的 while (true)，唯一认的续跑信号是流式返回里的 tool_use 块。</li>
          <li>Agent 的记忆就是消息数组本身，压缩是一套按公式算阈值的四层漏斗。</li>
          <li>工具清单不是写死的，是在 feature 开关、USER_TYPE 和环境变量三个维度上现场算出来的。</li>
          <li>deny 规则在模型看见工具前就把它抹掉了，权限审批是一条五步流水线。</li>
          <li>三层门控是个逐级收紧的漏斗，看懂商业 Agent，门控清单比功能清单更重要。</li>
        </ul>
        <blockquote>
          <p>功能清单不重要，门控清单才重要。外部版是个阉割版，这句话不是修辞，是字面意思。</p>
        </blockquote>
      </React.Fragment>
    ),
  },
  {
    id: 'm02',
    code: 'M02',
    track: 'internals',
    title: '电子宠物——终端里的拓麻歌子',
    words: 2030,
    outline: [
      { id: 'intro', label: '一、先拆掉一个预期：它不是养成游戏' },
      { id: 'soul-bones', label: '二、灵魂存盘，骨架现算' },
      { id: 'generation', label: '三、生成算法：盐值、稀有度与一个防撞名小聪明' },
      { id: 'rendering', label: '四、渲染：500ms 心跳、气泡与让模型闭嘴的提示词' },
      { id: 'misunderstandings', label: '五、两个最容易看岔的缺口' },
      { id: 'design', label: '六、一个彩蛋里藏着的四点克制' },
    ],
    body: (
      <React.Fragment>
        <h2 id="intro">一、先拆掉一个预期：它不是养成游戏</h2>
        <p>翻源码翻到 src/buddy/ 目录的时候，说实话我乐了一下。</p>
        <p>谁能想到，一个天天帮程序员改代码、跑单测的严肃命令行工具里，居然偷偷藏了一套终端版「拓麻歌子」？全套代码就 6 个文件，塞了整整 18 种物种：鸭子、鹅、果冻、猫、龙、章鱼、猫头鹰、企鹅、乌龟、蜗牛、幽灵、六角恐龙、水豚、仙人掌、机器人、兔子、蘑菇、胖猫。每只都有 3 帧 ASCII 精灵动画，5 行高、12 字符宽，每 500 毫秒跳一帧，旁边还能飘个小气泡跟你搭话。终端窗口拉得太窄放不下精灵图？它也不慌，直接退化成一行表情文字脸，比如猫的 =·ω·=。</p>
        <p>不过先拆掉一个预期，免得你脑补得太远：它没有饥饿值、心情值、升级打怪那套状态机。在 Claude Code 里，宠物压根不是「养成系统」，就是一个「确定性生成 + 极轻渲染」的彩蛋。你去摸它，它不会长经验升级，就冲你冒 2.5 秒的小爱心。把心态放平了，再来看代码里那些巧思，味道就对了。</p>
        <h2 id="soul-bones">二、灵魂存盘，骨架现算</h2>
        <p>作者把一只宠物的全部状态切成了两半：一半叫灵魂（soul），一半叫骨架（bones）。</p>
        <p>灵魂轻得只有三个字段——名字、性格、孵化时间，写在全局配置 ~/.claude.json 的 companion 键下（src/utils/config.ts 第 269 行起，路径由 getGlobalClaudeFile 决定，支持 $CLAUDE_CONFIG_DIR 覆盖）。至于骨架——物种、稀有度、眼睛、帽子、是不是闪光、五维属性——压根不存盘！每次读取的时候，拿你的 userId 现场重新算一遍。</p>
        <p>为什么要这么折腾？src/buddy/types.ts 第 104 行起的注释写得特别通透：</p>
        <blockquote>
          <p>What actually persists in config. Bones are regenerated from hash(userId) on every read so species renames don&apos;t break stored companions and users can&apos;t edit their way to a legendary.</p>
        </blockquote>
        <p>你看这俩理由多实在：一来以后物种改名了，不会把老用户存盘的宠物搞坏；二来防着程序员手痒直接去改 ~/.claude.json 给自己刷一只传说宠物——改了也白改，骨架根本不从配置文件里读！</p>
        <p>至于运行时的临时状态，全放在内存的 AppState 里，关掉就散，只有两条：最新一句宠物反应（companionReaction，来自观察器），以及上次 /buddy pet 的时间戳（companionPetAt，靠它判断爱心动画还在不在 2.5 秒内）。</p>
        <h2 id="generation">三、生成算法：盐值、稀有度与一个防撞名小聪明</h2>
        <p>抽宠物的算法完全确定：拿账号 UUID 拼上固定盐值 friend-2026-401，过一遍 FNV-1a 哈希，再喂给轻量级伪随机数生成器 Mulberry32。一个账号一辈子就锁死这一只，改配置没用。看 src/buddy/companion.ts 第 84 行起：</p>
        <pre><code>{`// src/buddy/companion.ts:84-101 —— 生成算法
const SALT = 'friend-2026-401'
  const rarity = rollRarity(rng)
  const bones: CompanionBones = {
    rarity,
    species: pick(rng, SPECIES),
    eye: pick(rng, EYES),
    hat: rarity === 'common' ? 'none' : pick(rng, HATS),
    shiny: rng() < 0.01,
    stats: rollStats(rng, rarity),
  }`}</code></pre>
        <p>稀有度分 5 档，权重分别是普通 60、非凡 25、稀有 10、史诗 4、传说 1。五维属性起名挺有程序员幽默感：DEBUGGING、PATIENCE、CHAOS、WISDOM、SNARK，稀有度越高保底越高，下限依次是普通 5、非凡 15、稀有 25、史诗 35、传说 50。眼睛有 6 种，可戴的帽子有 7 种（皇冠、礼帽、螺旋桨、光环、巫师帽、毛线帽、小鸭子），普通档没帽子戴，其余档随机分。闪光则是独立判定的 1%，不管啥物种、啥稀有度，都有 1% 的运气变闪光。</p>
        <p>这里顺带提个小工程细节：roll() 会被三条高频路径反复调用——每 500 毫秒跳一次的精灵 tick、你每敲一下键盘的 PromptInput、还有每回合结束的观察器。所以它做了结果缓存，不然每半秒重算一次既白费 CPU，也容易出幺蛾子。</p>
        <p>翻物种定义的时候我还撞见一个特别逗的写法：18 个物种名在源码里全写成了 String.fromCharCode 的十六进制编码，愣是不写明文。我一开始还纳闷防谁呢，结果注释直接揭晓谜底：</p>
        <blockquote>
          <p>One species name collides with a model-codename canary in excluded-strings.txt. The check greps build output (not source), so runtime-constructing the value keeps the literal out of the bundle while the check stays armed for the actual codename.</p>
        </blockquote>
        <p>原来 18 个物种里有一个恰好跟 Anthropic 内部未发布模型的代号撞名了！而他们的防泄密扫描会直接 grep 构建产物里的明文字面量。为了不触发误报、又不想把真正防泄密的规则关掉，工程师干脆把 18 个物种名统一改成运行时动态拼接，让字面量彻底不进 bundle。至于到底是哪个物种撞了哪串内部代号，树里没有 excluded-strings.txt，核实不了，我也老实写进了附录。</p>
        <h2 id="rendering">四、渲染：500ms 心跳、气泡与让模型闭嘴的提示词</h2>
        <p>动画和气泡全靠一颗 500 毫秒的心跳撑起来。打开 src/buddy/CompanionSprite.tsx 第 15 行，四个常量就能把整个渲染逻辑看穿：TICK_MS 是 500，BUBBLE_SHOW 是 20 个 tick（气泡大约挂 10 秒），FADE_WINDOW 是 6 个 tick（最后约 3 秒慢慢变淡，提醒你它快散了），PET_BURST_MS 是 2,500（敲完 /buddy pet 爱心往上飘 2.5 秒）。待机动画序列写着 [0,0,0,0,1,0,0,0,-1,0,0,2,0,0,0]——大多数时候停在第 0 帧发呆，偶尔动弹一下（第 1、2 帧），-1 则代表在第 0 帧眨一下眼。</p>
        <pre><code>{`// src/buddy/CompanionSprite.tsx:15-22 —— 渲染常量
const TICK_MS = 500;
const BUBBLE_SHOW = 20; // ticks → ~10s at 500ms
const FADE_WINDOW = 6; // last ~3s the bubble dims so you know it's about to go
const PET_BURST_MS = 2500; // how long hearts float after /buddy pet
// Idle sequence: mostly rest (frame 0), occasional fidget (frames 1-2), rare blink.
// Sequence indices map to sprite frames; -1 means "blink on frame 0".
const IDLE_SEQUENCE = [0, 0, 0, 0, 1, 0, 0, 0, -1, 0, 0, 2, 0, 0, 0];`}</code></pre>
        <p>像素画本体放在 src/buddy/sprites.ts 里，规矩画得很齐：每只 5 行高、12 字符宽，第 0 行留作帽子槽，第 0 和第 1 帧必须留空，第 2 帧才可以用。终端窄于 100 列时自动切单行表情脸，气泡台词也截断到 24 字符，说话时台词直接顶掉名字旁边的位置——实在挤不下气泡了。</p>
        <p>最让我拍案叫绝的，反而是 src/buddy/prompt.ts 第 8 行起那段注入给主模型的 companionIntroText：</p>
        <blockquote>
          <p>A small {'{species}'} named {'{name}'} sits beside the user&apos;s input box and occasionally comments in a speech bubble. You&apos;re not {'{name}'} — it&apos;s a separate watcher. When the user addresses {'{name}'} directly (by name), its bubble will answer. Your job in that moment is to stay out of the way: respond in ONE line or less, or just answer any part of the message meant for you.</p>
        </blockquote>
        <p>大意是叮嘱 Claude：「你旁边蹲着一只小宠物，你不是它，它是独立的旁观者。用户直接喊它名字的时候，它的气泡会自己接话，你这会儿的本分就是往旁边闪——最多回一行，或者只答跟你有关的那半句，别跳出来解释你不是它，也别替它抢答。」为了防止大模型戏瘾上头抢宠物台词，连提示词都给划好了楚河汉界。</p>
        <h2 id="misunderstandings">五、两个最容易看岔的缺口</h2>
        <p>不过读到这儿我得泼两盆冷水。翻完整个目录，我发现宠物系统在还原树里其实是缺了两块拼图的：</p>
        <p><strong>第一块缺口，/buddy 的子命令。</strong>仓库自带的 docs/01 表格里写得有鼻子有眼，说有 /buddy hatch（让模型生成名字和性格）、/buddy pet（冒 2.5 秒爱心）、/buddy card（看卡片）、/buddy mute、/buddy unmute 五个子命令。可我顺着 src/commands.ts 第 118 行的 ./commands/buddy/index.js 找过去，src/commands/ 底下压根没有 buddy/ 目录！子命令怎么跑、孵化时怎么调模型，统统没法在源码里核实。这也是读还原仓库必须时刻绷着的一根弦：文档里写的，不一定真在树里。</p>
        <p><strong>第二块缺口，气泡台词到底谁生成的。</strong>src/screens/REPL.tsx 里确实在每回合结束后调了 fireCompanionObserver，把消息塞进去、等它吐一句反应、再写进 AppState 的 companionReaction。可你全仓搜这个函数，既没定义也没 import，连 src/state/AppStateStore.ts 注释里指路的 src/buddy/observer.ts 都不存在。所以台词究竟是小模型现场写、模板拼、还是规则触发，同样没法核实——宠物会说话这件事，树里只留了渲染和给主模型看的规矩，真正写台词的半截不见了。</p>
        <p>临了还顺手翻出一个上线时间门，在 src/buddy/useBuddyNotification.tsx 里：isBuddyTeaserWindow 只在 2026 年 4 月 1 日到 7 日返回真，isBuddyLive 要到 2026 年 4 月之后才放行；没孵化的话启动时会弹一条 15 秒的彩虹色 /buddy 提示。选在 4 月 1 日愚人节卡点放开，挺符合他们憋彩蛋的恶趣味。</p>
        <h2 id="design">六、一个彩蛋里藏着的四点克制</h2>
        <p>明明只是个图一乐的彩蛋，拆完你会发现工程师的手笔一点没糊弄：</p>
        <ul>
          <li><strong>灵魂存盘，骨架现算。</strong>只存名字、性格、孵化时间，其余全靠 userId 重算，一举解决版本迁移和用户手改刷传说两个麻烦。</li>
          <li><strong>确定性 + 缓存。</strong>盐值配 FNV-1a 和 Mulberry32，每人锁死一只；面向高频渲染路径提前做缓存，不白烧算力。</li>
          <li><strong>渲染和状态切得极轻。</strong>500 毫秒心跳只管画画，10 秒气泡、3 秒渐隐、2.5 秒爱心全收成常量，内存状态只留两条，绝不拖慢终端。</li>
          <li><strong>门控照样一视同仁。</strong>挂在 feature(BUDDY) 下，外部版看不见。它自己不产出一行代码生产力，但它躺在源码里本身就像一句提醒：哪怕被几十万人拿来干重活的工具，背后也还是活生生的人在写。</li>
        </ul>
      </React.Fragment>
    ),
  },
  {
    id: 'm03',
    code: 'M03',
    track: 'internals',
    title: '永不关机——关掉终端它还在跑',
    words: 2120,
    outline: [
      { id: 'intro', label: '一、别把四件东西混成一团' },
      { id: 'activation', label: '二、激活链：五道关，少一道都不行' },
      { id: 'dream', label: '三、做梦：四阶段与按成本排队的门槛' },
      { id: 'memory-lock', label: '四、记忆落点，以及绝妙的「锁文件即时钟」' },
      { id: 'proactive', label: '五、主动模式：规则写得很满，实现却是个 stub' },
      { id: 'design', label: '六、拆完 Kairos 留下的五点启发' },
    ],
    body: (
      <React.Fragment>
        <h2 id="intro">一、别把四件东西混成一团</h2>
        <p>我们平时用的 Claude Code，本质上还是「你问一句、它干一轮、关掉窗口就散伙」。</p>
        <p>但翻开 src/assistant/、src/proactive/ 和 src/services/autoDream/ 这三个目录，你能清楚看到 Anthropic 更大的野心——他们想把终端工具变成一个永不关机的常驻助手（内部代号 Kairos）：窗口关了它还在后台转，白天边干活边记日志，夜里自己「做梦」整理记忆，没人搭理的时候自己找活干，命令卡过 15 秒自动丢后台。</p>
        <p>聊细节前，先把搅在一起的四件东西拆干净：Kairos 是持久助手模式本身，autoDream 是夜间整理记忆的「做梦」机制，proactive 是没人说话时的主动模式，cron 则是到点触发的定时任务。四块拼图咬合在一块，才拼出「永不关机」。下面咱们一块一块剥，顺便把还原树里缺掉的那几块也摊开说。</p>
        <h2 id="activation">二、激活链：五道关，少一道都不行</h2>
        <p>想把 Kairos 点着，得闯过 src/main.tsx 第 1064 行起的整条激活链：先看编译开关 feature(&apos;KAIROS&apos;) 开没开 → 再看 isAssistantMode() 是不是真 → 确认当前目录过没过信任检查 → 查 GrowthBook 远程门开没开 → 全过才调 setKairosActive(true)，同时强切 brief 模式并拉起助手团队。唯一的特例是 --assistant（给 Agent SDK 的 daemon 模式准备的），它会直接跳过 GrowthBook 门，注释说得很直白：daemon 是 pre-entitled（预先授权）的。</p>
        <pre><code>{`// src/main.tsx:1064-1089 —— Kairos 激活链
    if (feature('KAIROS') && assistantModule?.isAssistantMode() &&
    // Spawned teammates share the leader's cwd + settings.json, so
    // isAssistantMode() is true for them too. --agent-id being set
    // means we ARE a spawned teammate — don't
    // re-init the team or override teammateMode/proactive/brief.
    !(options as {
      agentId?: unknown;
    }).agentId && kairosGate) {
      if (!checkHasTrustDialogAccepted()) {
        console.warn(chalk.yellow('Assistant mode disabled: directory is not trusted. Accept the trust dialog and restart.'));
      } else {
        // Blocking gate check — returns cached 'true' instantly; if disk
        // cache is false/missing, lazily inits GrowthBook and fetches fresh
        // (max ~5s). --assistant skips the gate entirely (daemon is
        // pre-entitled).
        kairosEnabled = assistantModule.isAssistantForced() || (await kairosGate.isKairosEnabled());`}</code></pre>
        <p>顺手纠一个我之前差点信以为真的旧说法。外面不少文章（包括我早一版笔记）都说检查项里有一条是「settings.json 配了 assistant: true」。可我点开 src/assistant/index.ts 一看，整个文件满打满算才 14 行，压根没碰 settings.json，就只读了一个环境变量：</p>
        <pre><code>{`// src/assistant/index.ts:1-6 —— 整个文件只有环境变量判断
function readAssistantModeFlag(): boolean {
  return (
    process.env.CLAUDE_CODE_ASSISTANT_MODE === '1' ||
    process.env.CLAUDE_CODE_ASSISTANT_MODE === 'true'
  )
}`}</code></pre>
        <p>所以至少在眼前这棵还原树里，开关是 CLAUDE_CODE_ASSISTANT_MODE，不是 settings.json 的字段（后者可能是老版本遗留，或者没被还原出来，已经记进附录的未核实清单）。同样缺席的还有第四关：src/assistant/gate.ts 根本不在树里，远程开关是不是叫 tengu_kairos 只能靠 main.tsx 的注释推；连 initializeAssistantTeam()、getAssistantSystemPromptAddendum() 这些函数，在这 14 行的 index.ts 里也找不到影儿。</p>
        <h2 id="dream">三、做梦：四阶段与按成本排队的门槛</h2>
        <p>如果说 Kairos 哪块设计最让我眼前一亮，绝对是 autoDream——「做梦」。</p>
        <p>它的想法特别拟人：只要离上次整理超过 24 小时，而且期间攒够了 5 个以上新会话，系统就在后台悄悄拉起一个记忆整合子代理，把零散的对话和日志梳理成干净的长期记忆。打开 src/services/autoDream/consolidationPrompt.ts，整套流程写成四个明明白白的阶段：</p>
        <ul>
          <li><strong>Phase 1 Orient。</strong>先 ls 记忆目录、读 MEMORY.md、扫一遍现有主题文件——动笔前先认清地形。</li>
          <li><strong>Phase 2 Gather。</strong>按优先级扒材料：每日日志最先看，疑似过期的旧记忆其次，最后实在拿不准再去 grep 原始的 JSONL transcript。</li>
          <li><strong>Phase 3 Consolidate。</strong>写或改记忆目录的顶层文件，把「昨天」「上周」这种相对日期全换算成绝对日期，顺手删掉被后续事实推翻的旧结论。</li>
          <li><strong>Phase 4 Prune and index。</strong>给 MEMORY.md 严格瘦身：总行数压在 200 行以内、体积压在约 25KB 以内，每条一行控制在约 150 字符以内；删掉失效指针，超过约 200 字符的长条目拆出去塞进专门的主题文件。</li>
        </ul>
        <p>什么时候触发做梦？autoDream.ts 第一行的注释就点破了精髓：「Gate order (cheapest first)」——三道门槛，按开销从便宜到贵排队！第一关看时间：距上次整合过没过 minHours（默认 24 小时），调一次 stat 就出结果，几乎零成本。第二关看会话数：mtime 晚于上次整合的 transcript 攒够没够 minSessions（默认 5 个，不算当前会话）；如果时间到了但会话数还没够，10 分钟内就不再白扫（SESSION_SCAN_INTERVAL_MS）。第三关才是拿锁，下一节细聊。</p>
        <p>总开关由 isAutoDreamEnabled() 拍板：settings 里的 autoDreamEnabled 配了就听它的，没配就查 GrowthBook 的 tengu_onyx_plover 的 enabled 字段。干活的是一个 forked 子代理（runForkedAgent，querySource 标成 auto_dream），但缰绳勒得极紧——Bash 被锁死在只读命令（ls、find、grep、cat、stat、wc、head、tail 这类），写文件、重定向、改状态一概拒掉。跑完之后，主 transcript 里会插进一条「Saved N memories」的系统消息。触发点挂在每回合结束的 stopHooks 里（src/query/stopHooks.ts 第 155 行，executeAutoDream）。另外有个微妙的区分：真正进了 KAIROS 模式后，这套 autoDream 反而不跑了，注释说 KAIROS 走的是基于 disk-skill 的做梦。</p>
        <h2 id="memory-lock">四、记忆落点，以及绝妙的「锁文件即时钟」</h2>
        <p>记忆写在哪？getAutoMemPath() 给了三档优先级：环境变量 CLAUDE_COWORK_MEMORY_PATH_OVERRIDE（全路径覆盖）老大，settings.json 的 autoMemoryDirectory 老二，默认落点是 &lt;memoryBase&gt;/projects/&lt;sanitized-git-root&gt;/memory/——按 git-root 切分，所以同一个仓库开出的多个 worktree 天然共享一份记忆。每日日志记在 logs/YYYY/MM/YYYY-MM-DD.md 里，白天干活顺手往当天文件里追加，夜里再由单独的 /dream skill 提炼进主题文件和 MEMORY.md，入口文件硬卡 MAX_ENTRYPOINT_LINES = 200 行。</p>
        <p>而最让我拍手叫好的一个小设计，藏在 src/services/autoDream/consolidationLock.ts 第 1 行的注释里：</p>
        <blockquote>
          <p>Lock file whose mtime IS lastConsolidatedAt. Body is the holder&apos;s PID. Lives inside the memory dir (getAutoMemPath) so it keys on git-root like memory does, and so it&apos;s writable even when the memory path comes from an env/settings override whose parent may not be.</p>
        </blockquote>
        <p><strong>锁文件即时钟。</strong></p>
        <p>记忆目录里放一个 .consolidate-lock，里面写着持有者的 PID（1 小时后过期，防 PID 复用撞车），而文件本身的 mtime 就是 lastConsolidatedAt！压根不用另起一个 JSON 去存「上次整理时间」——想知道上次啥时候做梦，stat 一下锁文件的 mtime；更新时间戳，写一下锁文件顺手就办了。放进记忆目录里也讲究：一来跟记忆共享 git-root 做 key，二来就算用户通过环境变量改了记忆路径、父目录只读，锁文件依然稳稳可写。</p>
        <p>读到这儿我突然想起之前写的 Hermes cron 定时简报，路子其实如出一辙，区别只是 Hermes 的 cron 是人手动配的，而 Kairos 的做梦是内核自己触发。它跟之前聊 Agent 记忆时提过的「抽取后移」也是一个思路：白天专注干活别分心，夜里批量复盘、提炼、修剪——只不过这里把触发参数放进了 GrowthBook 的 tengu_onyx_plover，连多长时间做一次梦都能远程微调。</p>
        <h2 id="proactive">五、主动模式：规则写得很满，实现却是个 stub</h2>
        <p>Kairos 的另一半脾气叫「主动模式」（proactive）：没人跟它聊天时自己找活干，真没活干就调 SleepTool 歇着，靠周期性的 tick 提示把自己叫醒看看有没有新动静。</p>
        <p>这部分给模型立的规矩写得非常细，藏在 src/constants/prompts.ts 第 862 行起的 getProactiveSection() 里：</p>
        <blockquote>
          <p>You are running autonomously. You will receive &lt;tick&gt; prompts that keep you alive between turns — just treat them as &quot;you&apos;re awake, what now?&quot; The time in each &lt;tick&gt; is the user&apos;s current local time. Use it to judge the time of day. If you have nothing useful to do on a tick, you MUST call Sleep. Never respond with only a status message like &quot;still waiting&quot; or &quot;nothing to do&quot; — that wastes a turn and burns tokens for no reason.</p>
        </blockquote>
        <p>你看这账算得多精：每个 &lt;tick&gt; 里带着用户当地时间，好让模型知道现在是白天还是半夜；每次醒过来都要花一次 API 调用，可提示缓存 5 分钟不动就会过期，怎么在「别白烧调用」和「别让缓存凉透」之间走钢丝，模型得自己权衡。最关键的死命令：没事干就乖乖调 Sleep，千万别回一句「还在等」「没事做」——那是纯烧 token 没产出的废回合。SleepTool 的提示词里还补了一句：宁可调 Sleep，也别在 Bash 里跑 sleep 命令，因为 Sleep 不白占一个 shell 进程。</p>
        <p>听起来挺酷对吧？但当我兴冲冲去翻 tick 到底隔几秒发一次时，一头撞上了墙。打开 src/proactive/useProactive.ts，全文居然就 6 行，是个光秃秃的 stub：</p>
        <pre><code>{`// src/proactive/useProactive.ts —— 全文，只是一个 stub
export function useProactive() {
  return {
    active: false,
    paused: false,
  }
}`}</code></pre>
        <p>REPL 里的 onSubmitTick 和 onQueueTick 全挂在这个空壳上，tick 究竟由什么计时器驱动、节奏多快，还原树里压根没实现。同样只剩名字不见真身的，还有 cron 的三个 permanent 任务：catch-up、morning-checkin、dream 只在 src/utils/cronTasks.ts 第 50 行起的注释里露了脸，负责写入它们的 src/assistant/install.ts 不存在，所以三者的 cron 表达式、prompt 内容和首次安装时机都无法核实。真能对上代码的只有这几条：非 permanent 的 recurring 任务默认 7 天过期（recurringMaxAgeMs），调度器每 1 秒巡检一次，而 daemon 的 cron worker 只认 permanent 任务。</p>
        <h2 id="design">六、拆完 Kairos 留下的五点启发</h2>
        <p>虽然还原树里缺了几块拼图，但顺着剩下的源码摸下来，有五个设计特别经得起琢磨：</p>
        <ul>
          <li><strong>锁文件即时钟。</strong>把时间戳直接压进锁文件的 mtime，少维护一份状态文件，还天然防并发和父目录不可写的坑。</li>
          <li><strong>做梦用 forked 子代理配只读 Bash。</strong>整理记忆这种后台活，靠进程做隔离、靠工具白名单封死写操作，跑完只往主记录里落一条摘要消息。</li>
          <li><strong>门槛按成本从便宜往贵排。</strong>一次 stat 筛时间、再扫 transcript 算会话数、最后抢锁——能花一微秒拦住的，绝不花十毫秒。</li>
          <li><strong>记忆按 git-root 切分，白天追加、夜里修剪。</strong>worktree 共享一份长期记忆，日志按日切分，入口 MEMORY.md 死守 200 行上限不让上下文膨胀。</li>
          <li><strong>规矩和实现要分开核对。</strong>主动模式的提示词写得滴水不漏，可一查 useProactive.ts 是个 6 行 stub。读源码不能只看注释和文档，得摸到真代码才算数。</li>
        </ul>
      </React.Fragment>
    ),
  },
  {
    id: 'm04',
    code: 'M04',
    track: 'internals',
    title: '云端深度规划——把硬骨头甩给云端',
    words: 1800,
    outline: [
      { id: 'intro', label: '一、先把丑话说前头：这扇门从里面反锁了' },
      { id: 'lifecycle', label: '二、生命周期：从 /ultraplan 到浏览器拍板' },
      { id: 'polling', label: '三、三态轮询状态机，与五种死法' },
      { id: 'keyword', label: '四、关键词检测：防误触发防到极致' },
      { id: 'context', label: '五、把代码送上云：GitHub 模式与 Bundle 三级回退' },
      { id: 'design', label: '六、翻完 Ultraplan 留下的五个设计点' },
    ],
    body: (
      <React.Fragment>
        <h2 id="intro">一、先把丑话说前头：这扇门从里面反锁了</h2>
        <p>写代码的时候总有那么些硬骨头，本地聊两轮根本理不清，得让模型闷头读半小时仓库再出一份大方案。Ultraplan 就是干这个的——把难题直接甩给云端 Opus 跑深度探索和规划，单次最长能跑满 30 分钟。代码分在两处：命令入口在 src/commands/ultraplan.tsx，底层轮询、关键词识别和 Git Bundle 打包都在 src/utils/ultraplan/ 里。</p>
        <p>但翻开 src/commands/ultraplan.tsx 第 466 行，你一眼就能看见那把死锁：</p>
        <pre><code>{`// src/commands/ultraplan.tsx:466 —— 门从里面锁上了
  isEnabled: () => "external" === 'ant',`}</code></pre>
        <p>字面量对比，恒为 false，外部版压根用不了。所以这章咱们就是纯拆内部工具的设计思路，看着眼馋也别想着在正式版里敲出来。</p>
        <h2 id="lifecycle">二、生命周期：从 /ultraplan 到浏览器拍板</h2>
        <p>想把任务送进云端规划，有三条入口：直接敲 /ultraplan &lt;prompt&gt;、在普通消息里提到 ultraplan 关键词，或者在 plan-approval 对话框里点 Ultraplan 按钮。</p>
        <p>一旦触发，launchUltraplan 先做一轮去重——如果已经有会话在启动或轮询中，直接回一句「已激活」免得重复发车。通过之后，先调 checkRemoteAgentEligibility() 验明远程资格，再经 teleportToRemote 拉起一个远程 CCR 会话（permissionMode 设成 plan，ultraplan 标真，模型读 GrowthBook 的 tengu_ultraplan_model），顺手登记一个 RemoteAgentTask。紧接着，startDetachedPoll 开跑，每隔 3 秒调一次 pollRemoteSessionEvents，死等远程吐出 ExitPlanMode 工具结果。等用户在浏览器里看完方案点下「批准」，路就分成两条：</p>
        <p>第一条，选「在 CCR 执行」。本地任务直接标记完成，而且<strong>故意不归档远程会话</strong>——注释提醒过，归档接口不查会话是不是还在跑，一归档就会把正在执行的远程任务半路杀掉；同时也不再弹选择框（毕竟浏览器里已经选过了）。</p>
        <p>第二条，选「传回终端」。状态挂上 ultraplanPendingChoice，转交 UltraplanChoiceDialog 接盘。不过注意，这个对话框组件文件在还原树里缺了，所以传回本地之后 plan 到底是直接当成一条用户消息塞进会话，还是走 ExitPlanMode 的本地执行路径，目前没法核实。要是中途失败或者超时，就调 archiveRemoteSession 把远程会话归档——归档后的会话拒绝新事件，远程下次尝试写操作时就会自己停下；服务端返回 409（早已归档）也当成功处理；而且归档是 fire-and-forget，真失败了也无所谓，留着等后端收割器慢慢扫。</p>
        <h2 id="polling">三、三态轮询状态机，与五种死法</h2>
        <p>整个云端等待过程，状态机收敛得非常克制，只有三态：running 是云端正在埋头干活；如果一轮跑完还没见到 ExitPlanMode，状态切到 needs_input，等你在浏览器补话之后再变回 running；如果 running 期间 ExitPlanMode 已经发出来但还没出最终结果，切到 plan_ready，万一你点了拒绝又打回 running；直到批准那一刻才算解析收工。</p>
        <p>怎么把最终拍板的方案文本从 tool_result 里抠出来？靠两段固定标记：## Approved Plan:，或者用户亲手改过之后的 ## Approved Plan (edited by user):。如果选了传回终端，则在拒绝结果里塞进一个哨兵字符串 __ULTRAPLAN_TELEPORT_LOCAL__，真正的 plan 紧挨着写在哨兵下一行。</p>
        <pre><code>{`// src/utils/ultraplan/ccrSession.ts:300-307 —— 超时分两种错误
  throw new UltraplanPollError(
    scanner.everSeenPending
      ? \`no approval after \${timeoutMs / 1000}s\`
      : \`ExitPlanMode never reached after \${timeoutMs / 1000}s (the remote container failed to start, or session ID mismatch?)\`,
    scanner.everSeenPending ? 'timeout_pending' : 'timeout_no_plan',
    scanner.rejectCount,
  )`}</code></pre>
        <p>超时上限是 30 分钟（ULTRAPLAN_TIMEOUT_MS = 30 * 60 * 1000），而且作者很细心地把超时切成了两种错：见过待批方案但人迟迟没点批准，叫 timeout_pending；跑满半小时连 ExitPlanMode 的影都没见着，叫 timeout_no_plan——一个是「方案出来了没人批」，一个是「云端容器可能压根没起来」，排查方向完全不一样。加上远程先挂掉的 terminated、网络连崩判死的 network_or_unknown、找不到方案标记的 extract_marker_missing，一共五种死法。</p>
        <p>轮询参数定的是 POLL_INTERVAL_MS = 3000 毫秒、MAX_CONSECUTIVE_FAILURES = 5 次。注释里还认真算了笔概率账：30 分钟每 3 秒查一次，一共大约 600 次请求，只要服务端存在任何非零的 5xx 抖动，单次报错就退出肯定把整趟长跑炸飞，所以不搞单次重试，而是容忍最多连续 5 次瞬时失败。源码里甚至还留着一行很诚实的 TODO：30 分钟轮询期间 OAuth token 可能会过期，回头得考虑刷新。</p>
        <h2 id="keyword">四、关键词检测：防误触发防到极致</h2>
        <p>既然普通聊天里提到 ultraplan 也能触发云端规划，那问题立马就来了：万一我只是在讨论源码里的 src/ultraplan/foo.ts，或者随口问一句「what is ultraplan?」，它不会自作聪明给我甩上云吧？</p>
        <p>翻开 src/utils/ultraplan/keyword.ts，你会发现工程师把防误触发做到了强迫症级别。匹配大小写不敏感、带词边界 \bultraplan\b，但只要撞上下面四条规矩，一律按兵不动：</p>
        <p>第一，藏在成对定界符里不算——反引号、双引号、尖括号（仅当后面紧跟字母或 /，也就是长得像标签时）、花括号、方括号（最内层，防 [Pasted text #N] 这类占位符）；单引号更讲究，只有不是英文缩写撇号时才算定界符，所以像 &quot;let&apos;s ultraplan it&apos;s&quot; 照样能正常触发。第二，前后紧贴 /、\、- 的不算（比如 src/ultraplan/foo.ts、ultraplan.tsx、--ultraplan-mode），后面紧跟点号加字母（文件扩展名）也不算。第三，后面紧跟问号 ? 的不算（提问不触发，但句号、逗号、感叹号照常触发）。第四，整句话以 / 开头的不算（比如敲斜杠命令 /rename ultraplan foo）。而且真触发后转发到云端时，它还会贴心地把第一个触发词 ultraplan 替换成 plan，让发给模型的句子读着通顺。</p>
        <p>说白了，这百来行规则检测的根本不是字符串，而是你在那一刻的真实意图。</p>
        <h2 id="context">五、把代码送上云：GitHub 模式与 Bundle 三级回退</h2>
        <p>云端 Opus 想帮你规划，手里得先有你的代码。怎么传？默认走 GitHub 模式，让后端照着 origin URL 直接 clone。但如果设了 CCR_FORCE_BUNDLE=1 或者显式传了 useBundle，就改走 Git Bundle：先 git stash create 把工作区未提交的改动抓出来挂到 refs/seed/stash（让它变得可达），再 git bundle create --all 打成一个单文件包，传上 Files API，拿回 seed_bundle_file_id 递给远程会话，后端拉下来直接从 bundle clone。</p>
        <p>那万一仓库历史太大，--all 撑爆上传上限怎么办？它备了三级回退：先全量 --all，太大就退到 HEAD-only，还太大干脆 squash 成单个没有父提交的孤儿提交（refs/seed/root）。注释里还掏出一组实打实的线上覆盖率：只有 43% 的 CLI 会话配了 origin 远端（GitHub 模式能覆盖），而只要本地有 .git/ 就能走 Bundle 模式，覆盖率抬到 54%。默认方案居然连一半会话都盖不住，多传一个 bundle 就能多捞回来一成用户，这笔账在代码注释里算得明明白白。</p>
        <h2 id="design">六、翻完 Ultraplan 留下的五个设计点</h2>
        <ul>
          <li><strong>长任务靠轮询扛抖动。</strong>3 秒一次、半小时约 600 次请求，不搞单次重试，用连续 5 次失败容错扛住偶发 5xx。</li>
          <li><strong>三态状态机 + 文本哨兵。</strong>running、needs_input、plan_ready 管死流转，方案截取靠固定标题标记，传回本地靠 __ULTRAPLAN_TELEPORT_LOCAL__ 哨兵。</li>
          <li><strong>超时拆成两种故障。</strong>timeout_pending 和 timeout_no_plan 把「没人审批」和「远程压根没跑起来」分得清清楚楚。</li>
          <li><strong>传上下文拿覆盖率说话。</strong>GitHub 模式只覆盖 43%，Git Bundle 覆盖 54%，并靠三级体积回退兜底大仓库。</li>
          <li><strong>关键词匹配防到骨子里。</strong>路径、扩展名、CLI 参数、斜杠命令、问句全排掉，只接住真正想发车的意图。</li>
        </ul>
      </React.Fragment>
    ),
  },
  {
    id: 'm05',
    code: 'M05',
    track: 'internals',
    title: '多智能体编排——主 Claude 只负责派活',
    words: 1580,
    outline: [
      { id: 'intro', label: '一、这不是多开，是指挥官模式' },
      { id: 'enable', label: '二、怎么开：编译与环境变量双保险' },
      { id: 'phases', label: '三、四阶段分工：唯独「理解」不许外包' },
      { id: 'task-list', label: '四、任务队列直接用 JSON 文件扛' },
      { id: 'backflow', label: '五、结果回流：结构化 XML 说话' },
      { id: 'rules', label: '六、写死在系统提示里的狠规矩' },
      { id: 'tools', label: '七、指挥官手里仅有的几件家伙' },
      { id: 'design', label: '八、两个文件撑起的五个设计原则' },
    ],
    body: (
      <React.Fragment>
        <h2 id="intro">一、这不是多开，是指挥官模式</h2>
        <p>翻到 src/coordinator/ 的时候我有点意外——整个多智能体编排模块，核心代码居然只有 2 个文件。</p>
        <p>先把概念理清：它不是「同时开五六个 Claude 一起乱改代码」，而是严格意义上的<strong>指挥官模式</strong>。主 Claude 退居二线，一概不亲自碰代码，手里连文件读写和 Bash 都没有，只留了 Agent、SendMessage、TaskStop 三个调度工具（外加一个 SyntheticOutput）。调研代码、改文件、跑验证，全部派给底下的 Worker 子代理；Coordinator 自己只干三件事：读汇报、写规格、盯进度。</p>
        <h2 id="enable">二、怎么开：编译与环境变量双保险</h2>
        <p>开启条件写在 src/coordinator/coordinatorMode.ts 第 36 行起，非常干净的双重判断：</p>
        <pre><code>{`// src/coordinator/coordinatorMode.ts:36-41 —— 双条件开启
export function isCoordinatorMode(): boolean {
  if (feature('COORDINATOR_MODE')) {
    return isEnvTruthy(process.env.CLAUDE_CODE_COORDINATOR_MODE)
  }
  return false
}`}</code></pre>
        <p>编译时的 COORDINATOR_MODE 开关开着，加上运行时环境变量 CLAUDE_CODE_COORDINATOR_MODE 为真，缺一不可。还有一个贴心细节：如果你恢复一个历史会话，发现当时的模式和现在环境变量对不上，matchSessionMode 会自动帮你把环境变量翻转对齐。也就是说，指挥官模式是跟着会话走的，不是全局一刀切。</p>
        <h2 id="phases">三、四阶段分工：唯独「理解」不许外包</h2>
        <p>整个协作节拍并不是用一堆状态机代码硬编码的，而是直接写进了系统提示 §4 的一张表里，再配上 §5 的「先综合、再派活」纪律：</p>
        <table>
          <thead>
            <tr><th>阶段</th><th>谁</th><th>干什么</th></tr>
          </thead>
          <tbody>
            <tr><td>Research</td><td>Worker（并行）</td><td>调查代码库，找文件，理解问题</td></tr>
            <tr><td>Synthesis</td><td>Coordinator 自己</td><td>读发现，理解问题，写实施规格</td></tr>
            <tr><td>Implementation</td><td>Worker</td><td>按规格做精准改动，提交</td></tr>
            <tr><td>Verification</td><td>Worker</td><td>测试改动生效</td></tr>
          </tbody>
        </table>
        <p>盯紧第二行——Research 可以并行撒出去，Implementation 和 Verification 可以派给 Worker，<strong>唯独 Synthesis 必须 Coordinator 自己啃下来</strong>。理解问题不能外包，这是整套编排的灵魂。</p>
        <h2 id="task-list">四、任务队列直接用 JSON 文件扛</h2>
        <p>没有 Redis，没有内存消息总线，任务列表朴素得就是一个目录：~/.claude/tasks/&lt;taskListId&gt;/&lt;taskId&gt;.json，每个任务独立占一个 JSON 文件。</p>
        <p>zod schema 定义的字段清清楚楚：id、subject、description、activeForm（可选，给终端 spinner 展示用的现在进行时文案，比如 &quot;Running tests&quot;）、owner（可选，接单的 agent ID）、status（pending、in_progress、completed 三态）、blocks（它卡着哪些任务）、blockedBy（哪些任务卡着它）、metadata（可选任意元数据）。目录下还配着 .highwatermark（记最大任务 ID）和 .lock（多个 Claude 并发抢单时做 30 次重试退避）。底层读写走 listTasks、claimTask、updateTask，前端靠 useTaskListWatcher 每 1 秒防抖检查有没有新活可接。</p>
        <p>拿磁盘文件当队列，好处是多个 Claude 进程天然能抢同一张任务表，拿 .lock 协调就行。另外系统还给配了一个按会话隔离的临时目录 getScratchpadDir()——提示词里明确放行，Worker 在 scratchpad 里自由读写笔记，不会一路狂弹权限确认框。</p>
        <h2 id="backflow">五、结果回流：结构化 XML 说话</h2>
        <p>Worker 干完活，结果怎么递回给指挥官？不是丢一段散文让主 Claude 自己猜，而是包成固定格式的 &lt;task-notification&gt; XML，以 user-role 消息投递回来：</p>
        <pre><code>{`<task-notification>
<task-id>{agentId}</task-id>
<status>completed|failed|killed</status>
<summary>{human-readable status summary}</summary>
<result>{agent's final text response}</result>
<usage>
  <total_tokens>N</total_tokens>
  <tool_uses>N</tool_uses>
  <duration_ms>N</tool_uses>
</usage>
</task-notification>`}</code></pre>
        <p>&lt;result&gt; 和 &lt;usage&gt; 是可选的；&lt;summary&gt; 会给出 &quot;completed&quot;、&quot;failed: {'{error}'}&quot; 或 &quot;was stopped&quot;；最省事的是 &lt;task-id&gt; 直接就是 agent ID，指挥官想追问或者让同一个 Worker 返工，拎起这个 ID 就能直接喂给 SendMessage 的 to 字段。</p>
        <h2 id="rules">六、写死在系统提示里的狠规矩</h2>
        <p>读完 getCoordinatorSystemPrompt() 原文，我最大的感受是：Anthropic 太懂大模型偷懒的毛病了。</p>
        <p>最狠的一条写在 §5，直接封杀了「甩锅式委派」：</p>
        <blockquote>
          <p>Never write &quot;based on your findings&quot; or &quot;based on the research.&quot; These phrases delegate understanding to the worker instead of doing it yourself. You never hand off understanding to another worker.</p>
        </blockquote>
        <p>字字见血——永远不许在派活 prompt 里写「根据你的发现」或者「基于刚才的调研」。Worker 根本看不见你的聊天记录，写一句 &quot;based on your findings&quot; 就是在偷懒，把消化信息的活推给新 Worker 去猜。指挥官自己必须把调研消化透，写出完全自包含的实施规格再发出去。</p>
        <p>剩下的硬规矩同样句句踩在痛点上：派完活不许脑补或提前预测 Worker 的结果；不许派一个 Worker 去监工另一个 Worker；不许给 Worker 指定 model 参数；验证不是走过场，标准是「证明代码真的能跑，而不是确认代码写进去了」——跑测试要开着对应特性、遇到类型报错必须追到底、不许拿「跟本次改动无关」当借口糊弄过去、拒绝橡皮图章。并发也有规矩：只读调研随便并行，涉及同一批文件的写操作一次只放一个，验证倒是可以跟不同文件区的实现并行。万一 Worker 干砸了，优先用 SendMessage 继续找同一个 Worker 修（它脑子里还留着完整报错现场），实在不行再换路子或者上报用户。</p>
        <h2 id="tools">七、指挥官手里仅有的几件家伙</h2>
        <p>Coordinator 的工具白名单定死在 src/constants/tools.ts 第 107 行起的 COORDINATOR_MODE_ALLOWED_TOOLS，由 applyCoordinatorToolFilter 筛出来：就 Agent、SendMessage、TaskStop 和 SyntheticOutput。唯二网开一面的是系统提示 §2 放行的两个 MCP 工具——subscribe_pr_activity 和 unsubscribe_pr_activity，允许指挥官直接调；提示里还顺手补了一句实战经验：GitHub 不会在 mergeable_state 变化时发 webhook，合并冲突状态不会主动推过来，得自己轮询 gh pr view N --json mergeable。</p>
        <p>三个核心工具的入参也顺手过一遍：</p>
        <p><strong>Agent。</strong>入参包括 description（3 到 5 个词的短描述）、prompt（具体任务书）、subagent_type（指挥官固定传 worker，常量定义就是一句 export const WORKER_AGENT = &apos;worker&apos;）、model（sonnet、opus、haiku 三选一，但上面规矩明令不传）、run_in_background、name（起个可寻址的名字，方便 SendMessage 点名）、team_name、mode、isolation（外部版只有 worktree，内部版多一个 remote）、cwd。Worker 自己的工具池在非 --bare 模式下取 ASYNC_AGENT_ALLOWED_TOOLS 再剔掉内部协同工具（TEAM_CREATE、TEAM_DELETE、SEND_MESSAGE、SYNTHETIC_OUTPUT）；到了 --bare 模式就缩水到只有 Bash、Read、Edit，另外 MCP 工具也会透传下去。</p>
        <p><strong>SendMessage。</strong>入参就俩：to 和 message。to 支持四种地址——队友名、&quot;*&quot; 全局广播、uds:&lt;socket&gt; 本地对等通信、bridge:&lt;session-id&gt; 远程对等通信。message 可以是纯字符串或结构化对象，传字符串时还要附带 5 到 10 词摘要给 UI 预览。</p>
        <p><strong>TaskStop。</strong>入参是 task_id，旁边留着已废弃的 shell_id 做兼容。</p>
        <h2 id="design">八、两个文件撑起的五个设计原则</h2>
        <ul>
          <li><strong>指挥官彻底脱产。</strong>把读写和执行权从主模型手里收走，只留 3 到 4 个编排工具，逼着它专心综合信息、写规格、盯全局。</li>
          <li><strong>拿文件系统当分布式队列。</strong>一任务一 JSON，加 .lock 做 30 次退避抢单，简单粗暴但多进程天然互通。</li>
          <li><strong>汇报必须结构化。</strong>&lt;task-notification&gt; XML 把状态、结果、token 消耗和可续聊的 task-id 打包回来，省得指挥官从散文里猜结果。</li>
          <li><strong>反偷懒全写进提示词。</strong>「证明能跑而非确认存在」、拒绝「无关报错」、拒绝橡皮图章，全是真跑多 Agent 踩出来的血泪规矩。</li>
          <li><strong>理解绝不外包。</strong>把 &quot;based on your findings&quot; 直接列成禁语，强迫 Synthesis 发生在 Coordinator 脑子里，每份派活 prompt 都必须自包含。</li>
        </ul>
      </React.Fragment>
    ),
  },
  {
    id: 'm06',
    code: 'M06',
    track: 'internals',
    title: '远程控制桥接——用网页遥控本地终端',
    words: 1700,
    outline: [
      { id: 'intro', label: '一、把网页和本地终端焊成一台机器' },
      { id: 'gates', label: '二、三重检查，外加一个编译器小窍门' },
      { id: 'channels', label: '三、两代通道：v1 WebSocket 与 v2 SSE' },
      { id: 'standalone', label: '四、独立模式 vs 内嵌模式，以及 JWT 续命' },
      { id: 'spawn', label: '五、三种分发模式：隔离还是互踩？' },
      { id: 'permission', label: '六、本地要干活，网页弹审批：control_request 往返' },
      { id: 'web-ops', label: '七、网页到底能遥控哪些动作' },
      { id: 'design', label: '八、拆完 33 个文件留下的五条脉络' },
    ],
    body: (
      <React.Fragment>
        <h2 id="intro">一、把网页和本地终端焊成一台机器</h2>
        <p>想象一个场景：你人在外面拿着手机或浏览器打开 claude.ai，敲一句指令，家里电脑上的本地终端就开始帮你改代码、跑测试；本地碰到危险命令要确认权限，审批框直接弹到你的网页上，点个允许，家里终端继续跑。</p>
        <p>这就是 Bridge——藏在 src/bridge/ 的整整 33 个文件里（我自己数过一遍，和 docs/06 一致）。它干的事听着爽，本质上是把本地 CLI 进程和远程 claude.ai 会话硬生生焊在一起。信任链一下子拉长了：本地文件系统、远程网页、OAuth token、GrowthBook 开关，四环必须严丝合缝，这座桥才敢通车。</p>
        <h2 id="gates">二、三重检查，外加一个编译器小窍门</h2>
        <p>打开 src/bridge/bridgeEnabled.ts 第 28 行，启用先过三重门禁：</p>
        <pre><code>{`// src/bridge/bridgeEnabled.ts:28-35 —— 三重检查
export function isBridgeEnabled(): boolean {
  // Positive ternary pattern — see docs/feature-gating.md.
  // Negative pattern (if (!feature(...)) return) does not eliminate
  // inline string literals from external builds.
  return feature('BRIDGE_MODE')
    ? isClaudeAISubscriber() &&
        getFeatureValue_CACHED_MAY_BE_STALE('tengu_ccr_bridge', false)
    : false
}`}</code></pre>
        <p>第一关，编译开关 feature(&apos;BRIDGE_MODE&apos;) 得开着。第二关，isClaudeAISubscriber()，必须是原生 claude.ai 订阅——Bedrock、Vertex、Foundry、纯 API key 和网关部署全被挡在门外，而且必须拿到带 user:profile scope 的 OAuth token，不然连 org UUID 都取不到，GrowthBook 门直接判死。第三关，远程开关 tengu_ccr_bridge 放行。此外还有版本下限 tengu_bridge_min_version 和切 v2 通道的开关 tengu_bridge_repl_v2。</p>
        <p>顺便看一眼注释里藏着的绝活：作者特意写成了「正三元表达式」，绝不写成 if (!feature(...)) return。为什么？因为否定写法骗不过打包器的死代码消除，内联的字符串字面量（比如开关名）还是会漏进外部构建包里。连写 if 还是写三元表达式，都是门控工程的一部分。</p>
        <h2 id="channels">三、两代通道：v1 WebSocket 与 v2 SSE</h2>
        <p>别以为底层就一条 WebSocket 走到底，翻代码会发现传输通道其实分了两代。</p>
        <p>v1 是 Session-Ingress WebSocket，地址由 buildSdkUrl 拼出来：生产环境走 wss://&lt;host&gt;/v1/session_ingress/ws/&lt;sessionId&gt;，本地直连 session-ingress 时走 ws:// 配 /v2/。v2（CCR code sessions）则换成了 HTTP 加 SSE：先调 POST /v1/code/sessions/&lt;id&gt;/worker/register 领一个 worker epoch，读下行事件流走 {'{base}'}/worker/events/stream（SSE，支持 from_sequence_num 和 Last-Event-ID 断点续传），上行写数据、发心跳、报状态全走 CCRClient，默认每 20 秒发一次 heartbeat。</p>
        <p>到底走 v1 还是 v2，默认听服务端下发（work secret 里的 use_code_sessions 字段），CLI 这边也能设环境变量 CLAUDE_BRIDGE_USE_CCR_V2 强切 v2。还要注意，v2 端点会严格校验 JWT 里的 session_id 声明和 worker 角色，拿普通 OAuth token 直接撞过去肯定被拒，因为这两样声明它都没有。</p>
        <h2 id="standalone">四、独立模式 vs 内嵌模式，以及 JWT 续命</h2>
        <p>跑起这座桥有两种姿势。</p>
        <p>一种是独立模式，命令行直接敲 claude remote-control，核心逻辑都在整整 3,000 行的 bridgeMain.ts 里。流程很利落：先 POST /v1/environments/bridge 注册本机环境（带上客户端生成的 bridgeId 和 environmentId，幂等设计）→ 死循环 POST /v1/environments/&lt;id&gt;/work/poll 等服务端派活 → 拿到 type: &apos;session&apos; 的活就 ack → 按 spawnMode 挑好工作目录 → 拉起本地 CLI 子进程（用 --sdk-url 指向 ingress，子进程自带 v1 WS 或 v2 SSE 配 CCRClient）→ 会话跑完按模式决定拆桥还是继续等下一单。优雅退出时调 DELETE /v1/environments/bridge/&lt;id&gt; 注销，带 --session-id 断线续接则走 POST /v1/environments/&lt;id&gt;/bridge/reconnect。</p>
        <p>另一种是内嵌模式：就在你正在聊的 REPL 里敲 /remote-control（简写 rc），直接把当前会话镜像上 claude.ai。它靠 replBridge.ts 里的进程内桥接，你在本地键盘敲的字和网页上发的字，实时驱动同一个会话。</p>
        <p>跑得久了 token 过期怎么办？jwtUtils.ts 管的就是这摊事。会话 ingress token 是 JWT（可带 sk-ant-si- 前缀），createTokenRefreshScheduler 会在到期前 5 分钟主动续命：失败就等 60 秒重试，最多连败 3 次放弃；成功后再排一个 30 分钟后的跟进刷新。刷新时通过 getAccessToken() 换取 OAuth token 塞给传输层——独立模式直接写进子进程 stdin，内嵌 REPL 桥则触发 WebSocket 重连。里面还加了个代际计数器，专门防止老旧的慢请求反过来覆盖掉刚刷出来的新 token。</p>
        <h2 id="spawn">五、三种分发模式：隔离还是互踩？</h2>
        <p>多个远程会话落到你同一台电脑上，到底该放哪个目录里跑？src/bridge/types.ts 第 50 行起的注释把三种模式的利弊写得直白极了：</p>
        <blockquote>
          <p>How `claude remote-control` chooses session working directories. - `single-session`: one session in cwd, bridge tears down when it ends - `worktree`: persistent server, every session gets an isolated git worktree - `same-dir`: persistent server, every session shares cwd (can stomp each other)</p>
        </blockquote>
        <p>single-session 最省心：就在当前目录跑一单，跑完直接拆桥收工。worktree 是持久驻留模式，每来一个新会话就给它切一个隔离的 git worktree（createAgentWorktree(&quot;bridge-&lt;sessionId&gt;&quot;)），不过为了照顾老习惯，「预创建的初始会话」依然留在你敲 rc 的 config.dir 目录里。same-dir 也是持久服务器，所有会话挤在同一个 cwd 里——注释连客气话都省了，直接写着 can stomp each other（会互相踩脚）。单会话默认超时 24 小时（DEFAULT_SESSION_TIMEOUT_MS）。</p>
        <h2 id="permission">六、本地要干活，网页弹审批：control_request 往返</h2>
        <p>整座桥最精彩的一环，是远程权限审批是怎么跑通的。</p>
        <p>当本地子进程 CLI 要执行一条敏感工具调用时，它往 stdout 的 JSON 流里吐出一条 control_request（subtype 是 can_use_tool，带着 tool_name、input、tool_use_id）。桥在 sessionRunner.ts 第 422 行截获它，调 onPermissionRequest 把请求转发给服务端，同时把会话状态推成 requires_action。另一头，claude.ai 网页上立刻弹出审批框；等你点下允许或拒绝，服务端发回 control_response，结构就一个 behavior 字段（{'{behavior: &apos;allow&apos; | &apos;deny&apos;}'}，定义在 bridgePermissionCallbacks.ts 第 3 行起，isBridgePermissionResponse 也只验这个字段）。桥收到后再走 sendPermissionResponseEvent 写回本地会话，子进程这才放行继续跑。万一网页那边反悔想撤回待批请求，还有一条 control_cancel_request 兜底。</p>
        <p>回头对照 M08 的本地审批流水线，其实解决的是同一个问题，只是把终端里那个弹窗搬到了千里之外的浏览器里——往返一趟，本地稳稳等着。</p>
        <h2 id="web-ops">七、网页到底能遥控哪些动作</h2>
        <p>网页端也不是想干啥就干啥，能发的控制指令全收在 bridgeMessaging.ts 的 handleServerControlRequest 白名单里，一共五种 control_request 子类型：</p>
        <p>initialize（握手必回成功，不然服务端大概 10 到 14 秒就把连接掐了；回包里 commands、models、account 全留空，注释说明「the REPL handles commands, models, and account info itself」）、set_model（远程切模型）、set_max_thinking_tokens（改思考 token 上限）、set_permission_mode（改权限模式；如果 daemon 场景没注册回调就直接回 error，绝不假装成功）、interrupt（紧急打断当前回合）。</p>
        <p>除此之外，网页当然能发普通 user 消息，包括带图片块的 prompt。这里有个挺细的坑：inboundMessages.ts 会专门把 iOS 和 web 客户端发来的驼峰字段 mediaType 归一化成 media_type，不然一个坏掉的图片块就能把整条会话毒废。如果本地开的是 outbound-only（单向只读镜像）模式，那除了 initialize 握手之外，所有试图修改状态的请求一律弹回报错：「This session is outbound-only. Enable Remote Control locally to allow inbound control.」</p>
        <h2 id="design">八、拆完 33 个文件留下的五条脉络</h2>
        <ul>
          <li><strong>双代传输平滑演进。</strong>从 v1 WebSocket 过渡到 v2 HTTP + SSE，由服务端按会话切流，靠 from_sequence_num 和 Last-Event-ID 保住断点续传。</li>
          <li><strong>长连接鉴权靠提前续命 + 代际防覆盖。</strong>过期前 5 分钟刷新，失败 60 秒重试最多 3 次，成功后 30 分钟跟进，代际计数器防并发写脏。</li>
          <li><strong>工作目录三选一，隔离自己拍板。</strong>worktree 互不干扰，same-dir 共享但会互踩，single-session 一锤子买卖。</li>
          <li><strong>远程审批就是把弹窗搬上云。</strong>本地吐 can_use_tool、状态置 requires_action、网页点完写回 control_response，闭环极干净。</li>
          <li><strong>网页遥控严格走白名单。</strong>五条控制指令加普通消息，单向镜像模式直接锁死所有可变操作。</li>
        </ul>
      </React.Fragment>
    ),
  },
];

export const APPENDIX_CHAPTER = {
  id: 'appendix',
  code: '附录',
  track: 'appendix',
  title: '附录——数字核对、速查表与未核实清单',
  words: 2250,
  outline: [
    { id: 'appendix-counts', label: '数字核对表' },
    { id: 'appendix-commands', label: '隐藏命令速查' },
    { id: 'appendix-env', label: '环境变量与 CLI 参数速查' },
    { id: 'appendix-gates', label: '三层门控速查' },
    { id: 'appendix-source-map', label: '知识点—源码对照' },
    { id: 'appendix-unverified', label: '未核实清单' },
  ],
  body: (
    <React.Fragment>
      <h2 id="appendix-counts">数字核对表</h2>
      <p>下面这些数字全是我把仓库克隆到本地（核对日期 2026-11-18，对应单提交 b78dd22）一行行跑命令数出来的。README 里的数往往按注册数或目录概数算，我这边按文件数或顶层条目数算，口径不同才对不上，并不是谁在瞎写：</p>
      <ul>
        <li><strong>TypeScript 源文件。</strong>README 写 1,987 个，我跑 find src -name *.ts -o -name *.tsx 数出来也是 1,987 个，完全吻合。</li>
        <li><strong>工具。</strong>README 写 53 个。src/tools/ 下面确实有 53 个目录，但 shared/ 和 testing/ 不是工具，真实工具目录是 51 个。注册表 getAllBaseTools() 里无条件常驻的只有 21 个，其余靠 feature() 开关、USER_TYPE 和环境变量展开。另外 tools.ts 里引用的 5 个工具目录在还原仓库里不存在（SuggestBackgroundPRTool、PushNotificationTool、SubscribePRTool、CtxInspectTool、ListPeersTool），是 feature() ? require() : null 做死代码消除的产物。</li>
        <li><strong>斜杠命令。</strong>README 写 87 个。src/commands/ 下实测 102 个条目：87 个子目录加 15 个顶层文件（12 个 .ts，加上 install.tsx、statusline.tsx、ultraplan.tsx）。注册表 COMMANDS() 里无条件列出的只有 70 个，其余按条件展开；另有 INTERNAL_ONLY_COMMANDS（仅 USER_TYPE 是 ant 且非 demo 时加入，含 bughunter、autofix-pr、teleport、ctx_viz 等）。</li>
        <li><strong>终端 UI 组件。</strong>README 写 148 个，src/components/ 顶层数出 146 个条目。差 2 的原因未核实。</li>
        <li><strong>Hooks。</strong>README 写 87 个，src/hooks/ 顶层是 85 个条目（83 个文件加 notifs/、toolPermission/ 两个子目录）。差 2 的原因未核实。再次提醒：src/hooks/ 是 React Hooks，生命周期 Hooks 写在 src/utils/hooks.ts 里，共 27 个事件。</li>
        <li><strong>Bridge。</strong>README 写 31 个文件，实测 src/bridge/ 有 33 个文件；仓库自己的 docs/06 写的也是 33 个，跟我数的一致。</li>
        <li><strong>feature 开关。</strong>README 列了约 50 个核心开关，全仓 grep 出来 89 个不重复的 feature(…) 开关名，多出来的大多是基础设施开关（如 IS_LIBC_MUSL、PERFETTO_TRACING）。</li>
        <li><strong>主入口行数。</strong>src/main.tsx 4,690 行，src/query.ts 1,729 行，src/QueryEngine.ts 1,295 行，全部由 wc -l 实测。</li>
      </ul>
      <h2 id="appendix-commands">隐藏命令速查</h2>
      <p>分成两拨：第一拨卡在编译开关上，外部版根本看不见；第二拨只向 Anthropic 内部员工（USER_TYPE === ant）开放。清单源自仓库 docs/05，命令名和开关名我都对着源码注册表核了一遍：</p>
      <ul>
        <li><strong>/buddy，开关 BUDDY。</strong>宠物系统，见 M02。注意：hatch、pet、card、mute、unmute 五个子命令仅见于 docs/01 表格，src/commands/buddy/ 在还原树里不存在，实现无法核实。</li>
        <li><strong>/proactive，开关 PROACTIVE / KAIROS。</strong>主动自主模式。</li>
        <li><strong>/assistant，开关 KAIROS。</strong>持久助手模式，见 M03。</li>
        <li><strong>/brief，开关 KAIROS / KAIROS_BRIEF。</strong>简报模式。</li>
        <li><strong>/bridge，开关 BRIDGE_MODE。</strong>远程控制桥接，见 M06。</li>
        <li><strong>/voice，开关 VOICE_MODE。</strong>语音模式。</li>
        <li><strong>/ultraplan，开关 ULTRAPLAN。</strong>云端深度规划，见 M04。</li>
        <li><strong>/fork，开关 FORK_SUBAGENT。</strong>子代理分叉。</li>
        <li><strong>/peers，开关 UDS_INBOX。</strong>对等通信，走 Unix Domain Socket。</li>
        <li><strong>/workflows，开关 WORKFLOW_SCRIPTS。</strong>工作流脚本。</li>
        <li><strong>/teleport，内部。</strong>把会话在远程和本地间传送，Ultraplan 的底座。</li>
        <li><strong>/ctx_viz，内部。</strong>上下文可视化。</li>
        <li><strong>/mock-limits 与 /reset-limits，内部。</strong>模拟与重置速率限制。</li>
        <li><strong>/bughunter 与 /autofix-pr，内部。</strong>内部 Bug 猎人与自动修 PR。</li>
      </ul>
      <h2 id="appendix-env">环境变量与 CLI 参数速查</h2>
      <p>从仓库 README 的大表里挑出和正文直接相关的条目，完整版可以去 README 末尾展开看；凡是标了行号的，都是我这轮逐行翻代码核实过的：</p>
      <ul>
        <li><strong>CLAUDE_CODE_COORDINATOR_MODE。</strong>开 Coordinator 模式，见 M05。光设这个不够，编译时 COORDINATOR_MODE 开关也得开着。</li>
        <li><strong>CLAUDE_CODE_PROACTIVE。</strong>主动模式。</li>
        <li><strong>CLAUDE_CODE_BRIEF。</strong>简报模式。</li>
        <li><strong>CLAUDE_CODE_DISABLE_AUTO_MEMORY。</strong>关掉自动记忆。</li>
        <li><strong>CLAUDE_CODE_MAX_OUTPUT_TOKENS。</strong>最大输出 token。</li>
        <li><strong>CLAUDE_CODE_IDLE_THRESHOLD_MINUTES。</strong>空闲阈值，默认 75 分钟。</li>
        <li><strong>ANTHROPIC_MODEL。</strong>模型覆盖，优先级排第三档（src/utils/model/model.ts 第 49 行起）。</li>
        <li><strong>CLAUDE_CODE_SIMPLE=1。</strong>极简模式，工具池缩成 Bash、FileRead、FileEdit 三个（src/tools.ts 的 getTools）。</li>
        <li><strong>DISABLE_COMPACT / DISABLE_AUTO_COMPACT。</strong>分别关掉手动和自动压缩（src/services/compact/autoCompact.ts）。</li>
        <li><strong>CLAUDE_STREAM_IDLE_TIMEOUT_MS。</strong>流式闲置看门狗超时，默认 90,000 毫秒（src/services/api/claude.ts）。</li>
        <li><strong>CLAUDE_CODE_SESSIONEND_HOOKS_TIMEOUT_MS。</strong>SessionEnd hook 超时，默认 1,500 毫秒（src/utils/hooks.ts）。</li>
        <li><strong>--model &lt;model&gt;。</strong>指定当前会话模型，传别名（sonnet、opus）或全名都行（src/main.tsx 第 999 行）。</li>
        <li><strong>--max-turns &lt;turns&gt;。</strong>只在 --print 模式下生效，无默认值（src/main.tsx 第 982 行）。</li>
        <li><strong>--dangerously-skip-permissions / --allow-dangerously-skip-permissions。</strong>前者直接跳过全部权限检查，后者只解禁该选项、不默认开启（src/main.tsx 第 982 行）。</li>
        <li><strong>--teleport [session]。</strong>恢复传送会话。</li>
        <li><strong>--remote [description]。</strong>创建远程会话。</li>
        <li><strong>--assistant / --proactive / --brief。</strong>对应上面三种模式的 CLI 参数。</li>
        <li><strong>--agent-teams。</strong>多代理团队。</li>
      </ul>
      <h2 id="appendix-gates">三层门控速查</h2>
      <p>翻源码遇到任何奇怪的功能开关，先拿这三层对一遍号，就知道它到底卡在哪儿：</p>
      <ul>
        <li><strong>第一层，编译时开关 feature()。</strong>构建时决定代码包不包进来，没选中的直接死代码消除。README 列了约 50 个核心开关，实测 grep 出 89 个不同开关名。工具注册表里的 feature() ? require() : null 就是最直接的现场证据。</li>
        <li><strong>第二层，运行时 USER_TYPE。</strong>环境变量区分 ant 和 external。ant 是内部员工，全功能解锁，GrowthBook 20 分钟刷一次；external 是外部用户，裁剪版，6 小时刷一次。全仓 200 多处专属检查，认的就是 process.env.USER_TYPE === ant。默认模型也按身份分级：ant、Max、Team Premium 默认 Opus，其余默认 Sonnet 4.6。</li>
        <li><strong>第三层，GrowthBook 远程开关。</strong>带 tengu_ 前缀的动态开关，不用发版随时改。Kairos 是 tengu_kairos，做梦阈值是 tengu_onyx_plover，Ultraplan 模型是 tengu_ultraplan_model，Bridge 是 tengu_ccr_bridge，会话记忆是 tengu_session_memory。</li>
      </ul>
      <h2 id="appendix-source-map">知识点—源码对照</h2>
      <p>全书每一条核心结论，都能直接顺着下面这份索引摸到具体文件和行号：</p>
      <ul>
        <li><strong>启动链。</strong>src/dev-entry.ts（MACRO 宏、缺失导入门禁）；src/main.tsx:585（main()）、:1039（Kairos 检查）、:1933（setup()）、:3140（launchRepl）。</li>
        <li><strong>一次问答的循环。</strong>src/query.ts:219（query()）、:241（queryLoop()）、:552（tool_use 是唯一信号）、:1382（runTools 入口）、:1714（拼回下一轮）；src/QueryEngine.ts:1186（ask()）、:177（类注释）。</li>
        <li><strong>流式与上下文。</strong>src/query/deps.ts:23（callModel 默认实现）；src/services/api/claude.ts:1818（原始流式请求，O(n²) 注释）、:709（非流式回退）；src/QueryEngine.ts:284（system prompt 拼装）；src/utils/api.ts:437（appendSystemContext）、:449（prependUserContext）。</li>
        <li><strong>会话与压缩。</strong>src/utils/sessionStorage.ts:199（保存路径）、:1408（recordTranscript）；src/services/compact/autoCompact.ts:33（阈值公式）；src/services/compact/compact.ts:330（压缩后消息顺序）；src/commands/compact/index.ts（手动 /compact）。</li>
        <li><strong>模型选择。</strong>src/constants/prompts.ts:118（模型 ID 常量）；src/utils/model/model.ts:49（优先级）、:178（默认模型分等级）。</li>
        <li><strong>工具注册与接口。</strong>src/tools.ts:184（getAllBaseTools）、:259（filterToolsByDenyRules）；src/Tool.ts:362（Tool 接口）、:748（buildTool）。</li>
        <li><strong>四个工具。</strong>src/tools/BashTool/BashTool.tsx（超时、后台、只读判定）；src/tools/FileReadTool/limits.ts、src/tools/FileWriteTool/FileWriteTool.ts:196（先读后写）；src/tools/AgentTool/runAgent.ts:248；src/services/mcp/client.ts:1744（fetchToolsForClient）。</li>
        <li><strong>Hooks 与权限。</strong>src/utils/hooks.ts:166（超时常量）、:1006（stdin 写入）；src/schemas/hooks.ts:211（HooksSchema）；src/types/permissions.ts:15（五种模式）；src/services/tools/toolExecution.ts:599（审批流水线）；src/utils/settings/types.ts:41（PermissionsSchema）。</li>
        <li><strong>三层门控。</strong>src/tools.ts:15（条件 require）、:199（ant 专属工具）；src/commands/ultraplan.tsx（恒为 false 的 isEnabled）；src/utils/permissions/bypassPermissionsKillswitch.ts。</li>
      </ul>
      <h2 id="appendix-unverified">未核实清单</h2>
      <p>写技术拆解最怕装全知。下面这 22 条，都是我核对时没读完、还原树里缺了文件、或者看了但不敢把话说死的点，坦坦荡荡全列在这儿，方便你接着挖，也免得被不完整的信息误导：</p>
      <ul>
        <li><strong>压缩摘要用哪个模型跑。</strong>在 src/services/compact/compact.ts 里 grep haiku、queryWithModel、queryHaiku 均无命中，摘要模型未确认。</li>
        <li><strong>各模型 max_input_tokens 的具体取值表。</strong>在 src/utils/model/modelCapabilities.ts，未逐项读出。</li>
        <li><strong>交互模式下是否存在其他硬性轮数上限。</strong>--max-turns 仅 print 模式、无默认值已核实；但 TOKEN_BUDGET 特性（src/query.ts 约 1300–1350 行的 checkTokenBudget）的预算续跑与提前停止逻辑未深读，不能断言「交互模式完全无限轮」。</li>
        <li><strong>--resume 按 session ID 恢复的完整分支。</strong>只读到「先试文件路径，ENOENT 再按 ID 处理」（src/main.tsx:3634），ID 分支的后续代码未读完。</li>
        <li><strong>system prompt 的具体内容来源。</strong>fetchSystemPromptParts 内部拼接细节（src/constants/prompts.ts 中各段落的取舍）未读。</li>
        <li><strong>components/ 差 2 与 hooks/ 差 2 的原因。</strong>README 写 148/87，实测顶层条目 146/85，差 2 的原因未核实（未递归数子目录文件）。</li>
        <li><strong>README「53 个工具」的计数方法。</strong>与目录数 53 一致是强证据，但未找到 README 生成脚本或计数注释；testing/ 下的 TestingPermissionTool 是否计入官方口径未核实（它只在 NODE_ENV === &apos;test&apos; 时注册）。</li>
        <li><strong>Bash 沙箱触发条件。</strong>shouldUseSandbox.ts 存在，但触发规则未细读。</li>
        <li><strong>canUseTool 的完整判定顺序。</strong>只确认了流水线骨架，未逐行读完 useCanUseTool.tsx 的全部判定分支与对话框交互细节。</li>
        <li><strong>Hook 的 prompt / agent / http 三种类型。</strong>只核实了 schema 层面的联合类型与 command 类型的执行路径，其余三种类型的运行时行为未核实。</li>
        <li><strong>/compact 的摘要模型与 token 预算。</strong>只确认了它调 compactConversation() 且先跑 microcompact，未核实摘要用哪个模型、摘要长度上限。</li>
        <li><strong>子代理结果回流的最终形态。</strong>确认了 runAgent 是异步生成器、父级逐条消费、转后台后重跑，但未核实最终返回给父级模型的那条结果文本具体由哪段代码拼装。</li>
        <li><strong>/buddy 子命令实现。</strong>src/commands.ts 第 118 行引用 ./commands/buddy/index.js，但 src/commands/buddy/ 目录不存在。hatch、pet、card、mute、unmute 五个子命令与孵化时的模型调用（名字、性格如何生成）只有 docs/01 的表格声称，源码无文件可对。</li>
        <li><strong>气泡台词是谁生成的。</strong>REPL.tsx 每回合结束后调 fireCompanionObserver，但该函数在全树无定义、无 import；AppStateStore 注释指向的 src/buddy/observer.ts 也不存在。台词是模型现场生成、模板拼接还是规则触发，均无法核实。</li>
        <li><strong>Kairos 的 GrowthBook 门与团队初始化。</strong>main.tsx 引用的 src/assistant/gate.ts（isKairosEnabled）与 initializeAssistantTeam()、getAssistantSystemPromptAddendum()、isAssistantForced()、markAssistantForced() 在 14 行的 src/assistant/index.ts 里均不存在。五层检查中的第四层（远程开关名是否为 tengu_kairos）只能从注释推断，无法对文件核实。</li>
        <li><strong>settings.json 的 assistant: true 开关。</strong>此前说法称 Kairos 检查之一是 settings.json 的 assistant 标志；在树里 isAssistantMode() 只读 CLAUDE_CODE_ASSISTANT_MODE 环境变量，未找到任何 settings 字段。应视为未核实（可能是旧版行为或另一处未被还原）。</li>
        <li><strong>三个 permanent cron 任务的真身。</strong>cronTasks.ts 注释只给出名字 catch-up、morning-checkin、dream，并指明由 src/assistant/install.ts 写入；该文件不存在（src/assistant/ 仅 3 个文件），三者的 cron 表达式、prompt 内容、首次安装时机均无法核实。</li>
        <li><strong>主动模式 tick 的发出节奏。</strong>useProactive.ts 只是返回 {'{active: false, paused: false}'} 的 stub；REPL.tsx 的 onSubmitTick、onQueueTick 接在这个 stub 上。tick 每多久发一次、由什么计时器驱动，在树里无实现。只核实了系统提示里的 tick 语义与 SleepTool 的用法。</li>
        <li><strong>UltraplanChoiceDialog 组件。</strong>REPL.tsx 挂载了它（plan、sessionId、taskId 三个 props），但全树找不到该组件文件。「传回本地后如何执行 plan（是直接当作用户消息发进会话，还是走 ExitPlanMode 的本地执行）」无法核实。</li>
        <li><strong>Bridge 细节未深挖。</strong>trustedDevice.ts、workSecret.ts（除 URL 生成与 registerWorker 外）、replBridge.ts（2,406 行，仅抽查了关键段）、remoteBridgeCore.ts（1,008 行，仅抽查了控制请求收发）未逐行读完；v1 WebSocket 断线重连的退避参数、--session-id 续接的完整流程未核实。</li>
        <li><strong>Buddy 物种名编码的「撞名」说法。</strong>types.ts 的注释称「One species name collides with a model-codename canary in excluded-strings.txt」，但树里未找到 excluded-strings.txt，具体是哪个物种名撞了哪串代号无法核实。</li>
        <li><strong>autoDream 的 isForced()。</strong>autoDream.ts 中 isForced() 硬编码返回 false，注释称是 ant-only 测试覆盖——外部构建里强制触发路径不存在，属实（代码即证据），但「ant 构建里它返回什么」无法核实。</li>
      </ul>
    </React.Fragment>
  ),
};

/* 阅读顺序（与 CHAPTERS 数组的书写顺序无关）：开篇 → 实战上手 → 源码精读 → 附录 */
const READING_ORDER = [
  'm01',
  'p01',
  'p02',
  'p03',
  'p04',
  'm02',
  'm03',
  'm04',
  'm05',
  'm06',
  'm07',
  'm08',
  'appendix',
];

export const ALL_CHAPTERS = READING_ORDER.map((id) =>
  [...CHAPTERS, APPENDIX_CHAPTER].find((c) => c.id === id),
).filter(Boolean);

export const chapterById = (id) => ALL_CHAPTERS.find((c) => c.id === id);

export const chapterIndex = (id) => ALL_CHAPTERS.findIndex((c) => c.id === id);
