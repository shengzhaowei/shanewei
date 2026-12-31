// JSON-LD。首页给出完整的人物与站点实体，内页只用 @id 引用，不重复描述。
import { SITE, PROFILES, absolute, ogImage } from './site';

export const PERSON_ID = `${SITE.url}/#person`;
export const WEBSITE_ID = `${SITE.url}/#website`;

export const person = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name: SITE.name,
  url: `${SITE.url}/`,
  image: `${SITE.url}/icon-512.png`,
  jobTitle: 'AI Agent 开发工程师',
  description: 'Craftsail 联合创始人，做企业级 AI Agent、MCP 工具链、企业知识库与安全评测，关注 SEO/GEO、AI Agents、AI Infra、RAG、AIGC。',
  worksFor: { '@type': 'Organization', name: 'Craftsail', url: PROFILES.craftsail },
  address: { '@type': 'PostalAddress', addressLocality: '北京' },
  knowsAbout: ['AI Agents', 'AI Infra', 'RAG', 'AIGC', 'SEO', 'GEO'],
  sameAs: Object.values(PROFILES),
};

export const website = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: `${SITE.url}/`,
  name: SITE.name,
  description: SITE.description,
  inLanguage: SITE.lang,
  publisher: { '@id': PERSON_ID },
};

export const breadcrumb = (...trail) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [['首页', '/'], ...trail].map(([name, path], index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name,
    item: absolute(path),
  })),
});

export const itemList = (name, items) => ({
  '@type': 'ItemList',
  name,
  numberOfItems: items.length,
  itemListElement: items.map((item, index) => ({ '@type': 'ListItem', position: index + 1, name: item.title, url: absolute(item.path) })),
});

export const article = (type, { path, title, description, published, modified, section, ...extra }) => ({
  '@type': type,
  '@id': `${absolute(path)}#article`,
  headline: title,
  description,
  url: absolute(path),
  mainEntityOfPage: absolute(path),
  image: `${SITE.url}${ogImage(path)}`,
  inLanguage: SITE.lang,
  author: { '@id': PERSON_ID, '@type': 'Person', name: SITE.name, url: `${SITE.url}/about` },
  publisher: { '@id': PERSON_ID },
  isPartOf: { '@id': WEBSITE_ID },
  ...(published && { datePublished: published, dateModified: modified || published }),
  ...(section && { articleSection: section }),
  ...extra,
});
