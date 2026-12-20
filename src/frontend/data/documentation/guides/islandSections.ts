import type { GuideSection } from '../../../components/documentation/GuideView';

const registration = `// src/frontend/islands/registry.ts
import { defineIslandRegistry } from '@absolutejs/absolute/islands';
import { AngularCounter } from '../angular/components/AngularCounter';
import { ReactCounter } from '../react/components/ReactCounter';
import SvelteCounter from '../svelte/components/SvelteCounter.svelte';
import { VueCounter } from '../vue/components/VueCounter';

export const islandRegistry = defineIslandRegistry({
  angular: { AngularCounter },
  react: { ReactCounter },
  svelte: { SvelteCounter },
  vue: { VueCounter }
});

declare module '@absolutejs/absolute/islands' {
  interface IslandRegistration {
    registry: typeof islandRegistry;
  }
}`;

const config = `// absolute.config.ts
import { defineConfig } from '@absolutejs/absolute';

export default defineConfig({
  islands: { registry: 'src/frontend/islands/registry.ts' },
  reactDirectory: 'src/frontend/react',
  svelteDirectory: 'src/frontend/svelte'
});`;

const checked = `import { Island } from '@absolutejs/absolute/react';

<Island
  component="VueCounter"
  framework="vue"
  props={{ initialCount: 0, label: 'Vue island' }}
/>

// Type errors, in the editor and in absolute typecheck:
// - a component that is not registered for that framework
// - a missing prop, an extra prop, or a prop of the wrong type`;

const modes = `<Island component="Hero" framework="react" hydrate="load" props={{}} />
<Island component="Analytics" framework="vue" hydrate="idle" props={{}} />
<Island component="Pricing" framework="svelte" hydrate="visible" props={{}} />
<Island component="DatePicker" framework="react" hydrate="interaction" props={{}} />
<Island
  component="SideMenu"
  framework="react"
  hydrate={{ media: '(min-width: 48rem)' }}
  props={{}}
/>
<Island component="Badge" framework="react" hydrate="never" props={{}} />`;

const persist = `<absolute-island
  framework="react"
  component="Cart"
  persist="cart"
  props='{"count":2}'
></absolute-island>`;

export const islandHydrationSections: GuideSection[] = [
	{
		blocks: [
			"Each island decides when its code loads. An island's code is not downloaded before then.",
			{ code: modes, language: 'tsx' },
			{
				columns: ['hydrate', 'When it loads'],
				rows: [
					[{ code: 'load', suffix: ' (default)' }, 'Right away'],
					[{ code: 'idle' }, 'When the browser is idle'],
					[{ code: 'visible' }, 'When it scrolls into view'],
					[
						{ code: 'interaction' },
						'On the first pointer, touch, focus or key press on it'
					],
					[
						{ code: "{ media: '…' }" },
						'While the media query matches, now or later'
					],
					[
						{ code: 'never' },
						'Never. The server HTML stays and its code is not sent'
					]
				]
			}
		],
		id: 'hydration',
		title: 'Hydration Modes'
	},
	{
		blocks: [
			'When the page gets new data, an island gets its new props and keeps its state. This works in every framework and on every kind of page.',
			'Give an island a `persist` key to keep the same one across pages, so a player keeps playing and a menu stays open. The next page needs an island with the same key. The key also keeps an island through an HTMX swap.',
			{ code: persist, language: 'html' },
			'Islands in a file route layout persist across the pages under it without a key. Set `persist={false}` to opt one out.'
		],
		id: 'state',
		title: 'Keeping State'
	}
];
export const islandMoreSections: GuideSection[] = [
	{
		blocks: [
			{
				links: [
					{
						href: '/documentation/island-slots',
						label: 'Island Slots',
						text: 'wrap server-rendered content in an island'
					},
					{
						href: '/documentation/deferred-islands',
						label: 'Deferred Islands',
						text: 'send the page first and one slow island after'
					},
					{
						href: '/documentation/server-only-content',
						label: 'Pages Without JavaScript',
						text: 'ship only the islands'
					},
					{
						href: '/documentation/islands-vs-server-components',
						label: 'Islands Instead of Server Components',
						text: 'how the pieces fit together'
					}
				]
			}
		],
		id: 'more',
		title: 'More About Islands'
	}
];
export const islandRegistrySections: GuideSection[] = [
	{
		blocks: [
			'List your island components once, and name the file in the config.',
			{ code: registration, language: 'typescript' },
			{ code: config, language: 'typescript' },
			'The build uses the registry to render islands on the server and to load each one on its own in the browser.'
		],
		id: 'registry',
		title: 'Registry'
	},
	{
		blocks: [
			'The `declare module` block above types every `<Island>` in React, Svelte, Vue and Angular from your registry. There is no wrapper to create.',
			{ code: checked, language: 'tsx' },
			'The types come from your source, so they are current as soon as you save. Without the block, `<Island>` accepts any component and props.'
		],
		id: 'typed-islands',
		title: 'Typed Islands'
	}
];
