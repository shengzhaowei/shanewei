import React from 'react';
import { PostLayout, Heading } from '../../PostLayout';

const TOC_ITEMS = [
  { id: 'intro', label: '先拿一句库里没有的话去查' },
  { id: 'embed', label: '向量是把意思变成坐标' },
  { id: 'umap', label: '先看一眼，意思近的聚在一起' },
  { id: 'milvus-demo', label: '五条入库，三条查回' },
  {
    id: 'milvus-store', label: 'LangGraph 只给了接口，适配器得手写',
    children: [
      { id: 'schema', label: '一张表六个字段' },
      { id: 'batch', label: 'batch 里那行 asyncio.run' },
    ],
  },
  { id: 'store-tools', label: '两个工具，Agent 才真的会用' },
  { id: 'pitfalls', label: '四个坑' },
  { id: 'closing', label: '写完之后，下一步' },
];

const REFERENCES = [
  {
    href: 'https://github.com/FlagOpen/FlagEmbedding',
    label: 'FlagEmbedding',
    note: 'bge-m3 的官方仓库，模型卡里写了 dense_vecs 的维度与用法',
  },
  {
    href: 'https://milvus.io/docs',
    label: 'Milvus 文档',
    note: '集合、字段、索引与 metric_type 的官方说明，FLAT 与 IVF_FLAT 的取舍从这里核对',
  },
  {
    href: 'https://docs.langchain.com/oss/python/langgraph/persistence',
    label: 'LangGraph · Persistence',
    note: '官方写明了 checkpointer 与 store 的分工，store 只有 BaseStore 接口，没有现成的 Milvus 实现',
  },
  {
    href: 'https://umap-learn.readthedocs.io/',
    label: 'UMAP 文档',
    note: '降维只是为了把高维向量画出来看，图上的距离是投影后的距离，不能当成检索分数读',
  },
  {
    href: 'https://shengzhaowei.me/posts/langchain-long-short-term-memory',
    label: '本站 · LangChain 的长期记忆和短期记忆，46 行代码跑通',
    note: '上一篇讲了 store 要手动先查后写，本文把那里的 InMemoryStore 换成 Milvus',
  },
];

