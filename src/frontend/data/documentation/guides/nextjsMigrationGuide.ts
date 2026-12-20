import type { Guide } from '../../../components/documentation/GuideView';

const commands = `# Shows what would change. Writes nothing.
absolute migrate --target next

# Makes the changes
absolute migrate --target next --apply`;

const env = `# .env
ABSOLUTE_SECRET="$(openssl rand -hex 32)"`;

export const nextjsMigrationGuide: Guide = {
	id: 'nextjs-migration',
	intro: 'One command turns a Next.js app into an AbsoluteJS app. It converts the Pages Router and the App Router, keeps your own code as it is wherever it can, and lists whatever is left for you.',
	sections: [
		{
			blocks: [
				'Run it in the app, on a clean branch.',
				{ code: commands, language: 'bash' },
				'Files it cannot fully convert are left as they were and listed with the reason.'
			],
			id: 'run',
			title: 'Run It'
		},
		{
			blocks: [
				{
					columns: ['Next.js', 'AbsoluteJS'],
					rows: [
						[
							{ code: 'pages/', suffix: ' and app/ pages' },
							{
								code: 'routes/',
								href: '/documentation/file-routes'
							}
						],
						[
							{ code: 'getServerSideProps' },
							{ code: 'load', suffix: ' in the server module' }
						],
						[{ code: 'getStaticPaths' }, { code: 'entries' }],
						['Awaits in an async page', { code: 'load' }],
						[
							{ code: 'pages/api', suffix: ' and route.ts' },
							'Elysia routes'
						],
						[
							{
								code: 'metadata',
								suffix: ' and generateMetadata'
							},
							"The route's metadata"
						],
						[
							{ code: 'next/link, next/image, next/script' },
							'The AbsoluteJS components'
						],
						[
							{ code: 'next/router, next/navigation' },
							{ code: '@absolutejs/absolute/next' }
						],
						[
							{ code: 'next/cache' },
							{
								code: 'cached()',
								href: '/documentation/caching',
								suffix: ' and tags'
							}
						],
						[
							'MDX pages and SVG components',
							{
								code: 'MDX',
								href: '/documentation/mdx',
								suffix: ' routes and ?component imports'
							}
						]
					]
				}
			],
			id: 'mapping',
			title: 'What Becomes What'
		},
		{
			blocks: [
				'Most App Router pages become ordinary pages: the page’s awaits move into `load`, and its components render as plain ones.',
				"When components deeper in the page are async, the route renders on the server only. Its server components stay as they were, its `'use client'` components become islands, and server content passed to them goes into slots.",
				{
					links: [
						{
							href: '/documentation/islands-vs-server-components',
							label: 'Islands Instead of Server Components',
							text: 'the model these pages convert to'
						}
					]
				}
			],
			id: 'server-components',
			title: 'Server Components'
		},
		{
			blocks: [
				'Server actions become form actions, including inline ones and default exports. Forms keep working without JavaScript, and `useActionState`, `useFormStatus`, `bind` and `cookies()` behave as they did.',
				'Values an inline action captured are encrypted before they reach the browser. This needs a secret in production.',
				{ code: env, language: 'bash' },
				'An action that returns JSX is not supported.'
			],
			id: 'server-actions',
			title: 'Server Actions'
		},
		{
			blocks: [
				{
					terms: [
						{
							description:
								'Reported with its matcher and the Elysia hook to write.',
							term: 'middleware.ts'
						},
						{
							description:
								'`@slot` folders, intercepting routes, `template.tsx` and `global-error` are reported.',
							term: 'Parallel and intercepting routes'
						},
						{
							description:
								'A custom `webpack` function in `next.config` is reported.',
							term: 'webpack config'
						},
						{
							description:
								'A context provider that becomes an island does not reach the islands inside it. Share state with an island store.',
							term: 'Context across islands'
						}
					]
				}
			],
			id: 'by-hand',
			title: 'What Is Left for You'
		},
		{
			blocks: [
				'We run the converter on all 193 example apps that ship with Next.js 16.5.2. 67% convert with nothing left to do, and 88% build. Many of the rest need a CMS, database or key that the example does not include.',
				'Where both versions could be served, 93% matched the text of the original.'
			],
			id: 'results',
			title: 'How Well It Works'
		}
	],
	title: 'Migrate from Next.js'
};
