import { ecosystemProjects } from './packages/ecosystem.generated';
import { flagshipGuidanceByPackage } from './packages/flagshipGuidance';
import {
	documentationViewByDirectory,
	packageProjectViewId,
	packageSubpackageViewId
} from './packages/packageRoutes';
import { outcomePlaybooks } from './outcomePlaybooks';

type DocumentationMetadata = {
	description: string;
	title: string;
};

const metadataByView = new Map<string, DocumentationMetadata>();
const maximumDescriptionLength = 158;

const conciseDescription = (value: string) => {
	if (value.length <= maximumDescriptionLength) return value;

	return `${value.slice(0, maximumDescriptionLength - 1).trimEnd()}…`;
};

for (const project of ecosystemProjects) {
	const packageLabel = project.packageName ?? project.name;
	const flagshipGuidance = project.packageName
		? flagshipGuidanceByPackage[project.packageName]
		: undefined;
	const guideMetadata: DocumentationMetadata = {
		description: conciseDescription(
			flagshipGuidance
				? `${project.description} ${flagshipGuidance.outcomes[0]?.description ?? ''}`
				: project.description
		),
		title: `${project.name} Guide | AbsoluteJS`
	};
	const referenceMetadata: DocumentationMetadata = {
		description: `Install ${packageLabel}, inspect its public exports, and use its API with source-backed AbsoluteJS examples.`,
		title: `${packageLabel} Installation, Exports and API | AbsoluteJS`
	};
	metadataByView.set(
		packageProjectViewId(project),
		flagshipGuidance ? guideMetadata : referenceMetadata
	);
	const guideView = documentationViewByDirectory[project.directory];
	if (guideView) metadataByView.set(guideView, guideMetadata);

	for (const subpackage of project.subpackages) {
		metadataByView.set(packageSubpackageViewId(project, subpackage), {
			description: `Install ${subpackage.name}, inspect its public exports, and use it within the ${project.name} workspace.`,
			title: `${subpackage.name} Installation and API | AbsoluteJS`
		});
	}
}

metadataByView.set('rag-research', {
	description:
		'Configure search, reading, extraction and field review, with six framework bindings, company discovery, durable batches and monitoring.',
	title: 'Web Research Workflows | AbsoluteJS'
});
metadataByView.set('rag-web-index', {
	description:
		'Crawl selected public sites, retain versioned evidence, search PostgreSQL and reuse the same research workflows across six frameworks.',
	title: 'Owned Web Indexes | AbsoluteJS'
});

metadataByView.set('components-overview', {
	description:
		'Finished interface parts for React, Vue, Svelte, Angular, HTML and HTMX. Install the package, or copy them into your project with the shadcn command.',
	title: 'Components | AbsoluteJS'
});
metadataByView.set('components-sign-in', {
	description:
		'Put sign-in, sign-up, password reset and a user menu inside your own pages. Try the real component, then add it in any of six frameworks.',
	title: 'Sign-in Components | AbsoluteJS'
});
metadataByView.set('components-styling', {
	description:
		'Restyle AbsoluteJS components with a few variables, Tailwind or your own classes on any part, your own words, or a completely custom interface.',
	title: 'Style the Components | AbsoluteJS'
});

metadataByView.set('native-apps', {
	description:
		'Turn any AbsoluteJS app into an iOS and Android app with one config: your pages, sign-in, offline data, device features, push and store releases.',
	title: 'Native iOS and Android Apps | AbsoluteJS'
});