const APPENDIX = [
  {
    id: 'appendix-demo-code',
    title: '完整 demo 代码',
    body: (
      <React.Fragment>
        <p>下面就是正文里讲的那份 demo，我把原先缩进在测试函数里的写法摊平成了顶层脚本，逻辑一个字没动。跑之前先起好本地 Milvus，确认 <code>http://localhost:19530</code> 能通再跑。</p>
        <pre><code>{`# demo_milvus_bgem3.py
# 运行前：pip install FlagEmbedding pymilvus umap-learn matplotlib
# 模型走本地缓存，只加载不下载。
from FlagEmbedding import BGEM3FlagModel
from pymilvus import MilvusClient, DataType

model = BGEM3FlagModel("BAAI/bge-m3")

docs = [
    "患者男,45岁,反复咳嗽伴咯血两周",
    "高血压患者应低盐饮食并规律服药",
    "小猫喜欢在午后的阳光下睡觉",
    "急性阑尾炎的典型症状是转移性右下腹痛",
    "今天天气很好,适合出门散步",
]
vecs = model.encode(docs)["dense_vecs"]
print(vecs.shape)  # (5, 1024)

client = MilvusClient("http://localhost:19530")
if client.has_collection("demo_bge_m3"):
    client.drop_collection("demo_bge_m3")

schema = client.create_schema(auto_id=True)
schema.add_field("id", DataType.INT64, is_primary=True)
schema.add_field("vector", DataType.FLOAT_VECTOR, dim=1024)
schema.add_field("text", DataType.VARCHAR, max_length=500)
idx = client.prepare_index_params()
idx.add_index(field_name="vector", index_type="FLAT",
              metric_type="COSINE")
client.create_collection("demo_bge_m3",
                         schema=schema, index_params=idx)

client.insert("demo_bge_m3",
              [{"vector": v.tolist(), "text": t}
               for v, t in zip(vecs, docs)])

# 用一句没出现过的话去查
q = model.encode("咳嗽出血应该挂什么科")["dense_vecs"]
res = client.search("demo_bge_m3", data=[q.tolist()],
                    limit=3, output_fields=["text"])
for hit in res[0]:
    print(f'{hit["distance"]:.4f}  {hit["entity"]["text"]}')
`}</code></pre>
        <p>这份 demo 只管验证检索，不管记忆。记忆那半截在 <code>milvus_store.py</code> 和 <code>store_tools.py</code> 里，正文第五节与第六节拆的就是它们。</p>
      </React.Fragment>
    ),
  },
  {
    id: 'appendix-store-cheatsheet',
    title: 'MilvusStore 速查',
    body: (
      <ul>
        <li><strong>集合名。</strong><code>agent_long_term_memory</code>，六个字段：id、namespace、key、value_json、embedding、created_at。</li>
        <li><strong>向量维度。</strong>默认 1024，跟 bge-m3 的 dense_vecs 对齐。换模型先改这里，再重建集合，两边必须一致。</li>
        <li><strong>索引。</strong>生产表用 IVF_FLAT，COSINE，nlist 是 128，查询时 nprobe 是 16。</li>
        <li><strong>命名空间。</strong><code>("users", user_id, "memories")</code>，落库写成 <code>users/&lt;user_id&gt;/memories</code>，主键 id 由命名空间加 key 拼出来。</li>
        <li><strong>写入。</strong>先按 id 删旧记录再插新记录，用这种方式拼出 upsert，写完调一次 flush。</li>
        <li><strong>读。</strong>有查询词走向量检索，没查询词按 namespace 前缀列举；limit 默认 10，工具里通常只取 5。</li>
        <li><strong>未实现的部分。</strong><code>ListNamespacesOp</code> 目前直接返回空列表，列命名空间这个能力还没补。</li>
      </ul>
    ),
  },
  {
    id: 'appendix-verify',
    title: '验证清单',
    body: (
      <React.Fragment>
        <p>下面这几条，每条都能在你自己的机器上复核。跑 demo 前先确认本地 Milvus 在 19530 端口能通，bge-m3 已经在缓存里。</p>
        <ul>
          <li><strong>维度对得上。</strong><code>vecs.shape</code> 打出来是 (5, 1024)，集合里 vector 字段的 dim 也是 1024。</li>
          <li><strong>聚类看得见。</strong>UMAP 图上四类句子各聚一堆：医疗蓝色在上，动物橙色在右下，生活绿色在中间偏下，美食红色在左下。</li>
          <li><strong>查询落在医疗堆里。</strong>黑星星那句「咳嗽出血应该挂什么科」没进过库，位置却紧贴着医疗那堆，虚线连着的三条全是医疗。</li>
          <li><strong>查回的是语义相近。</strong>查询里没有「咯血」两个字，排在第一的却是「反复咳嗽伴咯血两周」。</li>
          <li><strong>换了用户查不到。</strong>save_memory 与 search_memory 都从 thread_id 里截 user_id，换一个人，同一个问题查到的记忆是空的。</li>
          <li><strong>实测分数待补。</strong>整理这篇文章时手头环境没接本地 Milvus，三条结果的具体 distance 数值这里先留空，不靠记忆硬填，后续本地补跑完再填进来。</li>
        </ul>
      </React.Fragment>
    ),
  },
];

