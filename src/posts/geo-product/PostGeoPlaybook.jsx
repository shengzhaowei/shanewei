import React from 'react';
import { Link } from '../../components/Link';
import { PostLayout, Heading } from '../../PostLayout';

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
        <p>搭完之后我习惯逐项验一遍，全部能在浏览器里直接确认，一分钱付费工具都不用买。</p>
        <ul>
          <li><strong>canonical。</strong>打开首页看源码，确认 canonical 指向的是正式域名。</li>
          <li><strong>分享预览。</strong>把链接直接发到聊天工具里，看标题、描述、图片是不是都对。</li>
          <li><strong>结构化数据。</strong>JSON-LD 能被正常解析，sameAs 里的链接逐个点开都能通。</li>
          <li><strong>robots 与 sitemap。</strong>两个文件在浏览器里直接访问能打开，域名里没留占位符。</li>
          <li><strong>内链。</strong>新文章链了旧文，旧文也回去补了新文链接，锚文本用的都是主题词。</li>
        </ul>
      </React.Fragment>
    ),
  },
];

export const meta = {
  slug: 'personal-site-geo-playbook',
  directory: 'geo-product',
  title: "个人站点的 GEO 实操：sitemap、结构化数据与内链",
  dek: "不讲虚的，直接拿本站刚做完的一整套动作当教程：canonical、Open Graph、Person 结构化数据、robots、sitemap 和主题内链，照着走一遍，半天就能补齐。",
  dateTime: "2026-12-30",
  date: "2026 年 12 月 30 日",
  readingTime: "约 6 分钟",
  metaDescription: "以个人博客真实改造为例的 GEO 实操教程：canonical、Open Graph、Person JSON-LD sameAs、robots、sitemap、主题集群内链与日常维护。",
};

