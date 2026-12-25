import type { Guide } from '../../../components/documentation/GuideView';

const loaders = `// loaders.ts
import { cookies, defineLoader } from '@absolutejs/absolute';

export const currentUser = defineLoader(async () =>
  getUser(cookies().get('session'))
);
export const stats = defineLoader(async () => getStats());
export const post = defineLoader(async (slug: string) => getPost(slug));`;

const fileRoute = `// routes/dashboard/[slug].server.ts
import { loadAll } from '@absolutejs/absolute';
import { currentUser, post, stats } from '../../loaders';

export const load = async ({ params }) =>
  loadAll({
    post: post(params.slug),
    stats: stats(),
    user: currentUser()
  });`;

const serverRoute = `app.get('/dashboard', async ({ request }) =>
  handleReactPageRequest({
    index: asset(manifest, 'DashboardIndex'),
    Page: Dashboard,
    props: await loadAll({ stats: stats(), user: currentUser() }),
    request
  })
);`;

const shared = `// routes/admin/layout.server.ts
export const beforeHandle = async ({ redirect }) =>
  (await currentUser())?.role === 'admin' ? undefined : redirect('/login');

// routes/admin/users.server.ts
export const load = async () =>
  loadAll({ user: currentUser(), users: listUsers() });`;

const waterfall = `const user = await currentUser(); // waits
const all = await loadAll({ stats: stats() }); // then starts`;

const partial = `import { LoaderError, loadAll } from '@absolutejs/absolute';

export const load = async () => {
  const data = await loadAll(
    { stats: stats(), user: currentUser() },
    { partial: true }
  );

  return {
    stats: data.stats instanceof LoaderError ? null : data.stats,
    user: data.user instanceof LoaderError ? null : data.user
  };
};`;

const requestHelpers = `import { cookies, headers } from '@absolutejs/absolute';

export const preferences = () => ({
  language: headers().get('accept-language'),
  theme: cookies().get('theme') ?? 'light'
});

export const rememberTheme = (theme: string) => {
  cookies().set('theme', theme, { maxAge: 60 * 60 * 24 * 365 });
};`;

const invalidate = `import { invalidate } from '@absolutejs/absolute/client';

await fetch('/api/todos', { body, method: 'POST' });
await invalidate();`;

const formInvalidate = `// Refresh even if the page has to be mounted again or reloaded.
const add = actions.useFormAction('/actions/add-todo', { invalidate: true });

// Never refresh: the action changes nothing this page shows.
const ping = actions.useFormAction('/actions/ping', { invalidate: false });`;

const angularSignal = `import { usePageData } from '@absolutejs/absolute/angular';

export class TodosPage {
  private data = usePageData<{ todos: Todo[] }>();
  todos = computed(() => this.data().todos);
  open = signal(false); // survives a refresh
}`;

const inPlace = `// absolute.config.ts
export default defineConfig({ navigation: { inPlace: 'always' } });`;

const keyed = `// Reset the draft when the post changes.
<CommentBox key={post.id} />`;

