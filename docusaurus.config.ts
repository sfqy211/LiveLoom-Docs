import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import {themes as prismThemes} from 'prism-react-renderer';

const config: Config = {
  title: 'LiveLoom Docs',
  tagline: 'LiveLoom（万象）品牌下三个项目的文档：LiveLoom Web（万象台）、DeskRadio 与 DanmakuKit',
  favicon: 'img/favicon.svg',

  url: 'https://sfqy211.github.io',
  baseUrl: '/LiveLoom-Docs/',
  organizationName: 'sfqy211',
  projectName: 'LiveLoom-Docs',

  onBrokenLinks: 'warn',
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },
  trailingSlash: true,

  i18n: {
    defaultLocale: 'zh-Hans',
    locales: ['zh-Hans'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          path: 'docs/danmaku-kit',
          routeBasePath: 'danmaku-kit',
          sidebarPath: './sidebars/danmaku-kit.ts',
          editUrl: 'https://github.com/sfqy211/LiveLoom-Docs/edit/main/',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  plugins: [
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'deskradio',
        path: 'docs/deskradio',
        routeBasePath: 'deskradio',
        sidebarPath: './sidebars/deskradio.ts',
        editUrl: 'https://github.com/sfqy211/LiveLoom-Docs/edit/main/',
      },
    ],
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'liveloom',
        path: 'docs/liveloom',
        routeBasePath: 'liveloom',
        sidebarPath: './sidebars/liveloom.ts',
        editUrl: 'https://github.com/sfqy211/LiveLoom-Docs/edit/main/',
      },
    ],
  ],

  themes: [
    [
      require.resolve('@easyops-cn/docusaurus-search-local'),
      {
        hashed: true,
        language: ['zh'],
        indexDocs: true,
        indexBlog: false,
        indexPages: true,
        docsRouteBasePath: ['/deskradio', '/liveloom', '/danmaku-kit'],
      },
    ],
  ],

  themeConfig: {
    image: 'img/logo.svg',
    navbar: {
      title: 'LiveLoom',
      logo: {
        alt: 'LiveLoom',
        src: 'img/logo.svg',
      },
      items: [
        {to: '/liveloom/', label: 'LiveLoom Web', position: 'left'},
        {to: '/deskradio/', label: 'DeskRadio', position: 'left'},
        {to: '/danmaku-kit/', label: 'DanmakuKit', position: 'left'},
        {
          href: 'https://github.com/sfqy211',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: '文档',
          items: [
            {label: 'LiveLoom Web', to: '/liveloom/'},
            {label: 'DeskRadio', to: '/deskradio/'},
            {label: 'DanmakuKit', to: '/danmaku-kit/'},
          ],
        },
        {
          title: '生态',
          items: [
            {label: 'GitHub', href: 'https://github.com/sfqy211'},
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} LiveLoom（万象）. AGPL-3.0.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
    colorMode: {
      defaultMode: 'dark',
      disableSwitch: false,
      respectPrefersColorScheme: true,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
