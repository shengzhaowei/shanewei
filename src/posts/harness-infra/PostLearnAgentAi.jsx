import React from 'react';
import { Link } from '../../components/Link';
import { PostLayout, Heading } from '../../PostLayout';

const TOC_ITEMS = [
  { id: 'one-million-lines', label: '一百万行源码，怎么学' },
  { id: 'harness', label: 'Harness 到底管什么' },
  { id: 'card-pack', label: '为什么做成一包卡片' },
  { id: 'mini-replica', label: '迷你复刻，逐行对上' },
  { id: 'compare-five', label: '五张卡放在一起看' },
  { id: 'how-to-learn-source', label: '学源码的方法' },
];

const REFERENCES = [
  {
    href: 'https://www.learnagentai.top/',
    label: '图解 DSH · learnagentai',
    note: '本文讲的站点本身，首页是 Canvas 开包体验，撕开是五张卡',
  },
  {
    href: 'https://craftsail.com/',
    label: 'Craftsail 官网',
    note: '我参与创办的另一个产品，找异常爆款帖子并帮你起草',
  },
  {
    href: 'https://x.com/szw666888',
    label: 'shane wei 在 X 上',
    note: '我的 X 账号，关注方向里 AI Agents 和 AI Infra 都在列',
  },
];

const APPENDIX = [
  {
    id: 'numbers',
    title: '文中的数字出处',
    body: (
      <React.Fragment>
        <p>文里出现的数字都来自 learnagentai.top 站点本身的说明，截至 2026 年 12 月 29 日：图解 DSH 共 5 章 15 课；DSH 约一百万行，519 个文件 import（导入）Cordis；真实 Cordis 2693 行，迷你复刻约 680 行；14 组测试共 114 行输出逐行对上。后续站点更新后，数字以站点为准。</p>
      </React.Fragment>
    ),
  },
  {
    id: 'terms',
    title: '几个词的说法',
    body: (
      <React.Fragment>
        <p>Harness 直译是挽具、线束，放到 Agent 语境里指智能体运行框架——就是把模型、工具、上下文、权限这些东西组装起来，让它能安稳干活的那一层。Cordis 是 DSH 里被大量导入的基础框架，摸透它，基本就摸清了 DSH 的骨架。Canvas 则是网页画布技术，learnagentai 首页那个撕卡包动画就是拿它做的。</p>
      </React.Fragment>
    ),
  },
];

export const meta = {
  slug: 'learnagentai-dsh-harness',
  directory: 'harness-infra',
  title: "把一百万行源码做成一包卡片：图解 DSH 与 learnagentai 的做法",
  dek: "大型源码啃不进去，很多时候不是因为代码多难，而是连门把手都找不到。我把约一百万行的 DeepSeek Harness 拆成了一包可以撕开的卡片。",
  dateTime: "2026-12-29",
  date: "2026 年 12 月 29 日",
  readingTime: "约 5 分钟",
  metaDescription: "learnagentai.top 如何将约一百万行的 DeepSeek Harness 源码拆成 5 章 15 课、五张 Harness 对比卡与约 680 行迷你复刻，以及啃大型开源源码的实用方法。",
  link: { href: 'https://www.learnagentai.top/', label: 'learnagentai.top' },
};

