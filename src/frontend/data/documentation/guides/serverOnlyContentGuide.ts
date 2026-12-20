import type { Guide } from '../../../components/documentation/GuideView';

const handler = `.get('/terms', () =>
  handleReactPageRequest({
    client: 'none',
    Page: Terms,
    props: { updated: '2026-12-01' }
  })
)`;

const fileRoute = `// src/frontend/react/routes/terms.server.ts
export const client = 'none';

export const load = () => ({ updated: '2026-12-01' });`;

const react = `import { Hydrate } from '@absolutejs/absolute/react/components';

<Hydrate never>
  <SalesReport quarter={quarter} />
</Hydrate>`;

const vue = `<script setup lang="ts">
import { Hydrate } from '@absolutejs/absolute/vue/components';
import SalesReport from '../components/SalesReport.vue';

defineProps<{ quarter: string }>();
</script>

<template>
  <Hydrate never>
    <SalesReport :quarter="quarter" />
  </Hydrate>
</template>`;

const svelte = `<script lang="ts">
  import Hydrate from '@absolutejs/absolute/svelte/components/Hydrate.svelte';
  import SalesReport from '../components/SalesReport.svelte';

  let { quarter }: { quarter: string } = $props();
</script>

<Hydrate never>
  <SalesReport {quarter} />
</Hydrate>`;

const angular = `@defer (hydrate never) {
  <app-sales-report [quarter]="quarter()" />
}`;

export const serverOnlyContentGuide: Guide = {
	id: 'server-only-content',
	intro: 'Keep content on the server. A whole page can ship no JavaScript of its own, and an interactive page can have parts that never hydrate.',
	sections: [
		{
			blocks: [
				{
					columns: ['You want', 'Use'],
					rows: [
						[
							'A page that is content, with a few interactive pieces',
							{ code: "client: 'none'", suffix: ' and islands' }
						],
						[
							'An interactive page with a large static part',
							{ code: '<Hydrate never>' }
						],
						[
							'A page that can only run in the browser',
							{ code: 'ssr: false' }
						]
					]
				}
			],
			id: 'choose',
			title: 'Which One'
		},
		{
			blocks: [
				"Pass `client: 'none'` to the page handler. It works for React, Svelte, Vue and Angular, and no client entry is needed.",
				{ code: handler, language: 'typescript' },
				'For a file route, export it from the server module. It must be the literal value.',
				{ code: fileRoute, language: 'typescript' },
				'The build leaves the page out of the browser bundle, and its props are not sent. Islands on the page still hydrate, and its forms are still enhanced.'
			],
			id: 'client-none',
			title: 'A Page Without JavaScript'
		},
		{
			blocks: [
				'Wrap the part that is only shown. It is rendered on the server and left as it is. Its code is removed from the browser bundle, along with any import only it used.',
				{ code: react, language: 'tsx' },
				{ code: svelte, language: 'svelte' },
				{ code: vue, language: 'vue' },
				'Angular uses its own syntax.',
				{ code: angular, language: 'html' },
				'In React, the wrapped part can hold async components that read data directly. Islands inside it still hydrate.'
			],
			id: 'hydrate-never',
			title: 'A Part That Never Hydrates'
		},
		{
			blocks: [
				'Server-only content stays current. When the page gets new data, from a form action, `invalidate()` or a live update, the server renders that part again and puts it in place. The rest of the page keeps its state.'
			],
			id: 'refresh',
			title: 'Refreshing'
		},
		{
			blocks: [
				"`ssr: false` is the opposite of `client: 'none'`. The server sends an empty shell with the page's props, and the browser renders it. Use it for a page built on a library that needs `window`, such as a map or an editor.",
				'Crawlers and visitors without JavaScript see an empty page, and the first paint waits for the bundle. If only part of a page needs the browser, use an island.',
				'The two options cannot be combined.'
			],
			id: 'ssr-false',
			title: 'Browser-Only Pages'
		}
	],
	title: 'Pages Without JavaScript'
};
