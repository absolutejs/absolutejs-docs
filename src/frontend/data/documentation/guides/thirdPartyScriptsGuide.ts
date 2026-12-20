import type { Guide } from '../../../components/documentation/GuideView';

const react = `import { Script } from '@absolutejs/absolute/react/components';

<Script data={{ domain: 'example.com' }} src="https://plausible.io/js/script.js" />`;

const svelte = `<script lang="ts">
  import Script from '@absolutejs/absolute/svelte/components/Script.svelte';
</script>

<Script
  src="https://widget.example/chat.js"
  strategy="lazyOnload"
  onReady={() => chat.open()}
/>`;

const vue = `<script setup lang="ts">
import { Script } from '@absolutejs/absolute/vue/components';
</script>

<template>
  <Script src="https://widget.example/chat.js" strategy="lazyOnload" @ready="openChat" />
</template>`;

const angular = `<absolute-script src="https://widget.example/chat.js" strategy="lazyOnload" (ready)="openChat()" />`;

const head = `import { generateHeadElement } from '@absolutejs/absolute';

generateHeadElement({
  scripts: [{ src: 'https://plausible.io/js/script.js' }],
  title: 'Home'
});`;

export const thirdPartyScriptsGuide: Guide = {
	id: 'third-party-scripts',
	intro: 'Add analytics, chat widgets and consent tools with control over when they load. Each runs once, even as visitors move between pages without a reload.',
	sections: [
		{
			blocks: [
				{ code: react, language: 'tsx' },
				{ code: svelte, language: 'svelte' },
				{ code: vue, language: 'vue' },
				'Angular imports `ScriptComponent` from `@absolutejs/absolute/angular/components`.',
				{ code: angular, language: 'html' },
				'In any page head, including HTML and HTMX pages, list scripts instead.',
				{ code: head, language: 'typescript' }
			],
			id: 'usage',
			title: 'Adding a Script'
		},
		{
			blocks: [
				{
					columns: ['strategy', 'When it loads', 'Use it for'],
					rows: [
						[
							{ code: 'beforeInteractive' },
							'With the document, not deferred',
							'Consent and fraud checks'
						],
						[
							{ code: 'afterInteractive', suffix: ' (default)' },
							'Deferred',
							'Analytics and tag managers'
						],
						[
							{ code: 'lazyOnload' },
							'After the page has loaded, when idle',
							'Chat widgets and embeds'
						]
					]
				}
			],
			id: 'strategies',
			title: 'When It Loads'
		},
		{
			blocks: [
				{
					columns: ['', 'Loaded', 'Ready', 'Failed'],
					rows: [
						[
							'React, Svelte',
							{ code: 'onLoad' },
							{ code: 'onReady' },
							{ code: 'onError' }
						],
						[
							'Vue',
							{ code: '@load' },
							{ code: '@ready' },
							{ code: '@error' }
						],
						[
							'Angular',
							{ code: '(loaded)' },
							{ code: '(ready)' },
							{ code: '(failed)' }
						]
					]
				},
				'Loaded fires once. Ready also fires each time a visitor comes back to the page, so set up a widget there.'
			],
			id: 'callbacks',
			title: 'Callbacks'
		},
		{
			blocks: [
				'A script is recognised by its `id`, or by its `src` without one. A second page with the same script does not run it again. An inline script with no `id` runs on every page.',
				'Under `secureHeaders()`, scripts get the nonce of the request.'
			],
			id: 'once',
			title: 'Runs Once'
		}
	],
	title: 'Third-Party Scripts'
};
