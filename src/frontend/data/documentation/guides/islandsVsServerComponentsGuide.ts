import type { Guide } from '../../../components/documentation/GuideView';

const postPage = `// src/frontend/react/routes/posts/[id].tsx
import { Island } from '@absolutejs/absolute/react';

type PostPageProps = {
  comments: { id: string; text: string }[];
  post: { body: string; id: string; title: string };
};

const PostPage = ({ comments, post }: PostPageProps) => (
  <html lang="en">
    <head>
      <title>{post.title}</title>
    </head>
    <body>
      <h1>{post.title}</h1>
      <Island
        component="Tabs"
        framework="svelte"
        props={{ labels: ['Article', 'Comments'] }}
        slots={{
          first: <article>{post.body}</article>,
          second: (
            <ul>
              {comments.map((comment) => (
                <li key={comment.id}>{comment.text}</li>
              ))}
            </ul>
          )
        }}
      />
      <form action="/actions/comment" data-absolute-action method="post">
        <input name="postId" type="hidden" value={post.id} />
        <textarea name="text" />
        <button>Post comment</button>
      </form>
    </body>
  </html>
);

export default PostPage;`;

const postServer = `// src/frontend/react/routes/posts/[id].server.ts
import type { FileRouteContext } from '@absolutejs/absolute';
import { listComments, readPost } from '../../../../db/posts';

// Rendered on the server. No page JavaScript is sent.
export const client = 'none';

export const load = async ({ params }: FileRouteContext<'/posts/:id'>) => ({
  comments: await listComments(params.id),
  post: await readPost(params.id)
});`;

const postAction = `// src/backend/server.ts
.post(
  '/actions/comment',
  { form: t.Object({ postId: t.String(), text: t.String({ minLength: 1 }) }) },
  async ({ body }) => {
    await addComment(body.postId, body.text);

    return { saved: true };
  }
)`;

export const islandsVsServerComponentsGuide: Guide = {
	id: 'islands-vs-server-components',
	intro: 'AbsoluteJS has no React Server Components. Islands, pages without JavaScript, form actions and live refresh give you the same results in React, Svelte, Vue, Angular, HTML and HTMX, with one boundary you can see in the markup.',
	sections: [
		{
			blocks: [
				'Server Components solve real problems. Each one has a direct answer here, and each answer works in every framework.',
				{
					columns: [
						'What you want',
						'Server Components',
						'AbsoluteJS'
					],
					rows: [
						[
							'Content that ships no JavaScript',
							'A server component',
							{
								code: "client: 'none'",
								href: '/documentation/server-only-content',
								suffix: ' on the page'
							}
						],
						[
							'A server-only part of an interactive page',
							'A server component inside a client one',
							{
								code: '<Hydrate never>',
								href: '/documentation/server-only-content'
							}
						],
						[
							'An interactive piece around server content',
							'A client component with server children',
							{
								code: 'slots',
								href: '/documentation/island-slots',
								suffix: ' on an island'
							}
						],
						[
							'Changing data',
							'A server action',
							{
								code: 'form',
								href: '/documentation/form-actions',
								suffix: ' on an Elysia route'
							}
						],
						[
							'Fresh content after a change',
							'The tree renders again on the server',
							{
								code: 'invalidate()',
								href: '/documentation/live-pages',
								suffix: ' refreshes in place'
							}
						],
						[
							'A change showing up for everyone else',
							'Not included',
							{
								code: 'live: true',
								href: '/documentation/live-pages'
							}
						],
						[
							'Slow data that streams in',
							'An async component in Suspense',
							{
								code: 'SuspenseSlot',
								href: '/documentation/out-of-order-streaming'
							}
						],
						[
							'A cached page with per-visitor parts',
							'Partial Prerendering',
							{
								code: 'dynamic',
								href: '/documentation/partial-prerendering',
								suffix: ' slots'
							}
						],
						[
							'One slow or personal component',
							'An async component in Suspense',
							{
								code: '<Island defer>',
								href: '/documentation/deferred-islands'
							}
						]
					]
				}
			],
			id: 'the-map',
			title: 'What Replaces What'
		},
		{
			blocks: [
				'This page is read from the database, shows tabs, and takes comments. Only the tabs are sent to the browser.',
				{ code: postPage, language: 'tsx' },
				"Data comes from the route, next to the page. `client = 'none'` keeps the page itself on the server.",
				{ code: postServer, language: 'typescript' },
				'The form posts to an ordinary Elysia route, so validation, guards and types apply as they do everywhere else.',
				{ code: postAction, language: 'typescript' },
				'After a comment is posted, the page refreshes in place. The new comment appears inside the tabs and the visitor stays on the tab they chose. Without JavaScript, the same form posts and the page comes back updated.'
			],
			id: 'one-page',
			title: 'One Page, Start to Finish'
		},
		{
			blocks: [
				{
					terms: [
						{
							description:
								'A component is a component. There are no `use client` or `use server` files and no second module graph to keep track of.',
							term: 'One kind of component'
						},
						{
							description:
								'Crossing into the browser happens at an `<Island>` tag. Its props must serialize, and nothing else changes sides by being imported.',
							term: 'A boundary you can see'
						},
						{
							description:
								'A form action is a route in your app, with its schema, its guards and its Eden types. Nothing creates a public endpoint you did not write.',
							term: 'Actions are routes'
						},
						{
							description:
								'A React page can hold a Svelte island, and everything on this page works the same from Vue or Angular.',
							term: 'Every framework'
						}
					]
				}
			],
			id: 'why',
			title: 'Why This Model'
		},
		{
			blocks: [
				'We converted the 193 example apps that ship with Next.js 16.5.2 and measured both versions. These are medians over the 96 examples that both sides could serve.',
				{
					columns: ['', 'AbsoluteJS', 'Next.js'],
					rows: [
						['JavaScript per page, gzipped', '81.4 KB', '134.8 KB'],
						['Production build', '0.5 s', '3.4 s'],
						['Dev start to first page', '1.0 s', '2.1 s'],
						['Time to first byte', '1 ms', '2 ms']
					]
				},
				'94 of the 96 pages sent less JavaScript than the original, and 89 showed the same text. The scripts that produce the numbers are in the framework repository under `scripts/next-corpus`.'
			],
			id: 'measured',
			title: 'Measured Against Next.js'
		},
		{
			blocks: [
				'`absolute migrate` does this mapping for you, including async server components and server actions.',
				{
					links: [
						{
							href: '/documentation/nextjs-migration',
							label: 'Migrate from Next.js',
							text: 'what is converted, and what is left for you'
						},
						{
							href: '/documentation/islands',
							label: 'Islands',
							text: 'the registry, hydration modes and shared state'
						}
					]
				}
			],
			id: 'next',
			title: 'Coming From Next.js'
		}
	],
	title: 'Islands Instead of Server Components'
};
