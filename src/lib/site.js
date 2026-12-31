export const SITE = {
  url: 'https://shengzhaowei.me',
  name: 'shane wei',
  lang: 'zh-CN',
  title: 'shane wei · 企业级 AI Agent、RAG 与出海增长实操笔记',
  description:
    'shane wei（X：@szw666888）的个人网站：企业级 AI Agent、MCP 工具链、知识库与安全评测的原创长文，附《Claude Code 源码精读》与出海运营手册。',
};

export const PROFILES = {
  x: 'https://x.com/szw666888',
  github: 'https://github.com/shengzhaowei',
  craftsail: 'https://craftsail.com/',
  learnagentai: 'https://www.learnagentai.top/',
};

export const absolute = (path) => (path === '/' ? `${SITE.url}/` : `${SITE.url}${path}`);
export const ogImage = (path) => `/og${path === '/' ? '/home' : path}.png`;
