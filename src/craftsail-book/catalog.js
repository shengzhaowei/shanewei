import growthArticles from './growth';
import seoArticles from './seo';
import siteArticles from './site';
import referenceArticles from './reference';

export const CRAFTSAIL_BOOK_CATEGORIES = [
  {
    id: 'growth',
    name: '增长与商业化',
    eyebrow: '01 · GROWTH & MONETIZATION',
    description: '把海外运营拆成数学建模题：流量公式、社媒增长、PMF、社区与冷外联、出海收款、广告变现和 iOS 上架全链路。',
    articles: growthArticles,
  },
  {
    id: 'seo',
    name: 'SEO 与 AI 搜索收录',
    eyebrow: '02 · SEO & AI SEARCH',
    description: '搜索引擎和 AI 爬虫到底怎么看你的站：从 HTML 落地、GSC/Bing 实操、小语种收录、外链建设到 AI 推荐监测。',
    articles: seoArticles,
  },
  {
    id: 'site',
    name: '建站与工程接入',
    eyebrow: '03 · SITE ENGINEERING',
    description: '产品站绕不开的工程硬骨头，从 Google 与 GitHub OAuth 登录的 PKCE 细节到账号合并边界。',
    articles: siteArticles,
  },
  {
    id: 'reference',
    name: '海外一手参考译文',
    eyebrow: '04 · FIELD REFERENCES',
    description: '精读并翻译的海外一线实操资料：2026 GSC 数据异常、GA4 SEO 分析、第二页关键词冲刺与 Startup Guide 四部曲。',
    articles: referenceArticles,
  },
];

export const ALL_CRAFTSAIL_ARTICLES = CRAFTSAIL_BOOK_CATEGORIES.flatMap((cat) =>
  cat.articles.map((art) => ({
    ...art,
    categoryName: cat.name,
  }))
);

export const findCraftsailCategory = (categoryId) =>
  CRAFTSAIL_BOOK_CATEGORIES.find((cat) => cat.id === categoryId) || null;

export const findCraftsailArticle = (categoryId, slug) =>
  ALL_CRAFTSAIL_ARTICLES.find((art) => art.category === categoryId && art.slug === slug) || null;

export const getCraftsailArticleNeighbors = (categoryId, slug) => {
  const idx = ALL_CRAFTSAIL_ARTICLES.findIndex(
    (art) => art.category === categoryId && art.slug === slug
  );
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? ALL_CRAFTSAIL_ARTICLES[idx - 1] : null,
    next: idx < ALL_CRAFTSAIL_ARTICLES.length - 1 ? ALL_CRAFTSAIL_ARTICLES[idx + 1] : null,
  };
};
