import type { Guide } from '../../../components/documentation/GuideView';

const install = `bun add @angular/localize`;

const config = `// absolute.config.ts
export default defineConfig({
  angular: {
    localize: {
      translations: {
        de: './locale/messages.de.xlf',
        fr: './locale/messages.fr.json'
      }
    }
  },
  angularDirectory: './angular',
  i18n: { defaultLocale: 'en', locales: ['en', 'fr', 'de'] }
});`;

const mark = `/// <reference types="@angular/localize" />
const title = $localize\`:@@title:Welcome\`;

@Component({
  template: \`<h1 i18n="@@greeting">Hello world</h1>\`
})`;

const extract = `absolute i18n extract --angular`;

export const angularLocalizeGuide: Guide = {
	id: 'angular-localize',
	intro: 'Translate Angular’s own i18n, `i18n` attributes in templates and `$localize` in code, for each request’s locale from a single build.',
	sections: [
		{
			blocks: [
				'Install Angular’s localize package:',
				{ code: install, language: 'bash' },
				'Give each locale a translation file, with paths from the project root:',
				{ code: config, language: 'typescript' },
				'Mark text the way Angular does:',
				{ code: mark, language: 'typescript' },
				'The i18n plugin (`i18nPlugin`) picks each request’s locale. Without it, every request renders in the source locale.',
				{
					links: [
						{
							href: '/documentation/i18n',
							label: 'Internationalization',
							text: 'how locales are chosen'
						}
					]
				}
			],
			id: 'setup',
			title: 'Setup'
		},
		{
			blocks: [
				{
					columns: ['Option', 'Default', 'What it does'],
					rows: [
						[
							{ code: 'translations' },
							'Required',
							'A file per locale: XLIFF 1.2 or 2.0, XMB/XTB, JSON or ARB. Keys are the locale codes the i18n plugin gives requests.'
						],
						[
							{ code: 'sourceLocale' },
							"`i18n.defaultLocale`, else `'en-US'`",
							'The locale the templates are written in'
						],
						[
							{ code: 'missingTranslation' },
							"`'warning'`",
							"`'warning'` logs a count per locale and renders the source text, `'error'` fails the build, `'ignore'` says nothing"
						]
					]
				},
				'A request uses its exact locale, then its language alone, so `fr-CA` finds `fr`, then the source locale.'
			],
			id: 'options',
			title: 'Options'
		},
		{
			blocks: [
				{ code: extract, language: 'bash' },
				'Writes every message in your Angular pages to a translation file with the ids Angular’s compiler gives them, then lists what each locale does not translate yet. It exits 0: the list is a to-do list, not a gate.',
				{
					columns: ['Flag', 'Default', 'What it does'],
					rows: [
						[
							{ code: '--format' },
							'`xlf`',
							'`xlf` (XLIFF 1.2), `xlf2`, `xmb`, `json` or `arb`'
						],
						[
							{ code: '--out' },
							'`messages.<ext>` beside the first translation file',
							'Where to write the file'
						],
						[{ code: '--json' }, 'Off', 'Print the report as JSON'],
						[
							{ code: '--config' },
							'`absolute.config.ts`',
							'The config to read'
						]
					]
				},
				'It runs a production build into `.absolutejs/i18n-extract` to get the compiler’s ids, as `ng extract-i18n` does, and removes it afterwards.'
			],
			id: 'extract',
			title: 'Extracting Messages'
		},
		{
			blocks: [
				'Angular translates each component’s text once per process, so the server never translates at request time:',
				{
					terms: [
						{
							description:
								'The build writes one copy of each Angular page’s server module per locale, translated by Angular’s own post-bundle translator.',
							term: 'Build'
						},
						{
							description:
								'Each request renders from its locale’s copy, so requests in different locales at once each get their own text.',
							term: 'Request'
						},
						{
							description:
								'Every locale loads the same bundle. The page carries the translations of the messages it uses, loaded before any component renders.',
							term: 'Browser'
						},
						{
							description:
								'`withI18nSupport()` is included, so `i18n` blocks hydrate instead of rendering again.',
							term: 'Hydration'
						}
					]
				},
				'In dev, a locale’s copy is written the first time a request asks for it, and again after the page or its translation file changes.',
				{
					note: 'Switching locale reloads the page, because Angular keeps each component’s text for the life of the document. Angular islands inside pages of other frameworks are not translated yet.',
					title: 'Limits',
					variant: 'warning'
				}
			],
			id: 'how-it-works',
			title: 'How It Works'
		}
	],
	title: 'Angular $localize'
};