export function PostBgeMilvusMemory() {
  return (
    <PostLayout
      title="给 Agent 装上长期记忆：bge-m3 向量加 Milvus，跑一遍就明白"
      dek="上一篇把长期记忆存在了内存里，重启就忘。这篇来点真的：bge-m3 编码，Milvus 存检索，再手写一个 MilvusStore 接进 LangGraph，让 Agent 真正按意思记住你。"
      dateTime="2026-11-20"
      date="2026 年 11 月 20 日"
      readingTime="约 9 分钟"
      metaDescription="bge-m3 把句子变成 1024 维向量，Milvus 按余弦相似度查回最相关的记忆，再手写一个 MilvusStore 接进 LangGraph。附完整 demo 与验证清单。"
      link={{ href: 'https://github.com/shengzhaowei/shanewei', label: '本站代码' }}
      toc={TOC_ITEMS}
      references={REFERENCES}
      appendixSections={APPENDIX}
    >
      <p>写完上一篇 LangChain 长期记忆的时候，其实我心里一直悬着一件事。</p>
      <p>那篇的 demo 用的是官方自带的 <code>InMemoryStore</code>，46 行代码跑通，看着挺清爽。但说实话，那玩意离「长期记忆」还差着十万八千里。程序一重启，刚才好不容易记住的「爱吃辣、不放香菜」瞬间清零。这哪叫长期记忆，顶多算个金鱼脑。</p>
      <p>更要命的是检索。内存版的 <code>search</code> 只是按命名空间把东西原封不动倒出来。五条十条还凑合，真要是跟一个用户聊了半年，攒了几百条记录，你总不能每次开口都把这几百条一股脑全塞给大模型吧？Token 烧不起，模型自己也得看晕。</p>
      <p>所以这篇，我们把欠下的这半截补上。</p>
      <p>向量模型选 <code>bge-m3</code>，向量库用 <code>Milvus</code>，再手写一个适配器接进 LangGraph 的 store。这套东西不是凭空攒的玩具，就是天宫那个医疗 Agent 里正在跑的方案。我们先用一个五句话的小 demo 把核心道理跑通，再一层层拆开看，它是怎么接进真实 Agent 里的。</p>

      <Heading id="intro">先拿一句库里没有的话去查</Heading>
      <p>检验一个记忆系统到底灵不灵，其实有个特别土、但也特别管用的办法：拿一句库里根本没有的话去查。</p>
      <p>你想想看。如果只能查回一模一样的原话，那拿数据库的 <code>LIKE</code> 或者关键词搜索就够了，费半天劲搞向量干嘛？真正有用的记忆，得能听懂意思。用户上次说「咯血」，今天换个说法问「咳嗽出血」，系统得知道这两句话说的是同一码事。</p>
      <p>所以我准备了五句话丢进库里：两句医疗、一句动物、两句生活。用来测试查询的那句是「咳嗽出血应该挂什么科」。这五个句子里，既没有「咳嗽出血」，也没有「挂什么科」这四个字。</p>
      <p>跑完之后，我只盯两件事：查回来的三条里，是不是清一色全是医疗？排在第一的，是不是「患者男，45 岁，反复咳嗽伴咯血两周」那一句？</p>
      <p>对了，动代码前先坦白一件事。整理这篇博客的时候，手头的环境里没装 FlagEmbedding，本地的 Milvus 也没连着，所以查回来的三条结果具体 distance 是零点几，我这里先不印。没亲眼盯着终端跑出来的数字，我不敢凭印象瞎填。图和代码都是实打实跑出来的，至于那三个小数点，等我回头在本地补跑一遍再贴进附录，你也完全可以直接照着附录的脚本在自己机器上验证。</p>

      <Heading id="embed">向量是把意思变成坐标</Heading>
      <p>很多人一听到「1024 维向量」，头皮就开始发麻，觉得这肯定是什么高深莫测的数学魔法。</p>
      <p>先别急着被数字吓到，代码其实短得离谱。模型用的是 <code>BGEM3FlagModel("BAAI/bge-m3")</code>，本地有缓存的话直接加载，不走下载。调一次 <code>model.encode(docs)</code>，取出里面的 <code>dense_vecs</code>，刚才那五句话，瞬间就变成了一个 5 行 1024 列的数组。</p>
      <pre><code>{`vecs = model.encode(docs)["dense_vecs"]
print(vecs.shape)  # (5, 1024)`}</code></pre>

      <img
        src={`${process.env.PUBLIC_URL}/bge-m3-milvus-long-term-memory-illustrations/01-vector-angle.png`}
        alt="小黑举着量角器量两个箭头之间的夹角，意思近的夹角小，意思远的指向另一边"
        width="2276"
        height="1280"
        decoding="async"
      />
      <p>那这 1024 个数到底是干嘛的？</p>
      <p>说白了，就是给每句话在空间里定了个坐标。你把它们想象成从原点出发的箭头。意思相近的两句话，箭头指的方向差不多，夹角就小，算出来的余弦相似度就高；八竿子打不着的两句话，一个往东一个往西，夹角就大。</p>
      <p>向量检索最底层的道理，其实就这一句话。剩下的，全是工程。</p>
      <p>有一点写代码的时候特别容易顺手忽略：查询那句话，必须过一遍<strong>同一个模型</strong>，算出一个 1024 维向量，再去库里比。哪天你手痒想换个新模型，对不起，坐标系全变了，旧库里的向量就成了废纸，得全部重导。换模型那天，第一反应一定先看库要不要重建。</p>

      <Heading id="umap">先看一眼，意思近的聚在一起</Heading>
      <p>1024 维的空间，人脑根本想象不出来。为了亲眼看看模型到底有没有「听懂」这些话，我用 UMAP 把向量硬压到了二维平面上，画了张实测图。横轴纵轴没什么物理单位，只看一件事：谁跟谁挨着。</p>
      <img
        src={`${process.env.PUBLIC_URL}/bge-m3-milvus-long-term-memory-illustrations/umap-projection.png`}
        alt="bge-m3 语义空间 UMAP 二维投影，四类句子各聚一堆，查询句以黑星落在医疗类旁边"
        width="1066"
        height="735"
        decoding="async"
      />
      <p>这张图刚画出来的时候，看着其实挺有意思的。</p>
      <p>画面上清清楚楚分成了四堆：医疗的蓝色聚在上面，动物的橙色窝在右下角，生活的绿色在中间偏下，美食的红色在左下。谁也没教它怎么分类，同类的句子自己就抱团了。「小猫喜欢在午后的阳光下睡觉」和「蓝鲸是地球上体积最大」，两句关于动物的话稳稳落在同一片橙色里；「今天天气很好，适合出门散步」和「今晚的月亮又圆又亮」，也紧挨在一起。</p>
      <p>重点看那颗黑星星——那就是我们没放进库里的查询句「咳嗽出血应该挂什么科」。</p>
      <p>它直接落在了医疗那堆旁边。虚线拉出去连着的三条，清一色全是医疗：最近的是「患者男，45 岁，反复咳嗽伴咯血两周」，接着是「感冒发烧时应多喝水多」，再远一点是「高血压患者应低盐饮食」。你看，「咳嗽出血」和「咯血」字面上连一个相同的字都没有，模型硬是把它们认成了一回事。</p>
      <p>当然，这里得泼一盆冷水，别把 UMAP 图当成最终裁判。把 1024 维强行拍扁成 2 维，路上肯定会丢信息。图上看着贴得最近的两点，回到 1024 维里未必排第一。这张图真正的价值，是帮你建立直觉和信心——意思相近的东西确实聚在了一起，至于谁排第一谁排第二，还得老老实实交给 Milvus 算出来的分数说了算。</p>

      <img
        src={`${process.env.PUBLIC_URL}/bge-m3-milvus-long-term-memory-illustrations/02-umap-clusters.png`}
        alt="小黑把纸团分进医疗、动物、生活、美食四个圈，新来的黑星星纸团落在医疗圈边上"
        width="2276"
        height="1280"
        decoding="async"
      />

      <Heading id="milvus-demo">五条入库，三条查回</Heading>
      <p>直觉有了，接下来真刀真枪入库。</p>
      <p>库用的是本地版 Milvus，零部署，地址就是 <code>http://localhost:19530</code>。集合名叫 <code>demo_bge_m3</code>。每次跑脚本前我都习惯先查一眼集合在不在，在就直接删掉重建，省得上一次测试的脏数据混进来，查出些莫名其妙的结果。</p>
      <pre><code>{`client = MilvusClient("http://localhost:19530")
if client.has_collection("demo_bge_m3"):
    client.drop_collection("demo_bge_m3")`}</code></pre>
      <p>这张 demo 表极简，只有三个字段：<code>id</code> 主键，<code>vector</code> 存 1024 维浮点向量，<code>text</code> 存原文，上限 500 字符。索引用 <code>FLAT</code>，度量选 <code>COSINE</code>。总共就五条数据，完全没必要上什么复杂的倒排索引，全量挨个比对，又快又准，还不折腾。</p>
      <pre><code>{`schema.add_field("vector", DataType.FLOAT_VECTOR, dim=1024)
idx.add_index(field_name="vector", index_type="FLAT",
              metric_type="COSINE")`}</code></pre>
      <p>入库就是把向量和原文配对塞进去。查的时候，把查询句同样编码成向量，调一下 <code>client.search</code>，设个 <code>limit=3</code>。返回的每条结果都带着一个 <code>distance</code> 和原文，这里的余弦距离越小，说明意思越贴近。五条数据跑下来，查回的三条全是医疗，排在最前面的，正是「咳嗽伴咯血」那句。</p>

      <img
        src={`${process.env.PUBLIC_URL}/bge-m3-milvus-long-term-memory-illustrations/05-attu-demo-data.png`}
        alt="Attu 数据浏览器里的 demo_bge_m3 集合，5 条数据，id、1024 维向量与原文一一对应"
        width="1303"
        height="590"
        decoding="async"
      />
      <p>数据写进去之后，我顺手打开 Attu 里的 <code>demo_bge_m3</code> 看了一眼。集合里稳稳躺着 5 条记录：<code>id</code> 是 Milvus 自动生成的一长串数字，<code>vector</code> 那栏只露出前三个数，后面标着 <code>+1021</code>，<code>text</code> 就是那五句原文。写代码做数据库集成，我特别喜欢这一步——数据到底进没进去，不用靠猜，打开浏览器亲眼数出来，心里才踏实。旁边那个 <code>agent</code> 开头的集合还是 0 条，那是给后面长期记忆留的坑位，demo 还没往里写。</p>
      <p>不过，demo 跑到这儿，其实只证明了一件事：向量检索能按意思找东西。</p>
      <p>它离真正的「记忆」，还差最后临门一脚。记忆要解决的不是查资料，而是另一件事——一条信息存下来，下次换个新会话还能翻出来，而且<strong>只能被它自己的主人翻出来</strong>。</p>

      <Heading id="milvus-store">LangGraph 只给了接口，适配器得手写</Heading>
      <p>回到 LangGraph 这边，有个挺现实的问题：官方只给了 Store 的抽象接口 <code>BaseStore</code>，自带了一个用来玩玩的 <code>InMemoryStore</code>，并没有现成的 Milvus 实现。</p>
      <p>没现成的，那就自己写一个。文件叫 <code>milvus_store.py</code>，类名叫 <code>MilvusStore</code>。</p>
      <p>听着像个大工程，其实真正必须你手写的方法只有两个：<code>batch</code> 和 <code>abatch</code>。平时用的 <code>get</code>、<code>put</code>、<code>search</code>、<code>delete</code>，<code>BaseStore</code> 底层都已经默认帮你转调到 <code>batch</code> 上了。你不用傻乎乎把每个方法重写一遍，只要在 <code>batch</code> 里把那几种 Op 分发清楚，整个 Store 就活了。</p>
      <pre><code>{`store = MilvusStore(
    alias="tiangong_milvus",
    embeddings=your_embedding_model,
    dims=1024,
)
agent = create_agent(model=llm, tools=tools, store=store)`}</code></pre>
      <p>写完之后接进 Agent，那种感觉特别爽：原来的业务代码几乎一行不用改。上一篇里传给 <code>graph.compile</code> 的那个 <code>InMemoryStore()</code>，直接替换成这个 <code>MilvusStore</code>，先查后写的逻辑原样保留。底层的引擎从内存换成了向量库，上层调用却毫无察觉。好接口省下的，就是以后重构时的命。</p>

      <Heading id="schema" level={3}>一张表六个字段</Heading>
      <p>真上生产，三字段的表就不够用了。长期记忆的集合叫 <code>agent_long_term_memory</code>，扩成了六个字段：主键 <code>id</code> 用命名空间和 key 拼出来；<code>namespace</code> 用来把不同用户的记忆隔开；<code>key</code> 是这条记忆在命名空间里的名字；<code>value_json</code> 存序列化后的原文；<code>embedding</code> 存向量；<code>created_at</code> 记写入时间。</p>
      <pre><code>{`fields = [
    FieldSchema(name="id", dtype=DataType.VARCHAR,
                max_length=512, is_primary=True),
    FieldSchema(name="namespace", dtype=DataType.VARCHAR,
                max_length=256),
    FieldSchema(name="key", dtype=DataType.VARCHAR,
                max_length=256),
    FieldSchema(name="value_json", dtype=DataType.VARCHAR,
                max_length=65535),
    FieldSchema(name="embedding", dtype=DataType.FLOAT_VECTOR,
                dim=dims),
    FieldSchema(name="created_at", dtype=DataType.DOUBLE),
]`}</code></pre>
      <p>文本和向量存在同一行里，各管一摊：查的时候比 <code>embedding</code>，捞出来之后解析 <code>value_json</code> 给人或者模型看。</p>
      <p>索引策略也得跟着升级。数据量一旦涨起来，demo 里那种 <code>FLAT</code> 全量硬算就会越来越慢，所以生产表换成了 <code>IVF_FLAT</code>，度量依然是 <code>COSINE</code>，<code>nlist</code> 设成 128，查询时 <code>nprobe</code> 设成 16。你可以把它理解成给图书馆分书架：先把所有书归到 128 个大类架子里，找书的时候不用逛遍全馆，只翻最可能的那 16 个架子。<code>nprobe</code> 调得越大，找得越全，但也越慢，16 是个在速度和准度之间挺舒服的折中。</p>
      <p>写入这块还有个小细节。Milvus 没有原生的 upsert，所以代码里是手动拼的：如果 <code>value</code> 是 <code>None</code>，就代表删除；正常写入时，先按 <code>id</code> 把旧记录删掉，再插进新记录，最后调一次 <code>flush</code> 落盘。土是土了点，但稳当。</p>

      <Heading id="batch" level={3}>batch 里那行 asyncio.run</Heading>
      <p>整个 <code>milvus_store.py</code> 里，有一行代码看着特别不起眼，但我觉得最值得单拎出来说一下。</p>
      <p>同步的 <code>batch</code> 方法，里面干脆利落地直接调了一句 <code>asyncio.run(self.abatch(list(ops)))</code>。</p>
      <pre><code>{`def batch(self, ops):
    return asyncio.run(self.abatch(list(ops)))`}</code></pre>
      <p>为什么不写大家更眼熟的 <code>get_event_loop().run_until_complete()</code>？</p>
      <p>因为 LangGraph 在跑同步工具的时候，会把它扔进线程池里执行。而线程池里新起的线程，默认根本没有 event loop，你调 <code>get_event_loop()</code>，程序当场就给你抛一个 <code>RuntimeError</code> 看。<code>asyncio.run</code> 每次都会老老实实新建一个独立的 loop，塞进哪个线程里都能稳稳跑通。所以如果你以后抄这段代码，千万别手痒顺手给它「优化」回 <code>get_event_loop</code>，改完必炸。</p>
      <p>至于检索那半截，写在 <code>_asearch</code> 里，分了两条路：传了查询词，就编码成向量按 COSINE 查，顺手带上 <code>namespace</code> 前缀过滤；没传查询词，就不走向量，直接按 <code>namespace</code> 前缀列举。留着这第二条路挺实用的——有时候 Agent 只是想看看某个人名下到底存了哪些记忆，总不能逼着它硬编一句查询词去搜吧。</p>

      <Heading id="store-tools">两个工具，Agent 才真的会用</Heading>
      <p>把 Milvus 接好、Store 写完，是不是就大功告成了？</p>
      <p>还真不是。上一篇聊过一个很反直觉的事实：LangGraph 的 store 是个被动仓库，它不会自己盯着对话、自动帮你提炼记忆。什么时候该翻旧账，什么时候该掏小本本记下来，全得封装成工具，亲手交到 Agent 手里。</p>
      <p>文件叫 <code>store_tools.py</code>，里面干干净净，就两个工具：<code>save_memory</code> 和 <code>search_memory</code>。</p>
      <p>俩工具干活之前，都得先做同一件事——查户口。从 <code>thread_id</code> 里把 <code>user_id</code> 抠出来。我们约定 <code>thread_id</code> 的格式是「用户 ID 冒号会话 ID」，截冒号前面那段就是用户。要是连用户 ID 都拿不到，二话不说直接返回「无法获取用户 ID」，绝不往下走半步。</p>
      <pre><code>{`def get_user_id(runtime: ToolRuntime):
    if runtime.config.get("configurable"):
        thread_id = runtime.config.get("configurable").get("thread_id")
        if thread_id:
            return thread_id.split(":")[0]
    return None`}</code></pre>
      <p><code>save_memory</code> 专门用来记那些跨会话依然有价值的信息，比如在医疗场景里，用户的过敏史、病史、用药史、个人偏好。<code>key</code> 用 <code>memory_</code> 拼上当前时间戳，命名空间定死成 <code>("users", user_id, "memories")</code>，值里只放 <code>content</code> 和 <code>timestamp</code> 两项。一句话存一条，颗粒度细一点，别把整段聊天记录糊成一团塞进去。</p>
      <pre><code>{`await runtime.store.aput(
    namespace=("users", user_id, "memories"),
    key=key,
    value={"content": content, "timestamp": time.time()},
)`}</code></pre>
      <p><code>search_memory</code> 则负责回忆，默认 <code>limit=5</code>。查到了，就把每条的 <code>content</code> 拼成几行干净的文本返回；没查到，就老实回一句「没有找到相关记忆」。注意，工具吐回去的不是冷冰冰的原始对象，而是直接喂给大模型读的自然语言。模型扫一眼这几行历史记忆，就能顺理成章接着往下聊。</p>
      <p>这两个工具一左一右，其实就是上一篇那句「先查后写」的真正落地版。开口回答前先 <code>search</code>，聊到关键处再 <code>save</code>。至于「什么算关键、值不值得存」，目前还是靠工具描述里的触发条件，让模型自己拿捏。</p>

      <img
        src={`${process.env.PUBLIC_URL}/bge-m3-milvus-long-term-memory-illustrations/03-search-then-write.png`}
        alt="小黑一手翻旧卡片，一手写新卡片，箭头指向 Milvus 向量库的箱子"
        width="2048"
        height="1152"
        decoding="async"
      />

      <Heading id="pitfalls">四个坑</Heading>
      <p>架构图画起来都很优雅，但真把这三份代码凑到一起读、一起跑，坑是一个接一个冒出来的。下面这四个，是我印象最深的，提前标出来，省得你回头再踩一遍。</p>
      <ul>
        <li><strong>维度要对上，而且是三个地方同时对上。</strong>bge-m3 吐出来的是 1024 维，Milvus 集合字段的 <code>dim</code> 是 1024，<code>MilvusStore</code> 里的默认 <code>dims</code> 也是 1024。代码注释里的用法示例曾经写着 <code>dims=1536</code>，那是另一个模型的维度，顺手照抄过去直接就报错。换模型时，这三处必须一块改，改完再建表。</li>
        <li><strong>集合一旦已经存在，改 <code>dims</code> 根本不起作用。</strong><code>_ensure_collection</code> 的逻辑是先看集合在不在，在就直接返回，压根不管你新传进来的 <code>dims</code> 是多少。换了向量维度却忘了删旧集合，新数据往旧表里硬塞，报错的地方离真正的原因隔了老远，排查起来特别折磨人。</li>
        <li><strong>命名空间一旦串台，「记住你」瞬间变成「泄密」。</strong>医疗场景里这事开不得半点玩笑。<code>search</code> 和 <code>put</code> 必须死死按 <code>user_id</code> 过滤，拿不到 <code>user_id</code> 直接拒掉。上一篇验证过的那条红线在这里一样生效：换一个人来问同一个问题，查出来的记忆必须是空的。</li>
        <li><strong>千万别把用户的问句当记忆存进去。</strong>这个坑上一篇就踩过一次。<code>save_memory</code> 只该收陈述句。用户问一句「我喜欢喝什么」，这里面压根没有任何偏好信息，你要是顺手给存进库里，下次检索出来，用户画像那栏迟早多出一个莫名其妙的问号。只存用户明确透露、纠正、或者点名让你记住的事实。</li>
      </ul>
      <p>顺带再记一笔未完成的边角：<code>ListNamespacesOp</code> 在 <code>abatch</code> 里现在直接返回空列表。也就是说，如果 Agent 想查某个人名下到底有哪些记忆分类，目前是列不出来的。提前知道它还没实现，免得以后调试时对着空列表怀疑半天是不是权限配错了。</p>

      <img
        src={`${process.env.PUBLIC_URL}/bge-m3-milvus-long-term-memory-illustrations/04-dimension-mismatch.png`}
        alt="小黑推着一把太长的钥匙去开门锁，旁边挂钩上挂着一把正确的短钥匙"
        width="2048"
        height="1152"
        decoding="async"
      />

      <Heading id="closing">写完之后，下一步</Heading>
      <p>走到这一步，长期记忆的存储总算真正落了地。</p>
      <p>把内存换成 Milvus 之后，<code>search</code> 不再是把所有条目一股脑倒出来，而是按语义相似度挑出最贴近的五条。拿上一篇 demo 里那四句话换上这个新 store 再跑一遍，到了第三句新会话里，它依然会记得给你推荐又辣又不放香菜的菜。</p>
      <p>其实做到这儿，我突然有点感慨。平时大家聊 Agent，聊得最多的都是模型多聪明、推理多强。但真用起来你会发现，如果一个助手每次见面都把你当陌生人，上次聊过的过敏史、忌口、偏好全忘得一干二净，哪怕它智商再高，你也很难真的信任它。从字面匹配跨到语义检索，从重启就忘跨到持久落盘，工程上看只是多了一张六字段的表和两个小工具，但对用户来说，这是它从「一次性问答机」变成「记得住你的熟人」的分水岭。</p>
      <p>当然，这套东西离顺手还远着呢。接下来我打算先动两件事：一件是把这份 demo 的实测分数跑出来，三条结果的 <code>distance</code> 各是多少，老老实实填进附录的验证清单里，把那个空位补上；另一件，是把 <code>save</code> 这一步从现在的提示词触发，升级成专门的模型抽取——用户说完一句话，模型自己在后台判断值不值得留，值得留的再提炼成一句干净的陈述写进库里。</p>
      <p>抽取后移那是再下一步的事了。先把存储跑稳，再动写入这半截，一步一步来。</p>
    </PostLayout>
  );
}

export default PostBgeMilvusMemory;
