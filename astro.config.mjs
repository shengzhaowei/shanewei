import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import optimizeImages from './scripts/optimize-images.mjs';

export default defineConfig({
  site: 'https://shengzhaowei.me',
  // 输出到 build/，Cloudflare 后台的构建设置不用改
  outDir: './build',
  // 生成 /posts/x.html，线上网址保持 /posts/x，不带结尾斜杠
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [react(), optimizeImages()],
});
