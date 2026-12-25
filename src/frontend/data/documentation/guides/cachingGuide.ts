import type { Guide } from '../../../components/documentation/GuideView';

const tags = `import { cacheTag, revalidateTag } from '@absolutejs/absolute';

// Where the data is read
const readPost = (slug: string) => {
  cacheTag('posts', \`post:\${slug}\`);

  return db.posts.find(slug);
};

// Where it is changed
app.post('/admin/posts/:slug', async ({ body, params }) => {
  await db.posts.update(params.slug, body);
  await revalidateTag('posts', \`post:\${params.slug}\`);
});`;

const cachedData = `import { cached, cacheTag } from '@absolutejs/absolute';

const getPosts = cached(
  async (author: string) => {
    cacheTag('posts', \`author:\${author}\`);

    return db.posts.by(author);
  },
  { revalidate: 3600 }
);

const posts = await getPosts('ada');`;

const path = `import { revalidatePath } from '@absolutejs/absolute';

await revalidatePath(\`/blog/\${slug}\`);`;

const config = `// absolute.config.ts
import { defineConfig } from '@absolutejs/absolute';

export default defineConfig({
  static: {
    // Also re-render a page in the background once it is an hour old
    revalidate: 3600,
    // A page, every post the route's entries() returns, and a whole folder
    routes: ['/', '/blog/:slug', '/docs/*']
  }
});`;

const entries = `// src/frontend/react/routes/blog/[slug].server.ts
export const entries = async () =>
  (await db.posts.all()).map((post) => ({ slug: post.slug }));`;

const bus = `import postgres from 'postgres';
import { connectInstanceBus } from '@absolutejs/absolute';
import { createPostgresChannelBus } from '@absolutejs/sync-bus-pg';

const sql = postgres(process.env.DATABASE_URL);
connectInstanceBus(createPostgresChannelBus({ channel: 'absolutejs', sql }));`;

const store = `import { registerDataCacheStore } from '@absolutejs/absolute';
import { s3BlobStore } from '@absolutejs/blob/s3';

registerDataCacheStore(s3BlobStore({ bucket: 'my-app-cache' }));`;

const pageStore = `static: {
  routes: ['/', '/blog/*'],
  store: { type: 's3', bucket: 'my-pages' } // or { type: 'redis' }
}`;

const webhook = `curl -X POST https://example.com/__absolute/revalidate \\
  -H "Authorization: Bearer $ABSOLUTE_REVALIDATE_TOKEN" \\
  -H "Content-Type: application/json" \\
  -d '{ "tags": ["posts"], "paths": ["/blog/hello"] }'`;

export const cachingGuide: Guide = {
	id: 'caching',
	intro: 'Tag what you read, and revalidate the tag when it changes. That one call clears cached data, re-renders pre-rendered pages and refreshes open ones.',
	sections: [
		{
			blocks: [
				'Nothing is cached until you ask for it. Code that reads data names it with `cacheTag()`, and code that changes it calls `revalidateTag()` with the same name. Neither side needs to know which pages show the data.',
				{ code: tags, language: 'typescript' },
				'One call reaches three places:',
				{
					columns: ['Place', 'What happens'],
					rows: [
						[
							{ code: 'cached()', suffix: ' values' },
							'Dropped, and computed again when next read'
						],
						['Pre-rendered pages', 'Rendered again and replaced'],
						[
							'Open pages',
							{
								code: 'live: true',
								href: '/documentation/live-pages',
								suffix: ' refreshes them in place'
							}
						]
					]
				},
				{
					note: 'A page is tagged with what it read when it was rendered. Give a list its own tag, such as `posts`, and revalidate that too when you add or remove an item.',
					title: 'Tag the list as well as the item'
				}
			],
			id: 'tags',
			title: 'Tags'
		},
		{
			blocks: [
				'`cached()` keeps the result of a function across requests, separately for each set of arguments.',
				{ code: cachedData, language: 'typescript' },
				{
					terms: [
						{
							description:
								'Until one of its tags is revalidated, or after `revalidate` seconds. Call `cacheLife()` inside the function to choose a time there.',
							term: 'How long it is kept'
						},
						{
							description:
								'Calls with the same arguments share one computation, and a function that throws is not cached.',
							term: 'Under load'
						},
						{
							description:
								'A page that reads a cached value carries its tags too, so revalidating them also updates the page.',
							term: 'On pages'
						}
					]
				},
				'Arguments must be plain values. Values are held in memory, up to 5000 per process. If two cached functions share the same source, give each a `key`.'
			],
			id: 'cached-data',
			title: 'Cached Data'
		},
		{
			blocks: [
				'Routes in `static.routes` are rendered once and served from a file.',
				{ code: config, language: 'typescript' },
				'A path with a param uses the `entries()` export of its file route to know which pages to render.',
				{ code: entries, language: 'typescript' },
				'Update one page by its path when that is simpler than a tag. It also creates the page if it did not exist at build time, and removes it if the route no longer returns one.',
				{ code: path, language: 'typescript' },
				'`revalidateAll()` renders every pre-rendered page again and resolves to `{ revalidated, removed, failed }`, each a list of routes. A removed route had its file deleted; a failed one keeps its previous page.',
				"If a render fails, the previous page stays. Use a dynamic slot for anything that reads the visitor's cookies or headers: the build warns you when a pre-rendered page does."
			],
			id: 'pages',
			title: 'Pre-Rendered Pages'
		},
		{
			blocks: [
				'A CMS or another service can revalidate over HTTP. Set `ABSOLUTE_REVALIDATE_TOKEN` to a secret of at least 16 characters in the server environment. Without it, the endpoint does not exist.',
				{ code: webhook, language: 'bash' },
				'Add `"background": true` for a caller that cannot wait, such as a webhook.'
			],
			id: 'webhook',
			title: 'From a Webhook'
		},
		{
			blocks: [
				'The workers of one clustered server share revalidations with no setup. To reach other machines, connect them through a channel you already have, such as Postgres.',
				{ code: bus, language: 'typescript' },
				'That carries revalidations for cached data and live pages. Each machine still computes its own values. Add a blob store to share them and keep them across restarts.',
				{ code: store, language: 'typescript' },
				'Pre-rendered pages are files, so give machines a shared page store in the config. Credentials come from the server environment.',
				{ code: pageStore, language: 'typescript' }
			],
			id: 'several-machines',
			title: 'Several Machines'
		},
		{
			blocks: [
				'In `absolute dev`, the Cache tab of the dev toolbar shows the tags the page declared, which cached values it read and whether they were reused, and what it read from the request.'
			],
			id: 'inspect',
			title: 'Seeing the Cache'
		}
	],
	title: 'Caching and Revalidation'
};
