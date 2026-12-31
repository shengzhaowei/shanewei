// 全站可收录页面清单。sitemap、llms.txt 和分享图都从这里生成。
import { SITE } from './site';
import { POSTS, directoryOf } from './posts';
import { ALL_CRAFTSAIL_ARTICLES } from '../craftsail-book/catalog';
import { ALL_CHAPTERS, BOOK } from '../books/claudeCodeBookData';

export const HANDBOOK = {
  path: '/craftsail-book',
  title: 'CraftSail 出海运营手册',
  description: `收录 craftsail-book 全部 ${ALL_CRAFTSAIL_ARTICLES.length} 篇出海实操文章：增长与商业化、SEO 与 AI 搜索收录、建站工程接入、海外一手参考译文。`,
};
export const EBOOK = {
  path: '/books/claude-code',
  title: 'Claude Code 源码精读',
  description: '从 npm 包 source map 还原出来的 Claude Code 完整源码精读：实战上手 4 章，源码精读 8 章，带你一层层翻开终端 Agent 的真实内核。',
};
export const POSTS_INDEX = {
  path: '/posts',
  title: '原创专栏目录',
  description: `shane wei 的 ${POSTS.length} 篇原创长文，按 AI Agents 工程落地、记忆与 RAG、AI Infra 与 Harness、SEO/GEO 与产品复盘四个目录整理。`,
};
export const ABOUT = {
  path: '/about',
  title: '关于 shane wei',
  description: 'shane wei，Craftsail 联合创始人，企业级 AI Agent 开发工程师。正在做的产品、合并进 10 个上游项目的 87 个开源 PR，以及在 X 上写过的热门帖子。',
};

// 附录的编号和标题都以「附录」开头，不重复写
export const chapterName = ({ code, title }) => (title.startsWith(code) ? title : `${code} ${title}`);

// 章节导语太短，不够做描述，用章节名加前几个小节拼出一句有信息量的话，控制在搜索结果能显示的长度内
export const chapterDescription = (chapter) => {
  let text = `《${EBOOK.title}》${chapterName(chapter)}。本章内容：`;
  const labels = chapter.outline.map((item) => item.label);
  let count = 0;
  for (let length = text.length; count < labels.length && (length += labels[count].length + 1) <= 92;) count += 1;
  text += labels.slice(0, count).join('、');
  return `${text}${count < labels.length ? '等' : ''}。`;
};

export const PAGES = [
  { path: '/', title: 'shane wei 的航海图', description: SITE.description, label: '企业级 AI Agent 实操笔记' },
  { ...POSTS_INDEX, label: 'shane wei 的专栏' },
  ...POSTS.map((post) => ({ path: post.path, title: post.title, description: post.metaDescription, label: directoryOf(post).name, lastmod: post.updated || post.dateTime })),
  { ...HANDBOOK, label: `${ALL_CRAFTSAIL_ARTICLES.length} 篇出海实操` },
  ...ALL_CRAFTSAIL_ARTICLES.map((article) => ({
    path: `/craftsail-book/${article.category}/${article.slug}`,
    title: article.title,
    description: article.summary,
    label: `出海运营手册 · ${article.categoryName}`,
  })),
  { ...EBOOK, label: 'shane wei 的电子书' },
  ...ALL_CHAPTERS.map((chapter) => ({
    path: `/books/claude-code/${chapter.id}`,
    title: chapter.title,
    description: chapterDescription(chapter),
    label: `${BOOK.brand} 源码精读 · ${chapter.code}`,
  })),
  { ...ABOUT, label: 'Craftsail 联合创始人' },
];
