import React from 'react';
import { Link } from 'react-router-dom';
import { PostLayout, Heading } from '../PostLayout';

const TOC_ITEMS = [
  { id: 'real-actions', label: '拿本站的真实动作当教程' },
  { id: 'canonical-og', label: 'canonical 与 Open Graph' },
  { id: 'jsonld-sameas', label: 'Person 结构化数据与 sameAs' },
  { id: 'robots-sitemap', label: 'robots 与 sitemap' },
  { id: 'clusters-internal-links', label: '主题集群与内链' },
  { id: 'maintenance', label: '维护比搭建更重要' },
];

const REFERENCES = [
  {
    href: 'https://schema.org/Person',
    label: 'schema.org · Person',
    note: '结构化数据里人物类型的官方定义，本文 JSON-LD 的依据',
  },
  {
    href: 'https://www.sitemaps.org/',
    label: 'sitemaps.org',
    note: 'sitemap 协议的官方站点，格式规范在这里',
  },
  {
    href: 'https://shengzhaowei.me/posts/seo-to-geo-cited-by-ai',
    label: '从 SEO 到 GEO',
    note: '本站文章，本文是它的实操篇，讲原则背后的具体动作',
  },
];

const APPENDIX = [
  {
    id: 'geo-checklist',
    title: '个人站点 GEO 自查清单',
    body: (
      <React.Fragment>
        <p>搭完之后我会逐项验一遍，全部能在浏览器里直接确认，不用任何付费工具。</p>
        <ul>
          <li><strong>canonical。</strong>打开首页看源码，canonical 指向正式域名。</li>
          <li><strong>分享预览。</strong>把链接发到聊天工具里，标题、描述、图片都正确。</li>
          <li><strong>结构化数据。</strong>JSON-LD 能被解析，sameAs 链接逐个点开都通。</li>
          <li><strong>robots 与 sitemap。</strong>两个文件直接访问能打开，域名无占位符。</li>
          <li><strong>内链。</strong>新文章链旧文，旧文回链新文，锚文本是主题词。</li>
        </ul>
      </React.Fragment>
    ),
  },
];

