import type { Guide } from '../../../components/documentation/GuideView';

const reactIsland = `// src/frontend/react/components/Tabs.tsx
import { useState } from 'react';
import { IslandSlot } from '@absolutejs/absolute/react';

export const Tabs = ({ labels }: { labels: string[] }) => {
  const [active, setActive] = useState(0);

  return (
    <div>
      {labels.map((label, index) => (
        <button key={label} onClick={() => setActive(index)}>
          {label}
        </button>
      ))}
      <IslandSlot hidden={active !== 0} name="first" />
      {active === 1 && <IslandSlot name="second" />}
    </div>
  );
};`;

const svelteIsland = `<!-- src/frontend/svelte/components/Tabs.svelte -->
<script lang="ts">
  import IslandSlot from '@absolutejs/absolute/svelte/IslandSlot.svelte';

  let { labels }: { labels: string[] } = $props();
  let active = $state(0);
</script>

{#each labels as label, index}
  <button onclick={() => (active = index)}>{label}</button>
{/each}
<IslandSlot hidden={active !== 0} name="first" />
{#if active === 1}<IslandSlot name="second" />{/if}`;

const vueIsland = `<!-- src/frontend/vue/components/Tabs.vue -->
<script setup lang="ts">
import { ref } from 'vue';
import { IslandSlot } from '@absolutejs/absolute/vue';

defineProps<{ labels: string[] }>();
const active = ref(0);
</script>

<template>
  <button v-for="(label, index) in labels" :key="label" @click="active = index">
    {{ label }}
  </button>
  <IslandSlot :hidden="active !== 0" name="first" />
  <IslandSlot v-if="active === 1" name="second" />
</template>`;

const angularIsland = `// src/frontend/angular/components/tabs.component.ts
import { Component, input, signal } from '@angular/core';
import { IslandSlotComponent } from '@absolutejs/absolute/angular/components';

@Component({
  imports: [IslandSlotComponent],
  selector: 'app-tabs',
  template: \`
    @for (label of labels(); track label) {
      <button (click)="active.set($index)">{{ label }}</button>
    }
    <absolute-slot name="first" [hidden]="active() !== 0"></absolute-slot>
    @if (active() === 1) {
      <absolute-slot name="second"></absolute-slot>
    }
  \`
})
export class Tabs {
  readonly labels = input<string[]>([]);
  readonly active = signal(0);
}`;

const reactPage = `<Island
  component="Tabs"
  framework="svelte"
  props={{ labels: ['Article', 'Table'] }}
  slots={{ first: <Article />, second: <BigTable /> }}
/>`;

const sveltePage = `<Island framework="react" component="Tabs" props={{ labels: ['Article', 'Table'] }}>
  {#snippet first()}<Article />{/snippet}
  {#snippet second()}<BigTable />{/snippet}
</Island>`;

const vuePage = `<Island framework="react" component="Tabs" :props="{ labels: ['Article', 'Table'] }">
  <template #first><Article /></template>
  <template #second><BigTable /></template>
</Island>`;

const elementPage = `<absolute-island framework="react" component="Tabs" props='{"labels":["Article","Table"]}'>
  <absolute-slot name="first"><article>…</article></absolute-slot>
  <absolute-slot name="second"><table>…</table></absolute-slot>
</absolute-island>`;

export const islandSlotsGuide: Guide = {
	id: 'island-slots',
	intro: 'An island can wrap content the server rendered. The island ships its own code, such as the tabs, and the content inside it ships none.',
	sections: [
		{
			blocks: [
				'Tabs, accordions and "show more" panels need JavaScript. The long article inside them does not. With slots, the page renders the content on the server in its own framework, and the island decides where it goes.',
				'The content is never passed as a prop, so it is not sent twice and does not need to serialize.'
			],
			id: 'overview',
			title: 'Overview'
		},
		{
			blocks: [
				'Place an `IslandSlot` for each piece of content the island takes. `name` is the key the page gives it under. Use `hidden` to keep a slot in the page without showing it, or render it only when needed.',
				{ code: reactIsland, language: 'tsx' },
				{ code: svelteIsland, language: 'svelte' },
				{ code: vueIsland, language: 'vue' },
				{ code: angularIsland, language: 'typescript' }
			],
			id: 'in-the-island',
			title: 'In the Island'
		},
		{
			blocks: [
				'Any page can fill the slots of any island. React passes `slots`.',
				{ code: reactPage, language: 'tsx' },
				'Svelte uses snippets. Content outside a snippet goes to the slot named `default`.',
				{ code: sveltePage, language: 'svelte' },
				'Vue uses named slots.',
				{ code: vuePage, language: 'vue' },
				'HTML, HTMX and Angular pages write `<absolute-slot>` elements inside the island.',
				{ code: elementPage, language: 'html' },
				'In React, Svelte and Vue, slot content is rendered as part of the page, so context, `provide` and `setContext` from above the island reach it.'
			],
			id: 'in-the-page',
			title: 'In the Page'
		},
		{
			blocks: [
				{
					terms: [
						{
							description:
								'Switching tabs moves the same elements. Whatever is in them keeps its state.',
							term: 'Content is moved, not rebuilt'
						},
						{
							description:
								'An island inside slot content hydrates on its own, even in a tab that has not been opened yet.',
							term: 'Islands nest'
						},
						{
							description:
								'When the page gets new data, slot content is updated in place, including in a hidden tab. The island keeps its state.',
							term: 'Refresh reaches inside'
						}
					]
				}
			],
			id: 'behaviour',
			title: 'How It Behaves'
		},
		{
			blocks: [
				'Without JavaScript, content from a React, Svelte or Vue page appears after the island, in slot order. Add `noscriptSlots` (`noscript-slots` in a Vue template) to put it exactly in place. The content is then sent twice, which is why it is off by default.',
				'On HTML, HTMX and Angular pages the server already writes the content in place.'
			],
			id: 'without-javascript',
			title: 'Without JavaScript'
		},
		{
			blocks: [
				'Slot content does not hydrate. Put an island inside it for anything interactive.',
				"On a page that hydrates, the slot content's code is still part of the page. To save that JavaScript too, render the page with `client: 'none'`.",
				{
					links: [
						{
							href: '/documentation/server-only-content',
							label: 'Pages Without JavaScript',
							text: "`client: 'none'` and `<Hydrate never>`"
						}
					]
				}
			],
			id: 'limits',
			title: 'Good to Know'
		}
	],
	title: 'Island Slots'
};
