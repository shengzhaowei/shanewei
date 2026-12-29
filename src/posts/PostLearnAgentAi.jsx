import React from 'react';
import { Link } from 'react-router-dom';
import { PostLayout, Heading } from '../PostLayout';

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
        <p>这篇文章里出现的数字，都来自 learnagentai.top 站点本身的说明，截至 2026 年 12 月 29 日：图解 DSH 共 5 章 15 课；DSH 约一百万行，519 个文件 import（导入）Cordis；真实 Cordis 2693 行，迷你复刻约 680 行；14 组测试共 114 行输出逐行对上。站点内容更新后，数字以站点为准。</p>
      </React.Fragment>
    ),
  },
  {
    id: 'terms',
    title: '几个词的说法',
    body: (
      <React.Fragment>
        <p>Harness 直译是挽具、线束，在 Agent 语境里指智能体运行框架，就是把模型、工具、上下文、权限这些东西组装起来、让它能稳定干活的那一层。Cordis 是 DSH 里被大量导入的那个基础框架，理解它，就理解了 DSH 的骨架。Canvas 是网页里的画布技术，learnagentai 的首页用它做开包动画。</p>
      </React.Fragment>
    ),
  },
];

export function PostLearnAgentAi() {
  return (
    <PostLayout
      title="把一百万行源码做成一包卡片：图解 DSH 与 learnagentai 的做法"
      dek="源码学不进去，往往不是因为难，而是因为没有入口。我把 DeepSeek Harness 做成了一包可以撕开的卡。"
      dateTime="2026-12-29"
      date="2026 年 12 月 29 日"
      readingTime="约 5 分钟"
      metaDescription="learnagentai.top 如何把约一百万行的 DeepSeek Harness 源码图解成 5 章 15 课、五张卡与迷你复刻，讲清 Harness 管什么与学源码的方法。"
      link={{ href: 'https://www.learnagentai.top/', label: 'learnagentai.top' }}
      toc={TOC_ITEMS}
      references={REFERENCES}
      appendixSections={APPENDIX}
    >
      <p>学一个大型开源项目的源码，最难的往往不是代码本身，而是入口。你把仓库克隆下来，面对约一百万行代码，文件一个套一个，根本不知道第一行该看哪里。看两天，热乎劲过去了，仓库就躺在硬盘里吃灰。这种经历我有过太多次，所以当我决定认真学 DeepSeek Harness（简称 DSH）的时候，我先问了自己一个问题：能不能把这一百万行，做成一个让人愿意打开、打开了就停不下来的东西？</p>
      <p>答案就是 <a href="https://www.learnagentai.top/" target="_blank" rel="noopener noreferrer">learnagentai.top</a>，一个图解 DSH 源码的站点，5 章 15 课。它的首页不是目录页，而是一个 Canvas（网页画布）做的开包体验：你像撕一包卡片那样把包装撕开，里面是五张卡。这篇文章讲讲我为什么这么做，Harness 到底是个什么东西，以及我从这次实践里总结出的学源码的方法。</p>

      <Heading id="one-million-lines">一百万行源码，怎么学</Heading>
      <p>先说清规模。DSH 约一百万行，这不是一个周末能读完的体量。更关键的是它的结构：有 519 个文件 import（导入）了 Cordis，也就是说，Cordis 这个基础框架是整个项目的骨架，几乎每个角落都在用它。你如果从某个业务文件开始读，读两行就撞上 Cordis 的概念，不懂它，后面全是雾。</p>
      <p>这其实给了学源码一个很重要的提示：大型项目不要从功能读起，要从骨架读起。先找到那个被到处导入的东西，把它弄懂，剩下的文件就从天书变成了填空。learnagentai 的课程安排就是按这个逻辑排的，5 章 15 课，先讲骨架，再讲机制，最后才落到具体的组装方式上。每一课只讲一个机制，讲完你就多一块拼图，十五块拼完，整个项目的形状就出来了。</p>
      <p>图解的作用在这里很实在。源码是线性的，一行接一行，但系统的结构是网状的，谁依赖谁、谁调用谁、数据怎么流，靠读代码要在脑子里自己画图，画着画着就乱了。把结构画成图，把机制做成可以一步步看的图解，等于把脑子里那张草图外包给了页面，你只需要跟着走。</p>

      <Heading id="harness">Harness 到底管什么</Heading>
      <p>Harness 这个词，第一次听的人都会愣一下。它原意是挽具，就是套在马身上、把马和车连起来的那套装备。在 Agent（智能体）的语境里，Harness 指智能体运行框架：模型本身只会根据输入生成输出，它不会自己读文件、调工具、记上下文、管理权限。把模型和这些能力组装起来，让它能稳定地干一整件活的那一层，就是 Harness。</p>
      <ul>
        <li><strong>管上下文。</strong>什么信息进模型的窗口，什么不进，太长了怎么压缩。</li>
        <li><strong>管工具。</strong>模型想调工具的时候，怎么校验、怎么执行、结果怎么喂回去。</li>
        <li><strong>管循环。</strong>想一步、做一步、看结果、再想一步，这个循环怎么转、什么时候停。</li>
        <li><strong>管边界。</strong>哪些操作允许，哪些要人确认，出了错怎么兜底。</li>
      </ul>
      <p>理解了 Harness，你就理解了为什么同样的模型，放在不同的产品里表现天差地别。模型决定上限，Harness 决定你实际能拿到多少。我在本站写过<Link to="/posts/mini-agent-100-lines">100 行代码写一个 Agent</Link>，那是 Harness 的最小形态；而 DSH 这样一百万行的项目，是把这件事做到了工业级。把两者对照着看，你能清楚地看到，哪些机制是玩具阶段就有的，哪些是规模大了之后不得不加的。</p>

      <Heading id="card-pack">为什么做成一包卡片</Heading>
      <p>learnagentai 的首页是一个开包体验，撕开之后是五张卡：DeepSeek Harness、Pi、Codex、Claude Code、LangChain，外加一个 5 Harness 机制对比。为什么要这么设计？因为学源码最大的敌人不是难度，是无聊和畏难。你打开一个目录页，看到 15 课的列表，第一反应是「好多，以后再说」。但你撕开一包卡，看到五张设计精美的卡片，第一反应是想翻开看看每一张是什么。好奇心被勾起来了，学习就开始了。</p>
      <p>卡片这个形式还有一层用意：它暗示了「收集」和「对比」。五张卡是五个不同的 Harness，把它们并排放在一起，你自然会想比较：它们各自怎么管上下文，怎么调工具，循环怎么设计。对比是最好的老师，单独看一个项目，你分不清哪些是它的特色，哪些是所有 Harness 的共识；五个放在一起，共识和特色自己就分开了。</p>
      <p>这也和我做内容的整体思路有关。我在<Link to="/posts/seo-to-geo-cited-by-ai">从 SEO 到 GEO 那篇文章</Link>里说过，结构化的内容同时服务人和机器。卡片和章节就是最结构化的形态，每张卡一个主题，每课一个机制，人读着不累，AI 引用的时候也摘得准。</p>

      <Heading id="mini-replica">迷你复刻，逐行对上</Heading>
      <p>图解之外，learnagentai 还做了一件更硬核的事：迷你复刻。真实的 Cordis 有 2693 行，我们做了一个约 680 行的迷你版本，把核心机制保留下来，把边边角角砍掉。然后用 14 组测试去验它，114 行输出和真实版本逐行对上。</p>
      <p>为什么要做复刻？因为「看懂了」和「能写出来」之间隔着一条鸿沟。图解能让你点头，觉得机制清楚了，但真让你复述，你会发现很多细节是模糊的。复刻逼你把每个细节想清楚：这个状态存在哪，这个回调什么时候触发，边界情况怎么处理。680 行对 2693 行，砍掉的是工程上的冗余，留下的全是机制的骨头。测试逐行对上，则是给「我真的懂了」一个可验证的证据，而不是自我感觉良好。</p>
      <p>这个方法我推荐给所有学源码的人：不要试图复制整个项目，挑它的骨架，做一个迷你版，用测试证明你的理解是对的。骨架懂了，剩下的血肉你随时能长回去。</p>

      <Heading id="compare-five">五张卡放在一起看</Heading>
      <p>五张卡加一个机制对比，是 learnagentai 我最喜欢的部分。DeepSeek Harness、Pi、Codex、Claude Code、LangChain，五个项目，五个团队，五种取舍。把它们在同一个机制上的做法并排看，你会发现很多有意思的分歧：有的把上下文管得很死，有的给模型很大的自由；有的工具调用层层校验，有的追求极简。</p>
      <p>这种对比的价值在于，它把「最佳实践」这个模糊词拆开了。原来没有唯一正确的 Harness，只有在不同约束下的不同选择。你看清了每个选择的代价，下次自己做 Agent 的时候，你做的就不是模仿，而是判断。我在本站写<Link to="/posts/multi-agent-guide">Multi-Agent 那篇文章</Link>时拆过六个开源项目，用的也是这个方法，拆解加对比，比单独深挖一个项目收获大得多。</p>

      <Heading id="how-to-learn-source">学源码的方法</Heading>
      <p>最后把方法总结一下，这也是 learnagentai 想传递的东西。学大型源码，先找骨架，那个被到处导入的东西就是入口；再按机制拆课，一次只攻一个机制，不要贪多；图解和卡片不是花哨，是把网状结构摊开给你看的工具；最后一定要动手复刻一个迷你版，用测试验你的理解，逐行对上才算真懂。</p>
      <p>如果你对 Agent 的运行框架感兴趣，或者正打算学一个大型开源项目，欢迎去 <a href="https://www.learnagentai.top/" target="_blank" rel="noopener noreferrer">learnagentai.top</a> 撕一包卡。5 章 15 课，不长，但每一课都是我把一百万行嚼碎了再端上来的。学完你再回去看 DSH 的源码，会发现它不再是一堵墙，而是一张你已经认识大半的地图。</p>
    </PostLayout>
  );
}

export default PostLearnAgentAi;
