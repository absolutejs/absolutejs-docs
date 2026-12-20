import type { Guide } from '../../../components/documentation/GuideView';

const react = `<Island
  component="Cart"
  defer
  fallback={<p>Loading your cart…</p>}
  framework="react"
  props={{ currency: 'EUR' }}
/>`;

const svelte = `<Island framework="react" component="Cart" props={{ currency: 'EUR' }} defer>
  {#snippet fallback()}<p>Loading your cart…</p>{/snippet}
</Island>`;

const vue = `<Island framework="react" component="Cart" :props="{ currency: 'EUR' }" defer>
  <template #fallback><p>Loading your cart…</p></template>
</Island>`;

const angular = `<absolute-island defer framework="react" component="Cart" [props]="{ currency: 'EUR' }">
  <p>Loading your cart…</p>
</absolute-island>`;

const html = `<absolute-island defer framework="react" component="Cart" props='{"currency":"EUR"}'>
  <p>Loading your cart…</p>
</absolute-island>`;

export const deferredIslandsGuide: Guide = {
	id: 'deferred-islands',
	intro: 'Add `defer` to leave one island out of the first response. The page is sent with a fallback in its place, and the island arrives after, rendered on the server for that visitor.',
	sections: [
		{
			blocks: [
				'Defer an island when it is slow to render, or when it differs per visitor on a page that is otherwise the same for everyone: a cart, an account menu, a recommendation.',
				'The rest of the page can then be pre-rendered or cached, and the slow part never holds up the first byte.'
			],
			id: 'when',
			title: 'When to Use It'
		},
		{
			blocks: [
				'The fallback is shown until the island arrives, and stays if the island fails.',
				{ code: react, language: 'tsx' },
				{ code: svelte, language: 'svelte' },
				{ code: vue, language: 'vue' },
				'On Angular and HTML pages, the content of the element is the fallback.',
				{ code: angular, language: 'html' },
				{ code: html, language: 'html' },
				"The island renders inside the visitor's request, so `cookies()` and `headers()` read theirs."
			],
			id: 'usage',
			title: 'Usage'
		},
		{
			blocks: [
				{
					columns: ['Page', 'How the island arrives'],
					rows: [
						[
							'React, rendered per request',
							'Streamed in the same response. No second request.'
						],
						[
							'Pre-rendered pages and HTML pages',
							'Fetched while the page is still loading.'
						],
						[
							'Svelte, Vue and Angular',
							'Fetched while the page is still loading.'
						]
					]
				},
				'Several deferred islands on one page share a request, and each is placed as soon as it is ready. It then hydrates like any other island, following its `hydrate` mode.',
				'With `navigation: true`, the same happens when a visitor arrives through a link without a full page load.'
			],
			id: 'arrival',
			title: 'How It Arrives'
		},
		{
			blocks: [
				'The browser asks for an island with a signed token that names the component and its props. The server renders nothing else.',
				'A build without `ABSOLUTE_SECRET` creates its own signing key, so one build deployed anywhere needs no setup. Set `ABSOLUTE_SECRET` at build time when you build separately for several servers, so they share a key.',
				{
					note: 'Props can be read in the page source, as with any island. Do not put secrets in them.',
					title: 'Props are signed, not hidden',
					variant: 'warning'
				},
				'Requests from other sites are refused. The endpoint allows 120 requests a minute per client by default, and your own rate limit rule for `/__absolute/islands` replaces that.'
			],
			id: 'security',
			title: 'Security'
		},
		{
			blocks: [
				{
					columns: ['', 'Deferred island', 'Dynamic slot'],
					rows: [
						[
							'What it holds',
							'One interactive component',
							'Any part of the page'
						],
						[
							'Where it works',
							'Every page, pre-rendered or not',
							'Pre-rendered routes'
						],
						[
							'Extra request',
							'Usually one',
							'None. It streams into the cached page.'
						],
						['Hydrates', 'Yes', 'Only islands inside it']
					]
				},
				'On HTML and HTMX pages an island can be `defer` or `dynamic`, not both. A `dynamic` island gets its props from the server for each request.',
				{
					links: [
						{
							href: '/documentation/partial-prerendering',
							label: 'Partial Prerendering',
							text: 'dynamic slots and dynamic islands'
						}
					]
				}
			],
			id: 'or-dynamic',
			title: 'Deferred or Dynamic'
		},
		{
			blocks: [
				'A deferred island cannot have `slots` yet.',
				'A site exported with `absolute export` has no server to ask, so its fallbacks stay.'
			],
			id: 'limits',
			title: 'Limits'
		}
	],
	title: 'Deferred Islands'
};
