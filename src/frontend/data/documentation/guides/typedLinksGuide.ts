import type { Guide } from '../../../components/documentation/GuideView';

const app = `// src/backend/server.ts
const app = new Elysia()
  .use(absolutejs)
  .get('/blog/:slug', () => blogPage())
  .get('/search', { query: t.Object({ q: t.String() }) }, () => searchPage())
  .listen(3000);

export type App = typeof app;`;

const error = `<Link href="/admin/user">Users</Link>
//    Type '"/admin/user"' is not assignable to type …
//    Did you mean '"/admin/users"'?`;

const routeCode = `import { route } from '@absolutejs/absolute';

route('/pricing');
route('/blog/:slug', { slug: post.slug });
route('/search', { query: { q: 'shoes' } }); // /search?q=shoes
route('/blog/:slug', { slug: post.slug }, { hash: 'comments' });`;

const angular = `<a [absLink]="postUrl">Read more</a>`;

export const typedLinksGuide: Guide = {
	id: 'typed-links',
	intro: 'A link to a page that does not exist, a missing param or a wrong search param is a type error, in every framework.',
	sections: [
		{
			blocks: [
				{ code: error, language: 'tsx' },
				'The routes come from your own Elysia app, with groups, prefixes and plugins applied, plus your file routes.'
			],
			id: 'overview',
			title: 'Overview'
		},
		{
			blocks: [
				'Export the app or its type from the server entry. There is nothing else to write.',
				{ code: app, language: 'typescript' },
				'`absolute dev`, `absolute build` and `absolute typecheck` read it and generate the types.',
				{
					note: 'An app annotated with a type, such as `const server: AnyElysia`, hides its routes. Links are then checked against file routes only, and `absolute typecheck` tells you.',
					title: 'Do not annotate the app',
					variant: 'warning'
				}
			],
			id: 'setup',
			title: 'Setup'
		},
		{
			blocks: [
				'Builds a URL and checks its path, params and search params.',
				{ code: routeCode, language: 'typescript' },
				"`query` is typed from the route's Elysia `query` schema. Options come after the params, or first for a path that has none."
			],
			id: 'route',
			title: 'route()'
		},
		{
			blocks: [
				{
					columns: ['Framework', 'Link', 'Import'],
					rows: [
						[
							'React',
							{ code: '<Link href>' },
							{ code: '@absolutejs/absolute/react/components' }
						],
						[
							'Svelte',
							{ code: '<Link to>' },
							{
								code: '@absolutejs/absolute/svelte/router/Link.svelte'
							}
						],
						[
							'Vue',
							{ code: '<Link href>' },
							{ code: '@absolutejs/absolute/vue' }
						],
						[
							'Angular',
							{ code: '<a [absLink]>' },
							{
								code: 'AbsoluteLinkDirective',
								suffix: ' from @absolutejs/absolute/angular/components'
							}
						]
					]
				},
				'Each accepts a path in your app, the result of `route()`, another site, a `#hash` or a `?query`. Only GET routes are link targets.',
				'Angular checks links in templates when `strictTemplates` is on.',
				{ code: angular, language: 'html' }
			],
			id: 'links',
			title: 'Links in Each Framework'
		},
		{
			blocks: [
				'A plain `<a href>` is not type-checked. Run `absolute links` to check those, including in HTML and HTMX pages. It exits with an error when a link is dead, so it works in CI.'
			],
			id: 'plain-links',
			title: 'Plain Links'
		}
	],
	title: 'Typed Links'
};
