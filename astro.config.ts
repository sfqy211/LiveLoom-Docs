import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import starlight from '@astrojs/starlight';
import mermaid from 'astro-mermaid';

import { readingTimeRemarkPlugin, responsiveTablesRehypePlugin } from './src/utils/frontmatter';

export default defineConfig({
  output: 'static',
  site: 'https://sfqy211.github.io',
  base: '/DeskRadio-Docs',
  trailingSlash: 'always',
  redirects: {
    '/': '/DeskRadio-Docs/docs/',
    '/guide/quick-start': '/DeskRadio-Docs/docs/guide/quick-start/',
    '/guide/start': '/DeskRadio-Docs/docs/guide/start/',
    '/guide/install': '/DeskRadio-Docs/docs/guide/install/',
    '/guide/features': '/DeskRadio-Docs/docs/guide/features/',
    '/guide/account': '/DeskRadio-Docs/docs/guide/account/',
    '/guide/room': '/DeskRadio-Docs/docs/guide/room/',
    '/guide/danmaku': '/DeskRadio-Docs/docs/guide/danmaku/',
    '/guide/auto': '/DeskRadio-Docs/docs/guide/auto/',
    '/guide/live': '/DeskRadio-Docs/docs/guide/live/',
    '/guide/listen': '/DeskRadio-Docs/docs/guide/listen/',
    '/guide/stt': '/DeskRadio-Docs/docs/guide/stt/',
    '/guide/ai': '/DeskRadio-Docs/docs/guide/ai/',
    '/guide/window': '/DeskRadio-Docs/docs/guide/window/',
    '/guide/template': '/DeskRadio-Docs/docs/guide/template/',
    '/guide/proxy': '/DeskRadio-Docs/docs/guide/proxy/',
    '/architecture/overview': '/DeskRadio-Docs/docs/architecture/overview/',
    '/architecture/structure': '/DeskRadio-Docs/docs/architecture/structure/',
    '/architecture/dataflow': '/DeskRadio-Docs/docs/architecture/dataflow/',
    '/architecture/frontend': '/DeskRadio-Docs/docs/architecture/frontend/',
    '/architecture/backend': '/DeskRadio-Docs/docs/architecture/backend/',
    '/api/bili': '/DeskRadio-Docs/docs/api/bili/',
    '/api/ipc': '/DeskRadio-Docs/docs/api/ipc/',
    '/api/events': '/DeskRadio-Docs/docs/api/events/',
    '/api/mcp': '/DeskRadio-Docs/docs/api/mcp/',
    '/research/notes': '/DeskRadio-Docs/docs/research/notes/',
    '/docs/quick-start': '/DeskRadio-Docs/docs/guide/quick-start/',
    '/docs/features': '/DeskRadio-Docs/docs/guide/features/',
  },

  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'viewport',
  },

  integrations: [
    sitemap(),
    starlight({
      title: 'DeskRadio（工位电台）文档',
      description: 'DeskRadio（工位电台）的使用文档。',
      locales: {
        root: { label: '简体中文', lang: 'zh-CN' },
      },
      sidebar: [
        {
          label: '快速开始',
          items: [
            { label: '快速开始', link: 'docs/guide/quick-start/' },
            { label: '首次启动', link: 'docs/guide/start/' },
            { label: '安装与更新', link: 'docs/guide/install/' },
            { label: '功能总览', link: 'docs/guide/features/' },
          ],
        },
        {
          label: '核心功能',
          items: [
            { label: '账号', link: 'docs/guide/account/' },
            { label: '直播间', link: 'docs/guide/room/' },
            { label: '弹幕收发', link: 'docs/guide/danmaku/' },
            { label: '自动发送', link: 'docs/guide/auto/' },
            { label: '直播音频', link: 'docs/guide/live/' },
            { label: '听视频', link: 'docs/guide/listen/' },
            { label: '语音转字幕', link: 'docs/guide/stt/' },
            { label: 'AI 接入', link: 'docs/guide/ai/' },
            { label: '窗口', link: 'docs/guide/window/' },
            { label: '消息模板', link: 'docs/guide/template/' },
            { label: '网络代理', link: 'docs/guide/proxy/' },
          ],
        },
        {
          label: '技术架构',
          items: [
            { label: '架构总览', link: 'docs/architecture/overview/' },
            { label: '项目结构', link: 'docs/architecture/structure/' },
            { label: '数据流', link: 'docs/architecture/dataflow/' },
            { label: '前端', link: 'docs/architecture/frontend/' },
            { label: '后端', link: 'docs/architecture/backend/' },
          ],
        },
        {
          label: 'API 参考',
          items: [
            { label: 'B 站接口', link: 'docs/api/bili/' },
            { label: 'IPC 命令', link: 'docs/api/ipc/' },
            { label: '事件', link: 'docs/api/events/' },
            { label: 'MCP', link: 'docs/api/mcp/' },
          ],
        },
        {
          label: '技术调研',
          collapsed: true,
          items: [{ label: '技术调研笔记', link: 'docs/research/notes/' }],
        },
        { label: '常见问题', link: 'docs/faq/' },
      ],
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/sfqy211/DeskRadio' },
      ],
      customCss: ['./src/assets/styles/starlight.css'],
      components: {
        SiteTitle: './src/components/starlight/SiteTitle.astro',
      },
      favicon: '/DeskRadio-Docs/favicon.svg',
      credits: false,
    }),
    mermaid({
      theme: 'neutral',
      autoTheme: true,
    }),
    mdx(),
  ],

  markdown: {
    processor: unified({
      remarkPlugins: [readingTimeRemarkPlugin],
      rehypePlugins: [responsiveTablesRehypePlugin],
    }),
    shikiConfig: {
      // Code blocks follow the site theme; see the `.astro-code` rules in tailwind.css.
      themes: { light: 'github-light', dark: 'github-dark' },
    },
  },

  vite: {
    resolve: {
      alias: { '~': fileURLToPath(new URL('./src', import.meta.url)) },
    },
  },
});
