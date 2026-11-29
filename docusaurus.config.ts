import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import {themes as prismThemes} from 'prism-react-renderer';

const config: Config = {
  title: 'LiveLoom Docs',
  tagline: '单机、网页、录制节点与共享内核的统一文档',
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
          editUrl: 'https://github.com/sfqy211/LiveLoom-Docs/edit/main/docs/danmaku-kit/',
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
        editUrl: 'https://github.com/sfqy211/LiveLoom-Docs/edit/main/docs/deskradio/',
      },
    ],
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'liveloom',
        path: 'docs/liveloom',
        routeBasePath: 'liveloom',
        sidebarPath: './sidebars/liveloom.ts',
        editUrl: 'https://github.com/sfqy211/LiveLoom-Docs/edit/main/docs/liveloom/',
      },
    ],
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'recorder',
        path: 'docs/recorder',
        routeBasePath: 'recorder',
        sidebarPath: './sidebars/recorder.ts',
        editUrl: 'https://github.com/sfqy211/LiveLoom-Docs/edit/main/docs/recorder/',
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
        docsRouteBasePath: ['/deskradio', '/liveloom', '/recorder', '/danmaku-kit'],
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
        {to: '/deskradio/', label: 'DeskRadio', position: 'left'},
        {to: '/liveloom/', label: 'LiveLoom Web', position: 'left'},
        {to: '/recorder/', label: 'Recorder', position: 'left'},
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
          title: '产品',
          items: [
            {label: 'DeskRadio', to: '/deskradio/'},
            {label: 'LiveLoom Web', to: '/liveloom/'},
            {label: 'LiveLoom Recorder', to: '/recorder/'},
          ],
        },
        {
          title: '开发',
          items: [
            {label: 'DanmakuKit', to: '/danmaku-kit/'},
            {label: 'GitHub', href: 'https://github.com/sfqy211'},
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} LiveLoom. AGPL-3.0.`,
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
