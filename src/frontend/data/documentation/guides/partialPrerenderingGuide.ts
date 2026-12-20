import type { Guide } from '../../../components/documentation/GuideView';
import {
	pprConfig,
	pprPrerenderWarning,
	pprReactPage,
	pprReactStreamSlot,
	pprResponse,
	pprServer,
	pprStaticSlot,
	pprSveltePage
} from '../partialPrerenderingDocsCode';

const vue = `<script setup lang="ts">
import { StreamSlot } from '@absolutejs/absolute/vue/components';
import { getCart } from '../../../data/cart';

const props = defineProps<{ userId: string }>();
const renderCart = async () => {
  const cart = await getCart(props.userId);

  return \`<p>\${cart.items.length} items in your cart</p>\`;
};
</script>

<template>
  <StreamSlot
    id="cart"
    dynamic
    fallback-html="<p>Loading your cart...</p>"
    :resolve="renderCart"
  />
</template>`;

const angular = `<!-- absolute:stream dynamic -->
@defer (on timer(0ms)) {
  <p>{{ cart.items.length }} items in your cart</p>
} @placeholder {
  <p>Loading your cart...</p>
}`;

const html = `<absolute-island dynamic id="cart" framework="react" component="Cart" props='{"items":0}'>
  <p>Loading your cart...</p>
</absolute-island>`;

const htmx = `<div hx-get="/fragments/cart" hx-swap="outerHTML" hx-trigger="load">
  <p>Loading your cart...</p>
</div>`;

const holes = `import { defineHoles, holeComponent } from '@absolutejs/absolute';

defineHoles('/dashboard', {
  cart: async ({ request }) =>
    holeComponent.react(CartSummary, { cart: await loadCart(request) })
});`;

const islandHole = `defineHoles('/shop', {
  cart: async ({ request }) => ({ items: await cartCount(request) })
});`;

const fileHoles = `// src/frontend/react/routes/blog/[slug].server.ts
export const holes = {
  views: async ({ params }) => \`<p>\${await viewsOf(params.slug)} views</p>\`
};`;

const guard = `import { isPrerendering } from '@absolutejs/absolute';

app.get(
  '/account',
  {
    beforeHandle: ({ cookie, redirect }) =>
      isPrerendering() || cookie.session.value ? undefined : redirect('/login')
  },
  () => accountPage()
);`;

const edge = `static: {
  partial: { edge: true }, // or { edge: { maxAge: 300 } }
  routes: ['/dashboard']
}`;

