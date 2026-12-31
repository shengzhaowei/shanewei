// 给 AI 助手和爬虫的站点导读，格式遵循 llmstxt.org
import { DIRECTORIES } from '../lib/posts';
import { ABOUT, EBOOK, HANDBOOK, POSTS_INDEX, chapterDescription, chapterName } from '../lib/pages';
import { CRAFTSAIL_BOOK_CATEGORIES } from '../craftsail-book/catalog';
import { ALL_CHAPTERS } from '../books/claudeCodeBookData';
import { PROFILES, SITE, absolute } from '../lib/site';

const line = (title, path, note) => `- [${title}](${path.startsWith('http') ? path : absolute(path)})${note ? `: ${note}` : ''}`;

export const GET = () => new Response(`# ${SITE.name}

> ${SITE.description}

## Start here

${[ABOUT, POSTS_INDEX, HANDBOOK, EBOOK].map((page) => line(page.title, page.path, page.description)).join('\n')}

${DIRECTORIES.map((directory) => `## ${directory.name}

${directory.posts.map((post) => line(post.title, post.path, post.metaDescription)).join('\n')}`).join('\n\n')}

## ${EBOOK.title}

${ALL_CHAPTERS.map((chapter) => line(chapterName(chapter), `${EBOOK.path}/${chapter.id}`, chapterDescription(chapter).split('本章内容：')[1])).join('\n')}

${CRAFTSAIL_BOOK_CATEGORIES.map((category) => `## ${HANDBOOK.title}：${category.name}

${category.articles.map((article) => line(article.title, `${HANDBOOK.path}/${article.category}/${article.slug}`, article.summary)).join('\n')}`).join('\n\n')}

## Optional

${line('X @szw666888', PROFILES.x)}
${line('GitHub', PROFILES.github)}
${line('Craftsail', PROFILES.craftsail)}
${line('learnagentai.top', PROFILES.learnagentai)}
${line('RSS', '/rss.xml')}
`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