export const loadingDataGuide: Guide = {
	id: 'loading-data',
	intro: 'Fetch a page’s data once per request from wherever it is needed, wait for all of it together, and refresh it after it changes without losing what the visitor was doing.',
	sections: [
		{
			blocks: [
				'Wrap each data source in `defineLoader`, then wait for the ones a page needs with `loadAll`.',
				{ code: loaders, language: 'typescript' },
				{ code: fileRoute, language: 'typescript' },
				'The page receives `{ post, stats, user }`, each typed from its loader. The three run at the same time, so the page waits for the slowest one, not all three in turn. The same calls work in a route in `server.ts`:',
				{ code: serverRoute, language: 'typescript' }
			],
			id: 'loaders',
			title: 'Loaders'
		},
		{
			blocks: [
				'A loader runs once per request however many places call it. Later calls in the same request get the first call’s promise, so a guard, a layout and a page can each ask for the user and the database is queried once.',
				{ code: shared, language: 'typescript' },
				{
					terms: [
						{
							description:
								"`post('intro')` twice is one run; `post('intro')` and `post('other')` are two. Strings, numbers, dates and plain objects and arrays of those compare by content. Anything else, such as a class instance or a `Map`, runs every time, so pass an id instead of the object.",
							term: 'Arguments'
						},
						{
							description:
								'Two requests each run the loader and get their own value, so a loader is safe for per-user data. Cache inside the loader for values shared across requests.',
							term: 'Nothing is shared between requests'
						},
						{
							description:
								'If the first call rejects, later calls in that request get the same rejection.',
							term: 'Failures are kept too'
						},
						{
							description:
								'A later call returns what was read before a write in the same request. Read directly after writing.',
							term: 'Values are kept for the whole request'
						},
						{
							description:
								'At build time, in scripts and in tests every call runs.',
							term: 'Outside a request nothing is kept'
						}
					]
				}
			],
			id: 'once-per-request',
			title: 'Once per Request'
		},
		{
			blocks: [
				'`loadAll` takes an object of promises or values and resolves to an object with the same keys: `Promise.all` that keeps the names. Loaders start when you call them, so awaiting one first is still a waterfall:',
				{ code: waterfall, language: 'typescript' },
				'By default `loadAll` rejects with the failed entry’s own error, so a `NotFound` thrown in a loader still renders the not-found page. To render without a source that failed, ask for partial results:',
				{ code: partial, language: 'typescript' },
				'Each failed entry becomes a `LoaderError` with its `key` and the original error as `cause`. A `NotFound` or a thrown redirect is still thrown, because it answers the request.'
			],
			id: 'load-all',
			title: 'Waiting Together'
		},
		{
			blocks: [
				'Loaders take no request. Read it with `headers()` and `cookies()`, which work in handlers, guards, loaders, helpers and server-rendered components.',
				{ code: requestHelpers, language: 'typescript' },
				{
					columns: ['Cookie option', 'Default'],
					rows: [
						[{ code: 'path' }, '`/`'],
						[{ code: 'httpOnly' }, '`true`'],
						[{ code: 'sameSite' }, "`'lax'`"],
						[
							{ code: 'secure' },
							'Whether the request arrived over HTTPS, including behind a proxy'
						],
						[
							{ code: 'maxAge' },
							'None, so the cookie lasts the browser session. In seconds, and wins over `expires`.'
						]
					]
				},
				"A read later in the request sees an earlier write. Set cookies before the response starts: handlers, guards and `load` always can, and a component can while the first part of the page renders. Setting one too late, or calling either function outside a request, throws with a message saying so. Invalid names and `sameSite: 'none'` without `secure` throw too.",
				{
					note: 'There is no `session()`. Sessions belong to `@absolutejs/auth`, which keeps them on the server, including guest sessions for a cart before sign-up.',
					variant: 'note'
				}
			],
			id: 'request-helpers',
			title: 'Headers and Cookies'
		},
		{
			blocks: [
				'`invalidate()` asks the server for the page’s data again and shows it. The address, history entry, scroll position and focus stay as they were.',
				{ code: invalidate, language: 'typescript' },
				{
					columns: ['Page', 'What happens'],
					rows: [
						[
							'React, Svelte and Vue',
							'New props; nothing is unmounted, so component state survives'
						],
						[
							'Angular reading `usePageData()`',
							'The signal is set; page state survives'
						],
						[
							'HTML and HTMX',
							'The document is morphed node by node, keeping typed text, open details and attached listeners'
						],
						[
							'Angular reading `usePageContext()`',
							'Fetched whole and mounted again'
						]
					]
				},
				"It resolves to `'updated'`, `'swapped'`, `'reloaded'`, `'superseded'` or `'cancelled'`. In HTML pages, elements are matched by `id`, then `data-key`, then position; mark an element a script writes with `data-absolute-preserve` so the morph leaves it alone.",
				'A form action that succeeds without redirecting refreshes the page for you, and only when the page can keep its state. Change that per form:',
				{ code: formInvalidate, language: 'tsx' },
				'In HTML, use `data-action-invalidate` or `data-action-invalidate="false"` on the form.'
			],
			id: 'invalidate',
			title: 'Refreshing After a Change'
		},
		{
			blocks: [
				'Read Angular page data as a signal and a refresh keeps the page’s own state. It works with `OnPush` and zoneless change detection.',
				{ code: angularSignal, language: 'typescript' },
				'A page that calls `usePageContext()` or injects `REQUEST_CONTEXT` usually copies values into plain fields, which nothing can update, so such a page is refreshed whole.'
			],
			id: 'angular',
			title: 'Angular Page Data'
		},
		{
			blocks: [
				'With navigation on, moving to the same path with a different query, such as `?page=2` or a new filter, hands the mounted page the new data. Nothing is torn down, so an open filter panel stays open. Back, Forward, scroll restoration and announcements work as for any navigation. Set `navigation: { inPlace: false }` to replace the page every time.',
				'To keep the page mounted when the path changes too, for example from `/blog/a` to `/blog/b`:',
				{ code: inPlace, language: 'typescript' },
				'A component then outlives the post it was first shown for, so state it keeps must follow its props or be keyed by them:',
				{ code: keyed, language: 'tsx' },
				{
					note: 'A component that copies a query-derived prop into its own state keeps the old value. Read it from props instead.',
					variant: 'warning'
				}
			],
			id: 'in-place-navigation',
			title: 'Same Page, New Data'
		}
	],
	title: 'Loading Page Data'
};
