// 所有文章的唯一来源：src/posts/<目录>/*.jsx，每篇导出 meta 和默认组件。
// 新增文章不用登记，列表、sitemap、RSS、llms.txt、分享图都会自动带上。
import { BLOG_DIRECTORIES } from '../data/directories';

const modules = import.meta.glob('../posts/*/*.jsx', { eager: true });

export const POSTS = Object.entries(modules)
  .map(([file, module]) => {
    if (!module.meta || !module.default) throw new Error(`${file} 需要导出 meta 和默认组件`);
    if (!BLOG_DIRECTORIES.some((directory) => directory.id === module.meta.directory)) {
      throw new Error(`${file} 的 meta.directory 不在 data/directories.js 里`);
    }
    return { ...module.meta, path: `/posts/${module.meta.slug}`, Component: module.default };
  })
  .sort((a, b) => b.dateTime.localeCompare(a.dateTime) || a.slug.localeCompare(b.slug));

export const DIRECTORIES = BLOG_DIRECTORIES.map((directory) => ({
  ...directory,
  posts: POSTS.filter((post) => post.directory === directory.id),
}));

export const directoryOf = (post) => BLOG_DIRECTORIES.find((directory) => directory.id === post.directory);
