import React from 'react';
import { Link } from 'react-router-dom';
import { PostLayout, Heading } from '../PostLayout';

const TOC_ITEMS = [
  { id: 'median-not-fame', label: '先看倍数，不看名气' },
  { id: 'big-accounts', label: '大号的平均日，不值得学' },
  { id: 'small-breakouts', label: '小号爆款，才是能复制的信号' },
  { id: 'from-scroll-to-draft', label: '从刷到发，中间缺的那一段' },
  { id: 'radar', label: 'Radar 具体做什么' },
  { id: 'why-i-build', label: '我为什么做这个' },
];

const REFERENCES = [
  {
    href: 'https://craftsail.com/',
    label: 'Craftsail 官网',
    note: 'Radar 的产品说明：找远高于作者平时水平的帖子，再用你自己的 AI 写出你的版本',
  },
  {
    href: 'https://x.com/szw666888',
    label: 'shane wei 在 X 上',
    note: '我在 X 上的账号，简介里写着 Craftsail 和正在关注的五个方向',
  },
  {
    href: 'https://www.learnagentai.top/',
    label: '图解 DSH · learnagentai',
    note: '我做的另一个站点，把 DeepSeek Harness 源码做成可以开包的卡片',
  },
];

const APPENDIX = [
  {
    id: 'outlier-checklist',
    title: '判断一条帖子值不值得学',
    body: (
      <React.Fragment>
        <p>看到一条数据很好的帖子，先别急着收藏，按下面几条过一遍，过完还站得住，再花时间拆它。</p>
        <ul>
          <li><strong>先看作者平时发什么。</strong>翻他最近的帖子，心里估一个中位数，这条高出多少倍。</li>
          <li><strong>再看话题和你有没有关系。</strong>倍数再高，话题离你的领域太远，学到的也只是热闹。</li>
          <li><strong>再看开头三行。</strong>爆款的钩子通常在最前面，把它单独摘出来，看它为什么让人停下来。</li>
          <li><strong>最后问自己能不能换个角度重写。</strong>能写出你自己的版本，这条才算真的有价值。</li>
        </ul>
      </React.Fragment>
    ),
  },
  {
    id: 'platform-coverage',
    title: 'Radar 的平台与数据来源',
    body: (
      <React.Fragment>
        <p>截至 2026 年 12 月 29 日官网的写法，Radar 把多个平台收进一个 feed（信息流）。YouTube、X 账号、RSS 和榜单是免费的，X 搜索、TikTok、Instagram、Reddit 用你自己的 Apify key（抓取服务的密钥）接入。数据留在你本地，写作跑你自己的 Claude Code、Codex 或 Claude API key，产品本身是 macOS 和 Windows 上的预览版，免费，用 Google 或 GitHub 登录。</p>
      </React.Fragment>
    ),
  },
];

