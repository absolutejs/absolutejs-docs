import type { Guide } from '../../../components/documentation/GuideView';

const config = `// absolute.config.ts
import { defineConfig } from '@absolutejs/absolute';

export default defineConfig({
  live: true,
  reactDirectory: 'src/frontend/react'
});`;

const server = `import { cacheTag, revalidateTag } from '@absolutejs/absolute';

const readTodos = () => {
  cacheTag('todos');

  return db.todos.all();
};

app.post('/api/todos', async ({ body }) => {
  await db.todos.insert(body);
  await revalidateTag('todos'); // every open page that read todos refreshes
});`;

const publish = `import { publishLivePath, publishLiveTags } from '@absolutejs/absolute';

publishLiveTags('todos');
publishLivePath('/todos');`;

export const livePagesGuide: Guide = {
	id: 'live-pages',
	intro: 'Change data on the server and every open page that shows it updates, in every browser. You write no client code.',
	sections: [
		{
			blocks: [
				'Turn it on in the config.',
				{ code: config, language: 'typescript' },
				'Pages listen for the tags they read and for their own path. The `revalidateTag()` and `revalidatePath()` calls you already have do the rest.',
				{ code: server, language: 'typescript' },
				{
					links: [
						{
							href: '/documentation/caching',
							label: 'Caching and Revalidation',
							text: 'how tags work'
						}
					]
				}
			],
			id: 'enable',
			title: 'Turn It On'
		},
		{
			blocks: [
				'The page refreshes in place. What the visitor typed and what they opened stays.',
				{
					columns: ['Part of the page', 'What it gets'],
					rows: [
						['React, Svelte and Vue pages', 'New props'],
						[
							'Angular pages',
							{
								code: 'usePageData()',
								suffix: ' returns the new data'
							}
						],
						['Islands', 'New props, keeping their state'],
						['Server-only parts and slots', 'New markup'],
						[
							'HTML, HTMX and pages without JavaScript',
							'The new HTML, merged in'
						]
					]
				},
				'Changes close together become one refresh. A hidden tab refreshes when it is shown again, and a page that lost its connection catches up when it reconnects. A page that cannot be refreshed in place is left alone and never reloaded under the visitor.'
			],
			id: 'refresh',
			title: 'What Refreshes'
		},
		{
			blocks: [
				"An event carries only the name of what changed. The page then makes an ordinary request with the visitor's own cookies, so it shows only what that visitor may load.",
				'Set `ABSOLUTE_SECRET` in production. Pages then sign what they listen for, so a browser cannot subscribe to `user:42` unless it was shown a page that read it.'
			],
			id: 'privacy',
			title: 'Who Sees What'
		},
		{
			blocks: [
				'A browser holds one connection however many tabs are open.',
				'Workers of a clustered server share events with no setup. For several machines, call `connectInstanceBus()` once, as shown in the caching guide.'
			],
			id: 'scale',
			title: 'Connections and Machines'
		},
		{
			blocks: [
				'Publish an event yourself when data changes outside a page render, for example in a job.',
				{ code: publish, language: 'typescript' },
				'To refresh only the page that made a change, call `invalidate()` in the browser. Live pages are not needed for that.'
			],
			id: 'publish',
			title: 'Publishing Directly'
		}
	],
	title: 'Live Pages'
};