export function PostGeoPlaybook() {
  return (
    <PostLayout
      title="个人站点的 GEO 实操：sitemap、结构化数据与内链"
      dek="把本站刚做完的一套动作写成教程：canonical、Open Graph、Person 结构化数据、robots、sitemap 和主题内链，照着做就行。"
      dateTime="2026-12-30"
      date="2026 年 12 月 30 日"
      readingTime="约 6 分钟"
      metaDescription="个人站点 GEO 实操教程，以本站真实动作为例：canonical、Open Graph、Person JSON-LD sameAs、robots、sitemap 与内链。"
      toc={TOC_ITEMS}
      references={REFERENCES}
      appendixSections={APPENDIX}
    >
      <p>先给结论。个人站点想同时被搜索引擎找到、被 AI 引用，技术动作其实就那么几件：canonical 声明正式地址，Open Graph 管分享预览，结构化数据告诉机器你是谁，robots 和 sitemap 帮爬虫摸清站点，内链把文章串成主题集群。这几件做全，剩下的就是持续写好内容。没有玄学，也不用买工具。</p>
      <p>这篇是实操篇，例子全部来自本站刚做完的真实动作。原则层面我在<Link to="/posts/seo-to-geo-cited-by-ai">从 SEO 到 GEO</Link>里讲过，这篇只讲怎么做、为什么这么做、做完怎么验。你经营着自己的站点，照着走一遍，半天就能补齐。</p>

      <Heading id="real-actions">拿本站的真实动作当教程</Heading>
      <p>先交代背景。本站 shengzhaowei.me 是我用 React 写的个人博客，部署在 Cloudflare 上。前段时间我给它做了一轮扩写：首页重写了作者介绍和项目区，新增了几篇长文，同时把 SEO 和 GEO 的技术底座一次补齐。这篇讲的就是那一轮里技术侧的动作，每一件都能在本站的页面源码里验证，不是纸上谈兵。</p>
      <p>为什么个人站点值得认真做这些？因为 AI 回答问题时挑出处，挑的是身份清楚、结构分明、持续维护的来源。个人站点的作者身份天然清晰，缺的往往是机器可读的信号：你是谁，你还在哪里出现，你的文章之间是什么关系。把这些信号补上，你就是在帮 AI 正确地引用你。</p>

      <Heading id="canonical-og">canonical 与 Open Graph</Heading>
      <p>canonical 是页面里的一行声明，告诉搜索引擎「这个页面的正式地址是这个」。一个站点常常有多个地址能打开同一页：带不带 www、带不带参数、旧域名跳转过来。没有 canonical，搜索引擎可能把权重分散到几个地址上，甚至选一个你不想要的当正式版。做法很简单：每个页面声明自己的正式地址，首页就指向正式域名根路径，全站统一。</p>
      <p>Open Graph 是分享预览协议，管的是链接被发到聊天工具、社交平台时显示的标题、描述和图片。没有它，分享出去的链接可能标题错乱、描述截断、图片乱抓，点开率先输一半。把 og:title、og:description、og:url、og:image 写好，再配上 Twitter 卡片的对应标签，分享的样子就由你决定。GEO 语境下这套标签还有个作用：它们是机器理解页面主题的现成摘要，写得准确，被摘引时就不容易摘错。</p>
      <p>这两个动作的共同点是：一次写好，长期生效。标题和描述要认真写，它们同时服务搜索结果、分享预览和 AI 摘要，一句话的功夫，三处受益。</p>

      <Heading id="jsonld-sameas">Person 结构化数据与 sameAs</Heading>
      <p>结构化数据是写给机器看的自我介绍。本站在首页放了一段 Person 类型的 JSON-LD，就是一段带标记的数据，声明：这个站的作者叫盛兆威，英文名 shane wei，职业是 AI Agent 开发工程师，关注 SEO、GEO、AI Agents、AI Infra、RAG、AIGC。机器读了这段，就不用从正文里猜作者是谁。</p>
      <p>其中最关键的字段叫 sameAs，意思是「同一个人还在这些地方」。本站的 sameAs 串了四个地址：X 账号、GitHub、Craftsail 官网、learnagentai 课程站。这串链接把散落在各平台的我，缝合成同一个作者实体。AI 判断一个说法可不可信时，会看作者在多个地方的一致性，sameAs 就是主动把这份一致性递到它面前。</p>
      <ul>
        <li><strong>身份字段写全。</strong>姓名、别名、职业、所在地、关注领域，机器能直接用。</li>
        <li><strong>sameAs 只放真账号。</strong>每个链接都要能打开、确实是你，宁缺毋滥。</li>
        <li><strong>和正文保持一致。</strong>结构化数据说的和页面写的不一样，反而扣分。</li>
        <li><strong>改版时同步更新。</strong>换了方向、多了新产品，记得回来改这段数据。</li>
      </ul>
      <p>这套东西的成本就是一段 JSON，收益是作者实体被机器正确识别。对个人站点来说，这是性价比最高的一步，没有之一。</p>

      <Heading id="robots-sitemap">robots 与 sitemap</Heading>
      <p>robots.txt 是给爬虫的门牌，声明哪些路径可以抓。本站的策略是全站放行，再加一行 Sitemap 声明，告诉爬虫站点地图在哪。个人博客没有需要藏的路径，全放行对搜索引擎和 AI 都最友好。特别提醒一句：如果你希望被 AI 引用，就不要对 AI 爬虫关门，robots 里单独屏蔽某一家，等于主动退出它的引用名单，这个决定要想清楚再做。</p>
      <p>sitemap 是站点地图，一份 XML 清单，列出站点所有重要页面的地址和最后更新日期。它的作用是帮爬虫快速摸清站点结构，新文章不用等爬虫自己发现，清单里有，它就知道来抓。本站的 sitemap 目前是手写维护的，文章量在几十篇以内时完全够用：每发一篇新文章，顺手在清单里加一条，和登记首页列表是同一个动作，不容易忘。</p>
      <p>手写 sitemap 有两个坑。一是域名占位符，搭建时用占位符代替正式域名，上线前必须全部替换，带着占位符上线等于给爬虫一份假地图。二是更新日期别偷懒全写同一天，lastmod 是给爬虫的优先级信号，写真实日期，它才知道先抓哪篇。文章多了以后，可以写个小脚本构建时自动生成，在此之前不要引入重型插件。</p>

      <Heading id="clusters-internal-links">主题集群与内链</Heading>
      <p>技术底座之外，GEO 的另一半是内容组织。我的做法是主题支柱：把关注方向分成 SEO/GEO、AI Agents、AI Infra、RAG、AIGC 五个支柱，每个支柱写一串互相链接的长青文章。搜索引擎和 AI 看到这种结构，理解的就不是「这个人写过一篇相关文章」，而是「这个人在这个方向上有一整套积累」，引用时自然优先。</p>
      <p>内链的原则有三条。第一，新文章链旧文章，写的时候就把相关旧文链进去，锚文本用主题词，不用「点击这里」。第二，旧文章回链新文章，新文上线后，回去给相关的旧文各补一处链接，不然新文是孤岛。第三，跨支柱也要链，权限文链评测文、SEO 文链框架文，这种横向连接展示的是完整的作者画像。</p>
      <p>首页是集群的总入口。本站首页有项目区、文章列表、关注领域区和阅读路径，把五条支柱的起点都摆在明面上。读者和机器从首页出发，顺着链接就能走遍全站，这正是站点地图在内容层的对应物。</p>

      <Heading id="maintenance">维护比搭建更重要</Heading>
      <p>这套动作搭完只是开始，维护才是长期的事。发新文章时同步更新 sitemap 和内链，改版时检查结构化数据还对不对，旧文章过期了就修订并更新日期。GEO 奖励的是活的来源，一篇持续维护的文章，会被反复引用；一篇写完就不管的，会慢慢沉下去。</p>
      <p>维护的成本其实很低，关键是把它变成发文流程的一部分：写完文章，登记首页列表，加 sitemap 条目，补旧文回链，检查分享预览。五分钟的收尾动作，换来的是每篇文章都被正确发现和引用。这个习惯一旦养成，站点会越长越像一张网，而不是一摞纸。</p>
      <p>还有一个维护习惯值得单独说：定期回看旧文章的标题和开头。写的时候觉得清楚的标题，过半年再看可能已经含糊；开头两段的结论，如果和现在的认识不一致，就更新它并标注日期。AI 摘引最爱摘开头，开头过时，摘走的就全是旧说法。维护旧文的开头，是所有 GEO 动作里投入产出比最高的一个。</p>
      <p>最后回到出发点。个人站点在 GEO 时代的优势是身份清晰、经验真实，缺的是机器可读的信号和持续的维护。canonical、Open Graph、结构化数据、robots、sitemap、内链，这六件补齐，你的站点就站在了被正确引用的起跑线上。剩下的，交给内容本身。我写这个站的初衷在<Link to="/posts/personal-website-as-long-term-project">把个人网站当作一个长期项目</Link>里，这篇算是它的技术续篇。</p>
    </PostLayout>
  );
}

export default PostGeoPlaybook;