metadataByView.set('native-quickstart', {
	description:
		'Run your AbsoluteJS app on iOS and Android: add the mobile config, create the native projects, and start bun dev on an emulator, simulator or phone.',
	title: 'Native App Quickstart: iOS and Android | AbsoluteJS'
});
metadataByView.set('native-how-it-works', {
	description:
		'How pages are packaged into the app, how each page gets its data from your server, what works offline, and how older installed apps keep working.',
	title: 'How AbsoluteJS Native Apps Work | AbsoluteJS'
});
metadataByView.set('native-devices', {
	description:
		'Camera, location, notifications, files, share and more through one import that uses native APIs in the app and browser APIs on the web.',
	title: 'Device APIs for iOS, Android and Web | AbsoluteJS'
});
metadataByView.set('native-auth-sync', {
	description:
		'Sign users in through the system browser, keep their data encrypted and synced offline, and call your API, with no changes to page code.',
	title: 'Native Sign-in, Offline Sync and HTTP | AbsoluteJS'
});
metadataByView.set('native-push', {
	description:
		'Enable push with one call, register devices as the signed-in user, and send through APNs, FCM and Web Push with Dispatch.',
	title: 'Push Notifications for iOS, Android and Web | AbsoluteJS'
});
metadataByView.set('native-navigation-ui', {
	description:
		'How links, Back, transitions and restoration work in AbsoluteJS apps, plus safe-area CSS variables, tab bars and sheets that work in every framework.',
	title: 'Native App Navigation, Safe Areas and UI Primitives | AbsoluteJS'
});
metadataByView.set('native-branding-links', {
	description:
		'Generate every iOS and Android icon and launch screen from one PNG, and open your app from universal links, app links and custom URL schemes.',
	title: 'App Icons, Splash Screens and Deep Links | AbsoluteJS'
});
metadataByView.set('native-development', {
	description:
		'Run your AbsoluteJS app on Android emulators, iOS simulators and phones with live reload, a browser preview, and iOS builds from Linux or Windows.',
	title: 'Native App Development: Emulators, Devices and Remote Mac | AbsoluteJS'
});
metadataByView.set('native-release', {
	description:
		'Build signed AAB and IPA releases, run the release doctor, certify the exact artifact, publish to Google Play and TestFlight, and generate GitHub Actions CI.',
	title: 'Release iOS and Android Apps to the Stores | AbsoluteJS'
});
metadataByView.set('native-updates', {
	description:
		'Ship signed fixes to installed iOS and Android apps without a store release, with staged rollout, fleet health checks and automatic rollback.',
	title: 'Over-the-Air Updates for Native Apps | AbsoluteJS'
});
metadataByView.set('native-expo', {
	description:
		'Use Expo when specific screens need React Native: long lists, gestures, native navigation. Every other page keeps working unchanged in the app.',
	title: 'Expo: React Native Screens in AbsoluteJS Apps | AbsoluteJS'
});
metadataByView.set('native-config', {
	description:
		'Every field of the mobile block in absolute.config.ts: app identity, platforms, deep links, branding, push, observability, updates and Expo routes.',
	title: 'Mobile Config Reference | AbsoluteJS'
});
metadataByView.set('native-cli', {
	description:
		'Every absolute mobile command and absolute dev mobile flag: init, sync, assets, doctor, build, publish, certify, CI, over-the-air updates and env vars.',
	title: 'Mobile CLI Reference: absolute mobile | AbsoluteJS'
});

metadataByView.set('native-testing', {
	description:
		'Install emulators in one command, test your app in its real WebView, and prove the exact signed release launches offline on Android, iOS and TestFlight.',
	title: 'Testing Native Apps on Emulators, Simulators and iPhones | AbsoluteJS'
});