export function PostLearnAgentAi() {
  return (
    <PostLayout
      {...meta}
      toc={TOC_ITEMS}
      references={REFERENCES}
      appendixSections={APPENDIX}
    >
      <p>不知道你有没有过这种经历：兴冲冲把一个明星开源仓库 clone 下来，点开目录一看，约一百万行代码，文件夹一层套一层，鼠标停在那里半天，压根不知道第一行该从哪读起。</p>
      <p>硬着头皮啃了两天，热乎劲一过，仓库就安安静静躺在硬盘角落里吃灰了。</p>
      <p>说实话，这种半途而废的事我干过太多次。所以这次决定认真拆一拆 DeepSeek Harness（简称 DSH）的时候，我没急着埋头硬读，而是先反问了自己一句：能不能把这一百万行代码，做成一个让人愿意点开、而且点开了还想往下翻的东西？</p>
      <p>最后折腾出来的，就是 <a href="https://www.learnagentai.top/" target="_blank" rel="noopener noreferrer">learnagentai.top</a>——一个图解 DSH 源码的小站，一共 5 章 15 课。它的首页没放冷冰冰的目录，而是拿 Canvas（网页画布）做了个开包体验：你就像撕一包实体卡一样把包装撕开，里头掉出五张卡。这篇就顺手聊聊我为什么这么折腾、Harness 到底在管什么，以及做完这个站之后，我自己攒下来的一套啃源码办法。</p>

      <Heading id="one-million-lines">一百万行源码，怎么学</Heading>
      <p>先把体量摊开说清楚。DSH 约一百万行，肯定不是一个周末能从头读到尾的规模。更有意思的是它的依赖结构：整个仓库里，有 519 个文件都 import（导入）了 Cordis。</p>
      <p>519 个文件指向同一个名字，这意味着什么？</p>
      <p>意味着 Cordis 这个基础框架，就是整座大楼的承重骨架，几乎每个角落都在靠它撑着。如果你随便挑一个业务功能文件开读，不出两行准会撞上 Cordis 的概念，骨架没弄懂，后头看什么都像隔着一层雾。</p>
      <p>这也是我踩过坑后特别认的一条经验：啃大型源码，别从业务功能切入，先找骨架。把那个被到处导入的核心东西拎出来吃透，剩下的代码就会从天书变成填空题。learnagentai 的 5 章 15 课就是照这个顺序排的：先搭骨架，再拆机制，最后才落到具体的组装方式上。每一课只啃一个机制，读完手里多一块拼图，15 块拼全了，整个项目的轮廓自然就浮出来了。</p>
      <p>图解在这里真不是为了好看。代码是线性的，从第一行顺着往下滚，可系统的运行结构是网状的——谁依赖谁、谁调了谁、数据怎么绕一圈流回来，全靠脑子硬画图，画着画着准乱。把结构直接画出来，把机制做成能一步步跟着走的图解，等于把脑子里那张草图外包给页面，省下来的精力，全留给真正需要想明白的地方。</p>

      <Heading id="harness">Harness 到底管什么</Heading>
      <p>顺手聊聊 Harness 这个词。第一次听到的人多半会愣一下——它原意是挽具，就是套在马身上、把马和马车连在一起的那套装备。放到 Agent（智能体）的语境里，它指的是智能体运行框架。</p>
      <p>想一想就明白了：模型本身其实只会干一件事，给它输入，它吐输出。它不会自己翻本地文件，不会自己调外部工具，不会记着超长上下文，也不会给自己画权限红线。把模型和这一堆脏活累活组装到一起，让它能安稳地把一整件事干完的那一层，就是 Harness。</p>
      <ul>
        <li><strong>管上下文。</strong>哪些信息该塞进模型的窗口，哪些不该进，聊太长了怎么压缩。</li>
        <li><strong>管工具。</strong>模型想调工具时，怎么校验参数、怎么实际执行、结果怎么喂回去。</li>
        <li><strong>管循环。</strong>想一步、做一步、看结果、再想一步，这个圈怎么转、什么时候该停。</li>
        <li><strong>管边界。</strong>哪些动作可以直接放行，哪些必须让人点确认，半路报错了怎么兜底。</li>
      </ul>
      <p>把这四件事想通，你也就明白为什么同一个底层模型，套在不同的产品壳子里，用起来能差出十万八千里。模型决定了天花板在哪，Harness 决定了你手里到底能拿到多少。我在本站写过 <Link to="/posts/mini-agent-100-lines">100 行代码写一个 Agent</Link>，那是 Harness 瘦到只剩骨头的最小形态；而像 DSH 这样约一百万行的体量，是把同一套逻辑铺到了工业级。两头对照着看，特别有意思——你能一眼分清，哪些机制从玩具阶段就离不开，哪些是规模涨上去之后不得不补的防线。</p>

      <Heading id="card-pack">为什么做成一包卡片</Heading>
      <p>回到首页那个设计。撕开 learnagentai 的卡包，里面是五张卡：DeepSeek Harness、Pi、Codex、Claude Code、LangChain，另外附了一份 5 Harness 机制对比。</p>
      <p>有人可能会觉得，学技术还搞什么撕卡包，是不是有点花里胡哨？</p>
      <p>讲真，啃源码最大的敌人往往不是智力门槛，而是无聊和畏难。你点开一个网站，迎面拍过来一份 15 课的文字目录，脑子里第一反应通常是「好多啊，先收藏，以后再看」——然后就没有以后了。可如果首页是一包可以动手撕开的卡，撕完露出五张不一样的卡片，人的本能是想顺手翻开看看每张写了啥。好奇心先动起来，学习才真的开始了。</p>
      <p>而且卡片这个形态还有一层小心思：它天然带着「收集」和「对照」的感觉。五张卡对应五个不同的 Harness，并排摊开在眼前，你下意识就会拿它们互相打量——上下文各自怎么管？工具怎么调？主循环怎么收尾？对比真是最好的老师。单看一个项目，你很难分清哪些设计是作者的个人癖好，哪些是整个行业沉淀下来的共识；五个摆到一张桌子上，共识和取舍自己就分得清清楚楚。</p>
      <p>这也顺带踩在我做内容的一贯思路上。我在<Link to="/posts/seo-to-geo-cited-by-ai">从 SEO 到 GEO 那篇文章</Link>里聊过，结构化的内容能同时照顾到人和机器。一张卡一个主题，一课一个机制，人读着不累，AI 真来引用的时候也摘得准。</p>

      <Heading id="mini-replica">迷你复刻，逐行对上</Heading>
      <p>图解画完，我总觉得还差一口气，于是又在 learnagentai 里加了件更折腾的事：迷你复刻。</p>
      <p>真实的 Cordis 源码有 2693 行，我们专门写了一个约 680 行的迷你版，把核心机制原样留下来，边边角角的工程胶水全砍掉。写完不算完，又拿 14 组测试去跑它，最后 114 行输出和真实版本逐行对上。</p>
      <p>为什么要费这个劲？因为「看懂了」和「写得出来」之间，隔着的真是一条大沟。看图解的时候你一路点头，觉得自己门儿清；真把编辑器打开让你自己复述一遍，马上就会卡壳——这个状态到底存哪？那个回调是什么时机触发的？边界条件怎么处理？680 行对着 2693 行，砍掉的是庞大工程里的冗余，留下的全是机制的骨头。至于那 114 行逐行对上的测试输出，其实就是给「我真懂了」留一份铁证，免得陷入自我感觉良好的错觉。</p>
      <p>说实话，这套活干起来比单纯看代码慢得多，刚开始写的时候也挺别扭。但我还是真心建议所有想啃源码的朋友试一次：别想着抄完整个大仓库，挑出它的骨架，亲手敲一个迷你版，再用测试验一验。骨架摸透了，剩下的血肉，你随时都能自己长回去。</p>

      <Heading id="compare-five">五张卡放在一起看</Heading>
      <p>整个 learnagentai 里，我自己最常翻回去看的，其实是五张卡加上那份机制对比。</p>
      <p>DeepSeek Harness、Pi、Codex、Claude Code、LangChain，五个项目背后是五个团队、五套约束下的不同取舍。把它们在同一个机制上的解法并排摆在一起，分歧一眼就能看出来：有的把上下文管得极严，有的愿意给模型留更大的发挥空间；有的在工具调用上设了层层校验，有的干脆走极简路线。</p>
      <p>这么一比，平时大家爱挂在嘴边的「最佳实践」四个字，一下子就被拆散了。原来根本没有什么放之四海而皆准的唯一正解，有的只是不同场景下的不同权衡。看清每个选择背后要付什么代价，下回轮到你自己写 Agent 时，你做的就不是照猫画虎，而是心里有底的工程判断。之前写 <Link to="/posts/multi-agent-guide">Multi-Agent 那篇文章</Link>的时候，我也是拆了六个开源项目并排对比，那次就深有体会——横向拆解加对比，比埋头死磕单个仓库收获大太多了。</p>

      <Heading id="how-to-learn-source">学源码的方法</Heading>
      <p>写到尾声，把这套折腾出来的土办法收拢一下：面对大型源码，先别一头扎进功能里，先找骨架，那个被到处 import 的模块往往就是入口；接着按机制拆课，一次只啃透一件事，别贪多；图解和卡片不是为了炫技，是为了把脑子里理不清的网状结构摊平在眼前；最后，一定亲手复刻一个迷你版，拿测试一行行对上，才算真装进自己脑子里。</p>
      <p>如果你正好对 Agent 运行框架好奇，或者硬盘里也躺着几个一直没啃动的开源仓库，不妨去 <a href="https://www.learnagentai.top/" target="_blank" rel="noopener noreferrer">learnagentai.top</a> 撕一包卡试试。5 章 15 课，不算长，每一课都是我把那一百万行一点点嚼碎了端上来的。逛完一圈再回头打开 DSH 的源码，你会发现它不再是一堵让人发怵的墙，而是一张你已经认得大半的地图。</p>
    </PostLayout>
  );
}

export default PostLearnAgentAi;
