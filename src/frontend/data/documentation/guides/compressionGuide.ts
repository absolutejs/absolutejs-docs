import type { Guide } from '../../../components/documentation/GuideView';

const pagesOff = `// absolute.config.ts
export default defineConfig({
  compression: { pages: false }
});`;

const streaming = `// absolute.config.ts
export default defineConfig({
  compression: { streaming: true }
});`;

const brokenRoute = `const response = await handleReactPageRequest({ … });

// With streaming compression on, text() is compressed bytes.
return new Response(await response.text(), { headers: response.headers });`;

const uncompressed = `import { uncompressedPage } from '@absolutejs/absolute';

const page = uncompressedPage(await handleReactPageRequest({ … }));`;

const routes = `import { compressResponses } from '@absolutejs/absolute';

export const server = new Elysia()
  .use(absolutejs)
  .use(myResponseHook) // your own response hooks first
  .use(compressResponses()) // then this
  .get('/api/items', () => items); // and the routes it covers after`;

const group = `app.group('/api', (api) =>
  api.use(compressResponses()).get('/items', () => items)
);`;

export const compressionGuide: Guide = {
	id: 'compression',
	intro: 'What the production server compresses for you, what you opt in to, and why streamed pages and your own routes are opt-in.',
	sections: [
		{
			blocks: [
				{
					columns: ['What', 'Compressed'],
					rows: [
						[
							'Static files',
							'At build time: a `.br` and `.gz` beside every compressible file'
						],
						[
							'HTML, HTMX and Angular pages',
							'As they are served, by default'
						],
						[
							'Prerendered pages',
							'On first request, then kept in memory'
						],
						['Markdown pages and `llms-full.txt`', 'By default'],
						[
							'React, Svelte and Vue pages',
							'Opt in with `compression.streaming`'
						],
						['Your own routes', 'Opt in with `compressResponses()`']
					]
				},
				'Pages use brotli, or gzip for a client without brotli, and send `vary: accept-encoding`. A compressed page has its own ETag, so a repeat visit still gets a 304.'
			],
			id: 'overview',
			title: 'What Is Compressed'
		},
		{
			blocks: [
				'Turn page compression off when something in front of the server compresses for it. This also turns off prerendered pages, Markdown pages and `llms-full.txt`.',
				{ code: pagesOff, language: 'typescript' },
				'A prerendered page is compressed the first time each encoding is asked for, and that copy is kept for everyone until the page is rendered again. Kept copies use at most 64 MB per process. Pages under 1 KB, `HEAD` requests, pages served with `static.cache` and pages rewritten for a CSP nonce are sent as they are.'
			],
			id: 'pages',
			title: 'Pages and Prerendered Pages'
		},
		{
			blocks: [
				{ code: streaming, language: 'typescript' },
				'A streamed page is then compressed as it streams and flushed after every chunk, so the shell still arrives as soon as it renders. Brotli runs at quality 4 here instead of 9, because the visitor waits on each piece.',
				'It is off by default because it changes what a page handler returns: the response body becomes compressed bytes. A route that reads the body breaks.',
				{ code: brokenRoute, language: 'typescript' },
				'Turn it on when no route reads a page handler’s response, or have that route take the page back first. The compressed body is only made when something reads it.',
				{ code: uncompressed, language: 'typescript' },
				'`withStreamingSlots` and `wrapPageHandlerWithStreamingSlots` already do this.'
			],
			id: 'streaming',
			title: 'Streamed Pages'
		},
		{
			blocks: [
				'Compress JSON, text and XML from your own routes by mounting `compressResponses()`.',
				{ code: routes, language: 'typescript' },
				'It only covers routes, plugins and groups registered after it, and your own response hooks belong before it. In dev it lists any of your routes it was mounted after. To cover one group:',
				{ code: group, language: 'typescript' },
				'The response keeps its status, headers and cookies. A returned `Response` is compressed as it streams, so a large one is not read into memory.',
				{
					columns: ['Never compressed'],
					rows: [
						[
							'Event streams and generator routes, because replacing the response would end the stream'
						],
						['Pages (`text/html`), which follow the page settings'],
						[
							'Bodies already encoded, or marked `cache-control: no-transform`'
						],
						['`HEAD` requests, range requests and `206` responses'],
						[
							'Bodies under 1 KB, and bodies that would not shrink by a tenth'
						],
						['Files and binary data']
					]
				}
			],
			id: 'routes',
			title: 'Your Own Routes'
		}
	],
	title: 'Compression'
};
