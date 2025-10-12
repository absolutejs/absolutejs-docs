import type { Config } from '@docusaurus/types';
import remarkShikiTwoslash from 'remark-shiki-twoslash';
import rehypeRaw from 'rehype-raw';

const config: Config = {
  title: 'AbsoluteJS Docs',
  url: 'http://localhost',
  baseUrl: '/',
  favicon: 'img/favicon.ico',
  i18n: { defaultLocale: 'en', locales: ['en'] },

  presets: [
    [
      'classic',
      {
        docs: {
          path: 'docs',
          sidebarPath: './sidebars.ts',
          // TwoSlash support via remark plugin (enabled)
          remarkPlugins: [
            [
              remarkShikiTwoslash,
              {
                // Provide the TS module and a path to tsconfig.json (not an inline object)
                tsModule: require('typescript'),
                tsconfig: './tsconfig.json',
                themes: ['github-light', 'github-dark']
              }
            ]
          ]
          ,
          rehypePlugins: [[rehypeRaw, { passThrough: ['mdxjsEsm', 'mdxFlowExpression', 'mdxJsxFlowElement'] }]]
        },
        blog: false,
        theme: { customCss: './src/css/custom.css' }
      }
    ]
  ],
};

export default config;