const coreFeatureMetadata: [string, string, string][] = [
	[
		'angular-change-detection',
		'Angular pages render zoneless on Bun by default. Opt in to zone.js per project for libraries that need it, and stream @defer blocks from the server.',
		'Angular Change Detection: Zoneless and zone.js'
	],
	[
		'angular-localize',
		'Translate Angular i18n attributes and $localize per request from one build, with XLIFF, XMB, JSON or ARB files and an extract command.',
		'Angular $localize'
	],
	[
		'behind-a-proxy',
		'Run AbsoluteJS behind a load balancer, CDN or nginx: trust forwarded hosts with trustProxy and rate limit by the real client address.',
		'Behind a Proxy and Rate Limiting'
	],
	[
		'bench',
		'Measure build time, bundle size and render throughput with absolute bench, and fail CI when a change is worse than the committed baseline.',
		'absolute bench: Performance Baselines'
	],
	[
		'build-performance',
		'Set how many bundler passes, compressors and compiler workers a production build uses, and trace its phases, cache and memory to a local journal.',
		'Build Performance'
	],
	[
		'compression',
		'Brotli and gzip for static files, pages and prerendered pages by default, with opt-in compression for streamed pages and your own routes.',
		'Compression'
	],
	[
		'content-and-links',
		'Check what each page says to crawlers that run no JavaScript with absolute content, and find dead links in your source with absolute links.',
		'Content and Link Checks'
	],
	[
		'cross-framework-navigation',
		'Move between React, Svelte, Vue, Angular, HTML and HTMX pages without a full page load, keeping island stores and persistent islands.',
		'Cross-Framework Navigation'
	],
	[
		'file-routes',
		'Opt in to file routes in any framework, with nested layouts, guards and a typed load function beside each route.',
		'File Routes with Typed Load Functions'
	],
	[
		'fonts',
		'Self-host web fonts from absolute.config.ts: hashed font files, generated CSS, preload links and fallback metrics, with no third-party requests.',
		'Fonts: Self-Hosted Web Fonts'
	],
	[
		'form-actions',
		'Turn any Elysia POST route into a form action with a form schema, and use it from any framework, with typed errors and values kept with JavaScript on or off.',
		'Form Actions'
	],
	[
		'health-and-shutdown',
		'Liveness and readiness endpoints with your own checks, and graceful shutdown that finishes requests in flight before a deploy stops the server.',
		'Health Checks and Graceful Shutdown'
	],
	[
		'i18n-cli',
		'Check translation catalogs for missing keys and broken ICU messages, list unused keys, and add missing keys with absolute i18n check and extract.',
		'i18n Commands: check and extract'
	],
	[
		'html-includes',
		'Build HTML pages from layouts and partials with abs-include and abs-slot, resolved at build time, with dev updates to every open page.',
		'HTML Includes and Layouts'
	],
	[
		'i18n',
		'Add locales with defineI18n and i18nPlugin: locale-prefixed routes, typed messages, lang and dir attributes, hreflang links and per-locale sitemaps.',
		'Internationalization (i18n)'
	],
	[
		'partial-prerendering',
		'Serve a cached page instantly and stream only the parts that change per visitor, in React, Svelte, Vue, Angular, HTML and HTMX.',
		'Partial Prerendering'
	],
	[
		'asset-imports',
		'Import images, fonts and SVGs in React, Svelte, Vue and Angular: hashed URLs for files, and SVGs as real components with ?component.',
		'Images, Fonts and SVG Imports'
	],
	[
		'caching',
		'Cache data with cached(), tag what you read with cacheTag(), and update data, pre-rendered pages and open pages with one revalidateTag() call.',
		'Caching and Revalidation'
	],
	[
		'deferred-islands',
		'Send the page first and one slow or per-visitor island after it, with a fallback in its place, on React, Svelte, Vue, Angular and HTML pages.',
		'Deferred Islands'
	],
	[
		'island-slots',
		"Wrap server-rendered content in an interactive island, such as tabs around an article, without sending the content's code to the browser.",
		'Island Slots'
	],
	[
		'islands-vs-server-components',
		'How AbsoluteJS replaces React Server Components: islands, pages without JavaScript, form actions and live refresh, in every framework.',
		'Islands Instead of Server Components'
	],
	[
		'live-pages',
		'Refresh every open page that shows changed data, in place, with one config option and the cache tags you already have.',
		'Live Pages'
	],
	[
		'mdx',
		'Use .mdx files as pages and components in React, Svelte, Vue and Angular, with your own components for Markdown elements.',
		'MDX Pages and Components'
	],
	[
		'nextjs-migration',
		'Convert a Next.js app to AbsoluteJS with one command: Pages Router, App Router, server components and server actions.',
		'Migrate from Next.js'
	],
	[
		'page-budgets',
		'See the JavaScript each page sends, gzipped, and fail the build when a page goes over its budget.',
		'JavaScript Budgets per Page'
	],
	[
		'react-server-components',
		'How AbsoluteJS replaces React Server Components: islands, pages without JavaScript, form actions and live refresh, in every framework.',
		'Islands Instead of Server Components'
	],
	[
		'server-only-content',
		"Render a whole page with no JavaScript using client: 'none', or keep part of an interactive page on the server with Hydrate never.",
		'Pages Without JavaScript'
	],
	[
		'third-party-scripts',
		'Load analytics, chat widgets and consent tools with a strategy, callbacks and a guarantee that each runs once per visit.',
		'Third-Party Scripts'
	],
	[
		'typed-links',
		'Make a link to a missing page, a missing param or a wrong search param a type error in React, Svelte, Vue and Angular.',
		'Typed Links'
	],
	[
		'security-headers',
		'Add a strict nonce-based Content Security Policy and security headers with secureHeaders(), with the nonce on everything AbsoluteJS writes into a page.',
		'Security Headers and Content Security Policy'
	],
	[
		'loading-data',
		'Load page data once per request with defineLoader and loadAll, read headers and cookies anywhere, and refresh pages in place with invalidate().',
		'Loading Page Data'
	],
	[
		'react-data-router',
		'Use react-router data mode in AbsoluteJS: route loaders run on the server before the page is sent, with redirects, error elements and no refetch on hydration.',
		'React Data Router'
	],
	[
		'logs-and-tracing',
		'Log one line per request with a request id the client can quote, and trace page render times with any OpenTelemetry-compatible tracer.',
		'Request Logs and Tracing'
	],
	[
		'server-client-boundary',
		'Build errors that keep server-only modules, process.env reads and secret props out of browser bundles, and say which file to fix.',
		'Server and Client Boundary'
	],
	[
		'static-page-conventions',
		'Render error.html and not-found.html for HTML and HTMX pages, with a generic message in production and full details in dev and the server log.',
		'Error and Not-Found Pages'
	],
	[
		'svelte-await-streaming',
		'Use plain Svelte {#await} blocks that render on the server and hydrate, or opt in to streaming the resolved branch with one comment.',
		'Svelte Await and Streaming'
	],
	[
		'svelte-router',
		'Route Svelte apps on server and client with guards that send real redirects, lazy routes, beforeNavigate and scroll restoration.',
		'Svelte Router: Guards, Lazy Routes and Scroll'
	],
	[
		'vue-server-data',
		'Load Vue page data on the server with useServerData and reuse it on hydration with no second fetch, or ship pages with no script at all.',
		'Vue Server Data'
	],
	[
		'test-and-proof',
		'Run bun test with Svelte, Vue and stylesheet imports handled, and sign a passing run with absolute proof so CI can verify it without rerunning it.',
		'absolute test and absolute proof'
	],
	[
		'testing',
		'Start your AbsoluteJS app inside a test, wait for it, edit and restore files, and stop everything afterwards with @absolutejs/absolute/testing.',
		'Testing Your App'
	],
	[
		'typed-env',
		'Declare environment variables with a TypeBox schema, get a typed env object, fail at startup with a clear table, and check it in CI with absolute env.',
		'Typed Environment Variables'
	],
	[
		'upgrade',
		'Upgrade AbsoluteJS with absolute upgrade: apply the mechanical migrations between versions and list the changes that need a person.',
		'absolute upgrade: Upgrading AbsoluteJS'
	],
	[
		'vendor-prefixes',
		'Add vendor prefixes to every compiled stylesheet by installing autoprefixer, and choose target browsers with a browserslist query.',
		'Vendor Prefixes and Browser Targets'
	],
	[
		'vue-state-and-params',
		'Carry Pinia or any store state from the server render into the browser with transferState, and read Vue Router params safely during navigation.',
		'Vue State and Route Parameters'
	],
	[
		'web-vitals',
		'Collect Core Web Vitals from real visitors with the vitals config and handle each report on your own server with onVital.',
		'Web Vitals'
	]
];
for (const [view, description, title] of coreFeatureMetadata)
	metadataByView.set(view, { description, title: `${title} | AbsoluteJS` });

