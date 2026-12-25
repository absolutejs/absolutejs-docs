import type { Guide } from '../../../components/documentation/GuideView';

const routes = `import { UniversalRouter } from '@absolutejs/absolute/react/router';
import { redirect, type RouteObject, useLoaderData } from 'react-router';

const Post = () => {
  const post = useLoaderData<{ title: string }>();

  return <h1>{post.title}</h1>;
};

// Outside the component, so every render hands the router the same array.
const routes: RouteObject[] = [
  {
    element: <Layout />,
    path: '/blog',
    children: [
      { element: <PostList />, index: true, loader: listPosts },
      {
        element: <Post />,
        errorElement: <PostError />,
        path: ':id',
        loader: ({ params }) => fetchPost(params.id)
      },
      { path: 'drafts', loader: () => redirect('/login') }
    ]
  }
];

export const Blog = ({ url }: { url?: string }) => (
  <html lang="en">
    <body>
      <UniversalRouter routes={routes} url={url} />
    </body>
  </html>
);`;

const serve = `const blog = ({ request }: { request: Request }) =>
  handleReactPageRequest({
    index: asset(manifest, 'BlogIndex'),
    Page: Blog,
    props: { url: request.url },
    request
  });

app.get('/blog', blog).get('/blog/*', blog);`;

export const reactDataRouterGuide: Guide = {
	id: 'react-data-router',
	intro: 'Give `UniversalRouter` a routes array and use react-router’s data mode: loaders run on the server before the page is sent, and the browser hydrates without running them again.',
	sections: [
		{
			blocks: [
				'`UniversalRouter` takes `<Routes>` children for declarative mode, or a `routes` array for data mode. In data mode each route can have a `loader`, an `action` and an `errorElement`, and its component reads the loader’s data with `useLoaderData()`.',
				{ code: routes, language: 'tsx' },
				'Serve the page for every address under the router, as with any single-page app:',
				{ code: serve, language: 'typescript' }
			],
			id: 'routes',
			title: 'A Routes Array'
		},
		{
			blocks: [
				'The matched routes’ loaders run before the page is sent, so the HTML arrives with their data. A loader gets a `Request` for the address being rendered, with the visitor’s headers and cookies and the request’s abort signal.',
				{
					columns: ['The loader', 'The response'],
					rows: [
						['Returns data', '200, the page with the data'],
						[
							"Returns or throws `redirect('/x')`",
							'That redirect, 302 by default'
						],
						[
							'Throws `data(…, { status: 404 })`',
							'404, with the route’s `errorElement`'
						],
						[
							'Throws an error',
							'500, with the route’s `errorElement`'
						],
						['No route matches', 'The app’s 404 page']
					]
				},
				'An error with no `errorElement` on its route or above it shows react-router’s default error screen.'
			],
			id: 'server',
			title: 'On the Server'
		},
		{
			blocks: [
				'Later navigations run loaders in the browser, as react-router’s data mode does. A loader runs on both sides, so fetch from an API, for example with the typed client from `@absolutejs/absolute/client`, instead of reading a database directly. Actions run in the browser when a react-router `<Form>` submits.',
				'`<Link>` from `@absolutejs/absolute/react/router` navigates inside the router for addresses it matches. react-router’s own `<Link>` and `useNavigate()` work too.',
				'Scroll restoration is on: Back and Forward return to the saved position, and a new navigation starts at the top. Pass `scrollRestoration={false}` to render your own `<ScrollRestoration>`.'
			],
			id: 'browser',
			title: 'In the Browser'
		},
		{
			blocks: [
				{
					terms: [
						{
							description:
								'The framework adds one parent route, so automatic ids start with `0-`. Give a route an explicit `id` to read it with `useRouteLoaderData(id)`.',
							term: 'Route ids'
						},
						{
							description:
								'The shell waits for the slowest loader. Streaming a loader’s promise with `<Await>` is not supported, because the hydration data is plain JSON.',
							term: 'No streamed loader data'
						},
						{
							description:
								'A POST to the page’s address is not routed to a route’s `action` on the server.',
							term: 'Actions run in the browser only'
						},
						{
							description: 'Use one data router per page.',
							term: 'One router'
						}
					]
				}
			],
			id: 'limits',
			title: 'Limits'
		}
	],
	title: 'React Data Router'
};