export function PostGeoPlaybook() {
  return (
    <PostLayout
      {...meta}
      toc={TOC_ITEMS}
      references={REFERENCES}
      appendixSections={APPENDIX}
    >
      <p>前段时间，我把自己的个人博客 shengzhaowei.me 彻底翻修了一轮。首页重写了作者介绍和项目区，新补了几篇长文，顺手把 SEO 和 GEO 的技术底座一次给配齐了。</p>
      <p>做完以后我发现，网上聊 GEO 的文章挺多，但真落到个人站点上，大家其实就想知道一件事：我打开代码编辑器之后，具体该改哪几个文件？</p>
      <p>其实把玄学去掉，技术动作翻来覆去也就那么六件：canonical 声明正式地址，Open Graph 管分享预览，结构化数据告诉机器你是谁，robots 和 sitemap 帮爬虫摸清站点，再拿内链把文章串成主题集群。这几件配齐了，剩下的就只管安心写好内容，也不用花钱买什么付费工具。</p>
      <p>原则层面的东西我在<Link to="/posts/seo-to-geo-cited-by-ai">从 SEO 到 GEO</Link> 里聊过了，这篇是纯实操。里面所有的例子都直接拿本站刚落地的真实动作来讲，你右键看页面源码都能对得上。如果你也在打理自己的个人站点，照着走一遍，半天功夫就能补齐。</p>

      <Heading id="real-actions">拿本站的真实动作当教程</Heading>
      <p>先把底细交代清楚。本站 shengzhaowei.me 是我用 React 写的个人博客，部署在 Cloudflare 上。前面说的那一轮扩写，除了加内容，核心就是把机器看懂这个站所需的信号一次补全，没有纸上谈兵，全都在跑着。</p>
      <p>可能有朋友会问，一个个人博客，有必要这么认真折腾这些吗？</p>
      <p>我觉得还真值得。AI 在回答问题、挑引用出处的时候，偏爱的是身份清楚、结构分明、还在持续维护的来源。个人博客在这件事上有个天然优势——作者身份是实打实的，不藏着掖着。大多数个人站缺的不是真经验，而是机器读得懂的信号：你是谁，你在互联网上还活跃在哪些地方，你写的这一堆文章之间是什么关系。把这些信号补上，其实就是在帮 AI 别引错人、别摘错话。</p>

      <Heading id="canonical-og">canonical 与 Open Graph</Heading>
      <p>先说两个最容易被顺手忽略、但其实一次写好就能长期吃红利的东西。</p>
      <p>第一个是 canonical。它就是页面里的一行声明，用来告诉搜索引擎「这个页面真正的正式地址是这一个」。实际运行起来，同一个页面经常能被好几个地址打开——带不带 www、URL 后头挂没挂参数、旧域名跳没跳过来。不写 canonical，搜索引擎容易把权重拆散到几个地址上，甚至自己挑一个你压根不想要的版本当主地址。做法很简单：每个页面老老实实声明自己的正式地址，首页指向正式域名根路径，全站保持统一就行。</p>
      <p>第二个是 Open Graph，管的是链接被转发到聊天工具和社交平台时，展示出来的标题、描述和预览图。没配这个，你辛辛苦苦写完一篇长文，链接甩到群里，标题乱码、描述被截成半截、配图抓了个莫名其妙的角落图标，点开率先亏了一半。把 og:title、og:description、og:url、og:image 配齐，再顺手补上 Twitter 卡片的对应标签，分享出去长什么样，主动权就在自己手里了。</p>
      <p>放到 GEO 的语境下，这套标签还有一层隐藏收益：它们本来就是机器理解页面主题的现成摘要。标题和描述认真写一句，同时服务搜索结果、分享预览和 AI 摘要，花一份功夫，三处受益，怎么算都划算。</p>

      <Heading id="jsonld-sameas">Person 结构化数据与 sameAs</Heading>
      <p>如果说前面两项是在管页面，那结构化数据就是写给机器看的正式自我介绍。</p>
      <p>我在本站首页放了一段 Person 类型的 JSON-LD。听名字挺吓人，拆开看就是一段格式规整的数据，明明白白声明：这个站的作者叫 shane wei，职业是 AI Agent 开发工程师，关注 SEO、GEO、AI Agents、AI Infra、RAG、AIGC。机器读到这段，就不用吭哧吭哧从正文里去猜作者是谁了。</p>
      <p>这段数据里最关键的字段叫 sameAs，翻译成人话就是「同一个人，还在下面这些地方出没」。我在本站的 sameAs 里串了四个地址：X 账号、GitHub、Craftsail 官网、learnagentai 课程站。这么一串，散落在不同平台上的我，在机器眼里就被缝合成了同一个作者实体。AI 判断某个观点靠不靠谱时，很看重作者在多个平台间的一致性，sameAs 等于主动把这份证据递到它手边。</p>
      <ul>
        <li><strong>身份字段写全。</strong>姓名、别名、职业、所在地、关注领域，写清楚机器就能直接用。</li>
        <li><strong>sameAs 只放真账号。</strong>每一个链接都得能打开、确实是你本人，宁缺毋滥。</li>
        <li><strong>和正文保持一致。</strong>结构化数据里吹得天花乱坠，页面正文写的是另一套，反而扣分。</li>
        <li><strong>改版时同步更新。</strong>换了关注方向或者做了新产品，记得回来改这段数据。</li>
      </ul>
      <p>说真的，这套东西的成本就只是写一段 JSON，换来的是作者实体被机器稳稳认出来。对个人站点而言，这大概是性价比最高的一步，没有之一。</p>

      <Heading id="robots-sitemap">robots 与 sitemap</Heading>
      <p>身份亮明了，下一步就是给爬虫指路。</p>
      <p>robots.txt 相当于挂在门口的牌子，告诉爬虫哪些路径能进。本站的策略干脆得很：全站放行，再加一行 Sitemap 声明，把站点地图的地址指出来。个人博客本来也没啥需要藏着掖着的路径，全放行对搜索引擎和 AI 爬虫都最友好。顺嘴提醒一句，如果你本来就是冲着被 AI 引用去的，就别在 robots 里随手把 AI 爬虫给挡在门外——屏蔽了某一家，等于主动从它的引用名单里退群，这事动手前一定想清楚。</p>
      <p>sitemap 则是站点地图，一份 XML 清单，把站里所有重要页面的地址和最后更新日期列出来。有了它，发了新文章不用干等爬虫哪天碰巧逛过来，清单上写了，它就知道该来抓。本站的 sitemap 目前是手写维护的。听起来好像有点土对吧？但说实话，文章量还在几十篇以内的时候，手写完全够用——每发一篇新文，顺手往清单里添一行，和登记首页列表本来就是同一个动作，反而更踏实，也不容易忘。</p>
      <p>手写 sitemap 有两个特别容易踩的坑。一个是域名占位符：搭架子的时候图省事写了个占位域名，上线前忘了全替换掉，结果等于给爬虫发了一张假地图。另一个是更新日期偷懒全写同一天：lastmod 是给爬虫排优先级的信号，老老实实写真实日期，它才知道哪篇该先抓。等以后文章多到几百篇了，写个小脚本在构建时自动生成就行，在那之前真没必要急着引一堆重型插件。</p>

      <Heading id="clusters-internal-links">主题集群与内链</Heading>
      <p>技术底座搭好之后，GEO 剩下的另一半功夫，全在内容组织上。</p>
      <p>我自己的做法是按主题支柱来排兵布阵：把关注方向拆成 SEO/GEO、AI Agents、AI Infra、RAG、AIGC 五个支柱，每个支柱下面写一串互相串着的长青文章。搜索引擎和 AI 扫到这种结构，对你的印象就不再是「这人偶尔写过一篇相关文章」，而是「这人在这个方向上有一整套体系化的积累」。真要挑出处引用的时候，自然会往这边倾斜。</p>
      <p>内链这块我自己守着三条土办法。新文章写的时候，顺手把相关的旧文章链进去，锚文本用实打实的主题词，别写「点击这里」；新文章上线之后，还得折回去给相关的旧文各补一处回链——这一步确实有点琐碎，但如果不回去补，新文章就会变成一座孤岛；再就是别把视野锁死在单个支柱里，跨支柱也要串，权限文链评测文、SEO 文链框架文，这种横向连接拼出来的，才是一个立体的作者画像。</p>
      <p>至于首页，它就是整张集群的总入口。本站首页摆了项目区、文章列表、关注领域区和阅读路径，等于把五条支柱的起点明明白白摊在桌面上。不管是人还是机器，从首页进来顺着链接往下走，都能把全站逛个遍——这其实就是站点地图在内容层面的翻版。</p>

      <Heading id="maintenance">维护比搭建更重要</Heading>
      <p>说到底，前面这一套搭完只是个起点，真正拉开差距的是后面的维护。</p>
      <p>一开始确实容易觉得麻烦：发篇文章还要改 sitemap、还要翻旧文补链接，多累啊。但只要把它揉进固定的发文收尾流程里，其实也就是 5 分钟的事——写完文章，登记首页列表，加一条 sitemap，给相关旧文补上回链，最后发到聊天窗口里看一眼分享预览。花这 5 分钟，换来的是每篇文章都能被准确发现、准确引用。习惯一旦养起来，你的站点会越长越像一张互相关联的网，而不是越堆越乱的一摞废纸。</p>
      <p>另外还有个维护习惯，我觉得特别值当单独拎出来说：隔一阵子，回头翻翻旧文章的标题和开头。当时写完觉得挺清楚的标题，过半年再看可能已经有点含糊了；开头那两段的判断，如果跟现在的认知对不上了，就大大方方改过来并标上更新日期。AI 摘引最爱摘开头，开头要是过时了，被摘出去的就全是旧说法。在所有 GEO 动作里，维护旧文开头大概是投入产出比最高的一件。</p>
      <p>绕回一开始聊的，个人站点在 GEO 时代最大的底牌，其实是身份清晰、经验真实；缺的往往只是机器读得懂的信号，以及发完之后那点持续打理的耐心。canonical、Open Graph、结构化数据、robots、sitemap、内链，这六件配齐了，站子就已经站上被正确引用的起跑线了。剩下的，交给内容本身就好。我为什么愿意花心思打理这个站，在<Link to="/posts/personal-website-as-long-term-project">把个人网站当作一个长期项目</Link>里写过，这篇就当是它的技术续篇吧。</p>
    </PostLayout>
  );
}

export default PostGeoPlaybook;