export function PostCraftsailRadar() {
  return (
    <PostLayout
      title="在别人之前发现爆款帖子：为什么要看倍数，不看大号"
      dek="一条帖子值不值得学，不看它有多少赞，看它高出作者自己平时多少倍。这是我做 Craftsail 的出发点。"
      dateTime="2026-12-29"
      date="2026 年 12 月 29 日"
      readingTime="约 6 分钟"
      metaDescription="为什么判断爆款要看帖子相对作者中位数的倍数，而不是大号的绝对数据，以及 Craftsail Radar 怎么把这件事做成工具。"
      link={{ href: 'https://craftsail.com/', label: 'Craftsail 官网' }}
      toc={TOC_ITEMS}
      references={REFERENCES}
      appendixSections={APPENDIX}
    >
      <p>我在 X 上的简介写的是「find breakout posts before everyone else」，在别人之前发现爆款帖子。这句话听起来像一句口号，其实它背后有一个很具体的判断方法：一条帖子到底值不值得学，不看它拿了多少赞，也不看作者有多少粉丝，而是看它比这个作者平时发的东西高出多少倍。倍数这个视角一旦立住，你刷信息流的方式会完全变掉，原来满屏都是大号的日常，现在你开始能在一堆不起眼的账号里，一眼认出那条真正跑出来的东西。</p>
      <p>这篇文章想把这个判断讲透，也顺便讲讲我和伙伴做的 <a href="https://craftsail.com/" target="_blank" rel="noopener noreferrer">Craftsail</a>，以及它的核心产品 Radar 到底在解决哪一段问题。我是 Craftsail 的 co-founder（联合创始人），所以这篇既是方法，也是我为什么愿意把时间花在这件事上的交代。</p>

      <Heading id="median-not-fame">先看倍数，不看名气</Heading>
      <p>先把词说清楚。outlier 直译是异常值，在这里指那种远高于作者自己平时水平的帖子，我习惯叫它异常爆款。判断一条帖子是不是 outlier，参照系不是全平台的热门榜，而是作者自己的中位数。所谓中位数，就是把这个作者最近的帖子按数据排一排，取中间那条的水平，它代表这个人「正常发挥」大概能拿到多少。</p>
      <p>举个不带真实数字的例子。一个平时每条帖子只有几十次互动的账号，某天一条帖子突然冲到平时的几十倍，这个倍数本身就是信号，说明这条内容里有什么东西击中了人，而且击中的方式和他的粉丝量无关。反过来，一个大号发一条拿到很多赞的帖子，如果那正是他每天都能拿到的水平，这条帖子其实没有告诉你任何新东西，它只是证明了大号确实很大。</p>
      <p>这个区别听起来简单，实际刷的时候却很容易被绝对数字带偏。平台把点赞数做得很大很显眼，倍数却要你自己去翻作者的历史才能算出来。人的注意力天然会被大数字吸走，于是我们每天都在研究大号的日常，却对真正跑出来的小号帖子视而不见，等它被大号转发、被做成选题到处传的时候，最好的窗口已经过去了。</p>

      <Heading id="big-accounts">大号的平均日，不值得学</Heading>
      <p>我不是说大号不值得关注。大号值得看的是他的定位、他的长期选题方向、他怎么经营一个账号，这些是慢功夫。但如果你想学的是「这一条为什么爆」，大号的平均日几乎给不了你答案，因为他的数据里混着太多你复制不了的东西：粉丝基数、平台给的权重、多年攒下来的信任，还有他发什么都有人看的惯性。</p>
      <p>更麻烦的是，大号的爆款常常是不可拆解的。你把他的开头、结构、配图都抄下来，发到自己账号上，数据纹丝不动，然后你开始怀疑是自己写得不够好。其实问题不在写法，而在于你学的那条帖子，它的成功有大半来自账号本身，内容只占一小部分，你把内容学得再像，也补不上那一大半。</p>
      <ul>
        <li><strong>粉丝基数不可复制。</strong>同样的内容，放在大号和小号上，起步的曝光就不是一个量级。</li>
        <li><strong>信任存量不可复制。</strong>读者对大号的耐心，是他用很多条帖子一点点攒的，你借不来。</li>
        <li><strong>选题红利不可复制。</strong>大号能蹭的热点、能说的话，换个没名气的人说，可能根本没人理。</li>
      </ul>
      <p>所以我越来越觉得，盯着大号学爆款，是一种看起来很努力、实际上收获很低的动作。你花的时间不少，学到的东西却大多带不走。</p>

      <Heading id="small-breakouts">小号爆款，才是能复制的信号</Heading>
      <p>小号的异常爆款正好相反。一个没什么粉丝的人，一条帖子突然跑到平时的几十倍，这条帖子的成功几乎只能用内容本身来解释：话题选得准，开头勾得住，或者它说中了一个很多人心里有、嘴上没说出来的东西。这样的信号是干净的，因为它没有账号红利的干扰，你拆它，拆到的就是真东西。</p>
      <p>而且小号爆款还有一个时间上的好处。它刚跑出来的时候，知道的人还不多，话题还没有被写烂。你这个时候跟进，写你自己的版本，你不是在追一个已经人尽皆知的热点，你是在一个话题刚刚冒头的时候，用自己的经验和角度去接它。等它上了热门榜、被各路账号翻来覆去地写，你再写，读者已经看腻了，平台也不缺你这一条。</p>
      <p>这就是「在别人之前」这四个字的实际含义。它不是要你比别人更拼命地刷，而是要你有一个更早的信号源，让你在一条帖子还只是「某个小号突然爆了」的时候就看见它，而不是等它变成全网话题了才后知后觉。</p>

      <Heading id="from-scroll-to-draft">从刷到发，中间缺的那一段</Heading>
      <p>知道方法之后，真正的难处在执行。靠人肉去算倍数，几乎不可能坚持。你的信息流里有几百个账号，你不可能每看到一条数据不错的帖子，就点进作者主页翻他的历史，再在心里算中位数。刷一会儿你就累了，然后又回到被大数字牵着走的老路上。</p>
      <p>还有一个更隐蔽的问题：就算你看见了那条爆款，从看见到写出自己的版本，中间隔着很长一段路。你要想角度，要组织语言，要等一个有空的时间段。很多时候你把帖子收藏了，想着回头再写，然后它就沉在收藏夹里，再也没有回头。灵感这种东西，保质期短得惊人，隔一天再看，当时的兴奋劲就没了，写出来的东西也平了。</p>
      <p>所以这件事真正缺的，不是一个更勤奋的人，而是一条从发现到草稿的流水线：有人替你盯着各个平台，把异常爆款挑出来，摆在你面前，然后顺手帮你把第一稿的骨架搭好，你只需要往里面填你自己的判断和经验。</p>

      <Heading id="radar">Radar 具体做什么</Heading>
      <p>Radar 是 Craftsail 的核心产品，它的定位一句话就能说清：找到远高于作者平时水平的帖子，再帮你用你自己的 AI 写出你自己的版本，而且赶在别人之前。官网上的原话是「Radar finds posts far above their author's usual, then helps you write your own take with your AI. Before everyone else does.」</p>
      <p>具体拆开是这样几件事。第一，它把多个平台收进一个 feed 里，YouTube、X 账号、RSS、榜单这些是免费的，X 搜索、TikTok、Instagram、Reddit 则用你自己的 Apify key 接入，你不用在几个 App 之间来回跳，也不用为每个平台单独维护一套关注列表。第二，它给每条帖子算倍数，拿它和作者自己的中位数比，排在前面的不是大号的日常，而是真正跑出来的异常值。第三，它每天给你备好草稿，Drafts ready every day，你打开就能看到今天值得写的几条，顺着往下写就行，不用从空白页开始。第四，它会学你怎么写，It learns how you write，草稿的语气会越来越像你，而不是那种一眼就能看出来的 AI 腔。</p>
      <p>还有一点我很在意：你的数据留在你自己手里。Radar 的数据存在本地，写作跑的是你自己的 Claude Code、Codex 或 Claude API key，也就是说，你的关注列表、你的草稿、你的写作风格，都不会变成某个云端服务的资产。产品目前是 macOS 和 Windows 上的免费预览版，用 Google 或 GitHub 登录就能用。Craftsail 站上还有一个社区项目目录和一本中文 handbook（手册），里面 Growth（增长）有 13 篇、SEO（搜索引擎优化）有 9 篇，是我们把增长和搜索这块的经验写下来沉淀的地方，我在<Link to="/posts/seo-to-geo-cited-by-ai">从 SEO 到 GEO 那篇文章</Link>里还会再聊到它。</p>

      <Heading id="why-i-build">我为什么做这个</Heading>
      <p>我白天做的是企业级 Agent（智能体）和知识库，晚上写博客、做开源、运营自己的账号。写得多了，我越来越清楚一件事：内容这件事，拼的不是谁更努力，而是谁的信号更早、角度更准。同样一个话题，早两天写和晚两天写，效果完全是两回事；而角度准不准，又取决于你有没有看见那个最先跑出来的版本，它往往就是话题最原始、最有生命力的样子。</p>
      <p>我自己就是被「刷不到、写不动」困住的人。信息流越刷越累，收藏夹越攒越厚，真正发出去的东西却没有变多。Radar 想解决的正是这个我自己每天都在经历的卡点：把发现和起草这两件最耗意志力的事交给工具，把判断和表达留给人。你依然要决定写什么、怎么写、你的观点是什么，工具只是让你不必再靠运气和蛮力去撞见那条值得写的帖子。</p>
      <p>如果你也在写东西，不管是做产品、做开源，还是经营自己的账号，我建议你先把判断标准换掉：下次看到一条数据很好的帖子，先别看它有多少赞，去翻翻作者平时是什么水平，算一算倍数。这个习惯养成了，你会发现信息流里藏着的信号，比你以为的多得多。而如果你想让这件事自动发生，<a href="https://craftsail.com/" target="_blank" rel="noopener noreferrer">craftsail.com</a> 就在那里，Radar 免费预览中，欢迎来试，也欢迎在 <a href="https://x.com/szw666888" target="_blank" rel="noopener noreferrer">X 上找我</a>聊聊你看到的异常爆款。</p>
    </PostLayout>
  );
}

export default PostCraftsailRadar;