export const partialPrerenderingGuide: Guide = {
	id: 'partial-prerendering',
	intro: 'Serve a pre-rendered page as a cached shell, and stream the parts that change per visitor into it. Mark those parts `dynamic`. It works in every framework.',
	sections: [
		{
			blocks: [
				'A pre-rendered page is the same for every visitor. A page rendered per request waits for all of its data. Partial prerendering splits the page: the static parts are rendered once, and only the dynamic ones are rendered for each request.',
				{
					terms: [
						{
							description:
								'At build time, each route in `static.routes` is rendered and stored. Dynamic slots keep their fallback.',
							term: '1. Capture'
						},
						{
							description:
								'A request gets the cached shell at once, before the route handler runs.',
							term: '2. Serve the shell'
						},
						{
							description:
								"The dynamic slots render with the visitor's cookies and headers, and stream into the page already sent.",
							term: '3. Stream the rest'
						}
					]
				}
			],
			id: 'how-it-works',
			title: 'How It Works'
		},
		{
			blocks: [
				'List the routes to pre-render in `static.routes`. There is no separate flag. A route with a dynamic slot becomes a partial shell, and one without is pre-rendered in full.',
				{ code: pprConfig, language: 'typescript' },
				'A route that cannot be pre-rendered is named in the build output and rendered on each request.',
				{ code: pprPrerenderWarning, language: 'text' }
			],
			id: 'static-routes',
			title: 'Static Routes'
		},
		{
			blocks: [
				{
					columns: ['Page', 'Mark it with'],
					rows: [
						[
							'React',
							{
								code: '<SuspenseSlot dynamic>, <StreamSlot dynamic>'
							}
						],
						[
							'Svelte',
							{
								code: '<StreamSlot dynamic>, <AwaitSlot dynamic>'
							}
						],
						[
							'Vue',
							{
								code: '<StreamSlot dynamic>, <SuspenseSlot dynamic>'
							}
						],
						[
							'Angular',
							{
								code: '<abs-stream-slot dynamic>, <abs-defer-slot dynamic>'
							}
						],
						[
							'Svelte {#await}, Angular @defer',
							{
								code: '<!-- absolute:stream dynamic -->',
								suffix: ' on the line before'
							}
						],
						['HTML, HTMX', { code: '<absolute-island dynamic>' }]
					]
				},
				"Mark anything that reads the visitor or must be fresh. A slot without `dynamic` is resolved once, when the shell is captured. So are the page's props, so per-visitor data belongs in a dynamic slot.",
				{ code: pprStaticSlot, language: 'tsx' }
			],
			id: 'dynamic-slots',
			title: 'Dynamic Slots'
		},
		{
			blocks: [
				'Here the plans are part of the shell, and the cart is rendered for each visitor.',
				{ code: pprReactPage, language: 'tsx' },
				'`StreamSlot` takes the same flag and resolves to an HTML string.',
				{ code: pprReactStreamSlot, language: 'tsx' },
				{ code: pprServer, language: 'typescript' }
			],
			id: 'react',
			title: 'React'
		},
		{
			blocks: [
				{ code: pprSveltePage, language: 'svelte' },
				'Svelte routes opt in to streaming slots with `collectStreamingSlots: true`, as the `/account` route above does.',
				'The branches of a streamed `{#await}` can hold elements, expressions and `{@html}`. Use `StreamSlot` when a slot needs components or other blocks.'
			],
			id: 'svelte',
			title: 'Svelte'
		},
		{
			blocks: [
				{ code: vue, language: 'vue' },
				'In Angular, put the comment before a native `@defer` block. A `@defer (hydrate …)` block cannot be dynamic, because Angular renders that one itself.',
				{ code: angular, language: 'html' },
				'Pass `collectStreamingSlots: true` to the page handler in both.'
			],
			id: 'vue-angular',
			title: 'Vue and Angular'
		},
		{
			blocks: [
				'Mark an island `dynamic` and give it an `id`. Its content is the fallback. Each request renders the island on the server, and it hydrates when it arrives.',
				{ code: html, language: 'html' },
				'Its props can come from the server for each visitor.',
				{ code: islandHole, language: 'typescript' },
				'An HTMX page can also fetch a fragment after it loads.',
				{ code: htmx, language: 'html' }
			],
			id: 'html-htmx',
			title: 'HTML and HTMX'
		},
		{
			blocks: [
				"Filling a slot normally runs the route's handler and renders the page again, after the shell is sent. Declare what fills it beside the route to skip that work.",
				{ code: holes, language: 'typescript' },
				'In a file route, export `holes` from the server module.',
				{ code: fileHoles, language: 'typescript' },
				'Give the slot the same `id` and leave out its `resolve`. Declare every dynamic slot on the page: if one is missing, the page is rendered as before.',
				{
					note: "A resolver gets the request and the route's params, not values your plugins derive. Check the visitor's session yourself if it shows something private.",
					variant: 'warning'
				}
			],
			id: 'holes',
			title: 'Skipping the Page Render'
		},
		{
			blocks: [
				'A guard can protect a pre-rendered page. Let the capture through with `isPrerendering()`, and the guard then runs for every visitor before the page is sent.',
				{ code: guard, language: 'typescript' },
				'File route guards do this on their own.'
			],
			id: 'guards',
			title: 'Pages Behind a Login'
		},
		{
			blocks: [
				{ code: pprResponse, language: 'html' },
				{
					terms: [
						{
							description:
								'The response is `private, no-cache`, because the streamed parts differ per visitor.',
							term: 'Caching'
						},
						{
							description:
								'Under `secureHeaders()`, the shell and everything streamed into it carry the nonce of the request.',
							term: 'CSP nonce'
						},
						{
							description:
								'A slot that fails or times out keeps its fallback.',
							term: 'Failures'
						}
					]
				}
			],
			id: 'per-request',
			title: 'The Response'
		},
		{
			blocks: [
				'Turn on edge mode to let a CDN keep the shell. The browser then fetches the dynamic parts from the same address.',
				{ code: edge, language: 'typescript' },
				'This costs one more round trip, so use it when a CDN serves the shell from close to the visitor. It does not apply under `secureHeaders()`, which needs a new nonce for every request.',
				'For pages with no dynamic parts, `static.cache: true` adds an `ETag` and lets a CDN keep the whole page.'
			],
			id: 'edge',
			title: 'Behind a CDN'
		},
		{
			blocks: [
				'Set `static.revalidate` to refresh the shell in the background, or call `revalidateTag()` when its data changes. Dynamic slots are never cached.',
				'With `static.locales`, each language gets its own shell.',
				'`absolute dev` does not pre-render. Pages render in full on every request.',
				{
					links: [
						{
							href: '/documentation/caching',
							label: 'Caching and Revalidation',
							text: 'tags, paths and webhooks'
						},
						{
							href: '/documentation/deferred-islands',
							label: 'Deferred Islands',
							text: 'one late component on any page'
						}
					]
				}
			],
			id: 'revalidation',
			title: 'Revalidation'
		}
	],
	title: 'Partial Prerendering'
};