metadataByView.set('packages', {
	description:
		'Explore every AbsoluteJS package, adapter, module, extension, example, and development tool.',
	title: 'Packages | AbsoluteJS'
});
for (const playbook of outcomePlaybooks)
	metadataByView.set(playbook.id, {
		description: conciseDescription(playbook.description),
		title: `${playbook.title} Playbook | AbsoluteJS`
	});

const titleCase = (value: string) =>
	value
		.split('-')
		.filter(Boolean)
		.map((part) => part.charAt(0).toUpperCase() + part.slice(1))
		.join(' ');

export const documentationMetadataFor = (view: string) =>
	metadataByView.get(view) ?? {
		description: `AbsoluteJS documentation for ${titleCase(view)}.`,
		title: `${titleCase(view)} | AbsoluteJS`
	};

export const documentationStructuredDataFor = (view: string) => {
	const metadata = documentationMetadataFor(view);
	const path = view === 'overview' ? '' : `/${view}`;
	const url = `https://absolutejs.com/documentation${path}`;
	const breadcrumb: Record<string, unknown> = {
		'@type': 'BreadcrumbList',
		itemListElement: [
			{
				'@type': 'ListItem',
				item: 'https://absolutejs.com/',
				name: 'AbsoluteJS',
				position: 1
			},
			{
				'@type': 'ListItem',
				item: 'https://absolutejs.com/documentation',
				name: 'Documentation',
				position: 2
			},
			{
				'@type': 'ListItem',
				item: url,
				name: metadata.title.replace(/ \| AbsoluteJS$/, ''),
				position: 3
			}
		]
	};

	const project = ecosystemProjects.find(
		(candidate) =>
			packageProjectViewId(candidate) === view ||
			candidate.subpackages.some(
				(subpackage) =>
					packageSubpackageViewId(candidate, subpackage) === view
			)
	);
	const playbook = outcomePlaybooks.find(
		(candidate) => candidate.id === view
	);
	if (playbook)
		return JSON.stringify({
			'@context': 'https://schema.org',
			'@graph': [
				breadcrumb,
				{
					'@type': 'HowTo',
					description: playbook.description,
					name: playbook.title,
					step: playbook.quickstart.map((step, index) => ({
						'@type': 'HowToStep',
						name: step.label,
						position: index + 1,
						text: `${step.detail} Verify: ${step.verify}`
					})),
					supply: playbook.packages.map((packageRole) => ({
						'@type': 'HowToSupply',
						name: packageRole.name
					})),
					url
				}
			]
		});
	if (project) {
		if (packageProjectViewId(project) === view)
			return JSON.stringify({
				'@context': 'https://schema.org',
				'@graph': [
					breadcrumb,
					{
						'@type': 'SoftwareSourceCode',
						codeRepository: project.repository ?? undefined,
						description: project.description,
						name: project.packageName ?? project.name,
						programmingLanguage: 'TypeScript',
						runtimePlatform: 'Bun',
						url,
						version: project.version ?? undefined
					}
				]
			});

		const subpackage = project.subpackages.find(
			(candidate) => packageSubpackageViewId(project, candidate) === view
		);
		if (subpackage)
			return JSON.stringify({
				'@context': 'https://schema.org',
				'@graph': [
					breadcrumb,
					{
						'@type': 'SoftwareSourceCode',
						codeRepository: project.repository ?? undefined,
						description: subpackage.description,
						name: subpackage.name,
						programmingLanguage: 'TypeScript',
						runtimePlatform: 'Bun',
						url,
						version: subpackage.version ?? undefined
					}
				]
			});
	}

	return JSON.stringify({
		'@context': 'https://schema.org',
		'@graph': [
			breadcrumb,
			{
				'@type': 'TechArticle',
				description: metadata.description,
				headline: metadata.title.replace(/ \| AbsoluteJS$/, ''),
				inLanguage: 'en-US',
				url
			}
		]
	});
};
