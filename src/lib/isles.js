// 首页海图上的目的地。标题、简介和链接来自真实内容，这里只补岛名。
// 坐标、大小和层数在 scripts/chart.js。
import { DIRECTORIES } from './posts';
import { EBOOK, HANDBOOK } from './pages';
import { CRAFTSAIL_BOOK_CATEGORIES } from '../craftsail-book/catalog';
import { OPEN_SOURCE_MERGED_TOTAL, OPEN_SOURCE_PROJECTS, X_POSTS, X_PROFILE_URL } from '../data/profile';

const NAMES = { agent: 'Agent 岛', 'memory-rag': '记忆群岛', 'harness-infra': 'Harness 岬', 'geo-product': 'GEO 岛' };

export const ISLES = [
  ...DIRECTORIES.map((directory) => ({
    id: directory.id,
    port: NAMES[directory.id],
    title: directory.name,
    description: directory.description,
    href: `/posts#${directory.id}`,
    items: [
      ...directory.posts.map((post) => ({ title: post.title, href: post.path })),
      ...(directory.callout ? [{ title: `${EBOOK.title}（电子书）`, href: directory.callout.to }] : []),
    ],
  })),
  {
    id: 'handbook',
    port: '出海手册礁',
    title: HANDBOOK.title,
    description: '32 篇中文实操文章，把海外增长拆成工程题。',
    href: HANDBOOK.path,
    items: CRAFTSAIL_BOOK_CATEGORIES.flatMap((category) =>
      category.articles.map((article) => ({ title: article.title, href: `/craftsail-book/${article.category}/${article.slug}` }))),
  },
  {
    id: 'open-source',
    port: '开源海',
    title: `${OPEN_SOURCE_MERGED_TOTAL} 个合并进上游的 PR`,
    description: '每个浮标是一个开源项目，越高代表合并得越多。',
    href: '/about#open-source',
    items: OPEN_SOURCE_PROJECTS.map((project) => ({
      title: `${project.name}，合并 ${project.merged} 个`,
      href: `https://github.com/${project.repo}`,
      label: project.name,
      merged: project.merged,
    })),
  },
  {
    id: 'x',
    title: '在 X 上写过',
    description: '近期浏览较高的几条，海面上的漂流瓶就是它们。',
    href: '/about#x-posts',
    items: X_POSTS.filter((post) => post.views).slice(0, 5).map((post) => ({ title: post.title, href: post.url || X_PROFILE_URL, note: post.summary })),
  },
];
