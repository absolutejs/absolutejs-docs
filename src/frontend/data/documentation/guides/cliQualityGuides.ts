import type { Guide } from '../../../components/documentation/GuideView';

const testRun = `absolute test
absolute test src/cart --watch
absolute test --dom`;

const proofRun = `absolute proof run --proof .absolutejs/test-proof.json \\
  --signing-key ~/.config/absolutejs/app.pem -- bun test

absolute proof verify --proof .absolutejs/test-proof.json \\
  --trusted-key .absolutejs/proof-ed25519.pub -- bun test`;

export const testAndProofGuide: Guide = {
	id: 'test-and-proof',
	intro: 'Run your tests with Svelte, Vue and stylesheet imports handled, and sign a passing run so CI can verify it in seconds instead of running it again.',
	sections: [
		{
			blocks: [
				{ code: testRun, language: 'bash' },
				'`absolute test` is `bun test` with the framework’s preload, so tests can import your Svelte and Vue components and modules that import stylesheets. Every argument except `--dom` goes to `bun test` unchanged, so its flags, file filters and `bunfig.toml` still apply.',
				'`--dom` compiles Svelte for the browser and resolves packages with the `browser` condition, for tests that mount components into a DOM.'
			],
			id: 'test',
			title: 'absolute test'
		},
		{
			blocks: [
				'`absolute proof` records a signed statement that one command passed on one exact source tree under one exact Bun.',
				{ code: proofRun, language: 'bash' },
				{
					terms: [
						{
							description:
								'Every file Git would track, except the proof itself. Any change invalidates the proof.',
							term: 'The whole tree'
						},
						{
							description:
								'The command after `--` must match on verify.',
							term: 'The exact command'
						},
						{
							description:
								'`Bun.version` including its build label, so verify must run the same Bun.',
							term: 'The exact Bun'
						}
					]
				},
				'`run` refuses to sign when the command changed files, because it would sign a tree it never checked. `--exclude <file>`, on both `run` and `verify`, leaves a named file out of the tree, typically another proof; verify must name the same files.',
				'`absolute lint-proof` does the same for a lint run, scoped to the files it lints. Keep signing keys outside the repository: a key inside it is refused.'
			],
			id: 'proof',
			title: 'absolute proof'
		}
	],
	title: 'Test and Proof'
};

const upgradeRun = `absolute upgrade --dry-run
absolute upgrade
absolute upgrade --to 0.20.0-beta.627`;

export const upgradeGuide: Guide = {
	id: 'upgrade',
	intro: 'See what moving to a newer AbsoluteJS version means for your project, apply the changes a machine can make, and list the ones a person has to.',
	sections: [
		{
			blocks: [
				{ code: upgradeRun, language: 'bash' },
				'The command reads the target version’s changelog, collects every migration between your installed version and the target, and applies them in release order. Without `--to` the target is the latest published version.',
				{
					columns: ['Migration', 'What happens'],
					rows: [
						['Dependency bumps', 'Written to `package.json`'],
						[
							'Renames in your source, such as a renamed hook',
							'Applied to your files, and each file listed'
						],
						[
							'Changes that need judgement',
							'Listed with the version that introduced them'
						]
					]
				},
				'`--dry-run` prints the same report and writes nothing. The command does not change the version of `@absolutejs/absolute` itself: install it when you are ready with `bun add @absolutejs/absolute@<version>`.'
			],
			id: 'upgrade',
			title: 'absolute upgrade'
		},
		{
			blocks: [
				'`absolute migrate` reports what moving another project to AbsoluteJS involves. `--replacements [--apply]` covers tools AbsoluteJS replaces one for one, and `--target next [--apply]` converts a Next.js app to file routes.',
				{
					links: [
						{
							href: '/documentation/nextjs-migration',
							label: 'Migrating from Next.js',
							text: 'the full guide'
						}
					]
				}
			],
			id: 'migrate',
			title: 'Coming From Another Framework'
		}
	],
	title: 'Upgrading AbsoluteJS'
};

const benchConfig = `// absolute.config.ts
export default defineConfig({
  bench: {
    pages: [{ label: 'react', path: '/react' }],
    serverEntry: 'src/backend/server.ts',
    sizeTolerance: 1.05,
    timeTolerance: 1.25
  }
});`;

const benchRun = `absolute bench --save    # record the baseline, then commit it
absolute bench --check   # fail when a number got worse`;

export const benchGuide: Guide = {
	id: 'bench',
	intro: 'Measure build time, bundle size and render throughput for your own project, and fail CI when a change makes them worse than the committed baseline.',
	sections: [
		{
			blocks: [
				{ code: benchConfig, language: 'typescript' },
				'`pages` is required for throughput, because only your server knows which path renders what. Without it the command measures sizes and build time only. Set `serverEntry` when `absolute start` cannot find your entry.',
				{ code: benchRun, language: 'bash' },
				'`--save` writes `.absolute-bench-baseline.json`. `--check` exits 1 when a size grows past `sizeTolerance` or a timing past `timeTolerance`, and `--json` prints the results.'
			],
			id: 'bench',
			title: 'absolute bench'
		},
		{
			blocks: [
				{
					columns: ['Option', 'Default', 'What it does'],
					rows: [
						[
							{ code: 'concurrency' },
							'8',
							'Requests in flight while measuring'
						],
						[
							{ code: 'durationMs' },
							'3000',
							'Measured window per page'
						],
						[
							{ code: 'warmupMs' },
							'1000',
							'Discarded window first, so JIT warm-up does not count'
						],
						[
							{ code: 'runs' },
							'1',
							'Builds to take, reported as a median'
						],
						[
							{ code: 'sizeTolerance' },
							'1.05',
							'Allowed growth for byte counts, which are deterministic'
						],
						[
							{ code: 'timeTolerance' },
							'1.25',
							'Allowed slowdown for timings, which vary by machine'
						]
					]
				},
				'It compares your project with its own past. It is not a comparison with other frameworks.'
			],
			id: 'options',
			title: 'Options'
		}
	],
	title: 'Bench'
};

const contentRun = `absolute content
absolute content /pricing /blog/launch --min-words 150
absolute content --url https://staging.example.com --header 'Authorization: Bearer …'`;

const linksConfig = `// absolute.config.ts
export default defineConfig({
  links: { ignore: ['/auth/*'] }
});`;

export const contentAndLinksGuide: Guide = {
	id: 'content-and-links',
	intro: 'Check what each page says to a crawler that runs no JavaScript, and find links in your source that no route serves.',
	sections: [
		{
			blocks: [
				{ code: contentRun, language: 'bash' },
				'`absolute content` fetches each page from a running server the way a crawler that runs no JavaScript does, reports how much text is in its HTML, and says why text is missing, such as a component that loads its data after it mounts. It checks the sitemap’s pages and any paths you pass, and lists what it did not check.',
				{
					columns: ['Flag', 'What it does'],
					rows: [
						[
							{ code: '--url <origin>' },
							'The server to fetch from. Default: the running server for this project.'
						],
						[
							{ code: "--header 'Name: value'" },
							'Send a header with each request. Repeatable.'
						],
						[
							{ code: '--min-words <n>' },
							'Report pages with fewer words in their HTML'
						],
						[
							{ code: '--strict' },
							'Also fail on missing citation details: a description, a canonical address, an article’s author and dates'
						],
						[{ code: '--json' }, 'Print the report as JSON']
					]
				},
				'It exits 1 on a finding, so CI can decide.'
			],
			id: 'content',
			title: 'absolute content'
		},
		{
			blocks: [
				'`absolute links` reports every literal `<a href="/…">` in your source that no route serves. Typed links check paths in code, but a template attribute in Svelte, Vue or Angular, or an HTML page, is not typed. It exits 1 on findings.',
				'Routes mounted by an installed plugin, such as `@absolutejs/auth`’s, are not in your source. Name them in `links.ignore`:',
				{ code: linksConfig, language: 'typescript' },
				{
					links: [
						{
							href: '/documentation/typed-links',
							label: 'Typed Links',
							text: 'checking paths in code'
						}
					]
				}
			],
			id: 'links',
			title: 'absolute links'
		}
	],
	title: 'Content and Link Checks'
};

const i18nRun = `absolute i18n check
absolute i18n check --unused
absolute i18n extract --write
absolute i18n extract --angular`;

export const i18nCliGuide: Guide = {
	id: 'i18n-cli',
	intro: 'Find missing and broken translations in your catalogs, list unused keys, and add the keys each locale still needs.',
	sections: [
		{
			blocks: [
				{ code: i18nRun, language: 'bash' },
				'Both commands read the catalogs named on the command line, as `[default] [locale…]`, or the ones `i18n.catalogs` in the config points to.'
			],
			id: 'usage',
			title: 'Usage'
		},
		{
			blocks: [
				'`absolute i18n check` reports a catalog that is missing keys, a message that translates `{count}` as `{n}`, and an ICU message whose braces do not balance. Each of these would reach the visitor as template syntax.',
				'`--unused` also reads your source (`--src <dir>`) and lists default-catalog keys nothing reads. That part is a report, never a failure: a key reached through a variable cannot be seen, and the report says how many such calls there are.'
			],
			id: 'check',
			title: 'absolute i18n check'
		},
		{
			blocks: [
				'`absolute i18n extract` lists the keys each locale lacks. A missing key is served in the default locale, so this is a to-do list and exits 0.',
				'`--write` adds the keys to each JSON catalog with the default message as the value, in the default’s order. A catalog written as a module is never rewritten; its keys are printed to paste in. `--json` prints the report.',
				'`--angular` extracts Angular `i18n` and `$localize` messages instead.',
				{
					links: [
						{
							href: '/documentation/angular-localize',
							label: 'Angular $localize',
							text: 'its options'
						}
					]
				}
			],
			id: 'extract',
			title: 'absolute i18n extract'
		}
	],
	title: 'i18n Commands'
};

const harness = `import { afterAll, beforeAll, expect, test } from 'bun:test';
import { fetchPage, startProject } from '@absolutejs/absolute/testing';
import type { RunningProject } from '@absolutejs/absolute/testing';

let app: RunningProject;

beforeAll(async () => {
  app = await startProject({ mode: 'production' });
});
afterAll(() => app.kill());

test('the home page renders', async () => {
  const response = await fetchPage(\`\${app.baseUrl}/\`);
  expect(response.status).toBe(200);
});`;

const fileEdit = `import { withFileMutation } from '@absolutejs/absolute/testing';

await withFileMutation(
  'src/frontend/pages/Home.tsx',
  (source) => source.replace('Hello', 'Hi'),
  async () => {
    // assert on what the edit changed
  }
);`;

export const testingHelpersGuide: Guide = {
	id: 'testing',
	intro: 'Start your app in a test, wait until it answers, edit files and put them back, and stop everything afterwards, with helpers that work under any test runner.',
	sections: [
		{
			blocks: [
				{ code: harness, language: 'typescript' },
				"`startProject` runs `absolute dev`, or `absolute start` with `mode: 'production'`, on a free port and resolves once the server answers. `kill()` stops the server and everything it started, so a leaked server cannot hold a port and fail the next test.",
				{
					columns: ['Option', 'Default'],
					rows: [
						[{ code: 'mode' }, "`'development'`"],
						[{ code: 'port' }, 'A free port'],
						[{ code: 'projectRoot' }, '`process.cwd()`'],
						[{ code: 'serverEntry' }, 'What the CLI finds'],
						[{ code: 'env' }, 'Added to the server’s environment'],
						[
							{ code: 'https' },
							'Off; on serves a generated certificate'
						],
						[{ code: 'readyAttempts' }, '120 tries, 500 ms apart']
					]
				},
				'The running project has `baseUrl`, `port`, `outputLines` and `waitForOutput(pattern)`. The helpers import nothing from `bun:test` or Playwright, so they work under any runner.'
			],
			id: 'start-project',
			title: 'Starting Your App'
		},
		{
			blocks: [
				{
					terms: [
						{
							description:
								'GET with `accept: text/html`, so your HTML error and not-found pages run.',
							term: '`fetchPage(url)`'
						},
						{
							description:
								'Resolves once `url` answers, and throws naming the url instead of hanging.',
							term: '`waitForServer(url)`'
						},
						{
							description:
								'A port the operating system says is free.',
							term: '`getAvailablePort()`'
						}
					]
				}
			],
			id: 'http',
			title: 'Requests and Ports'
		},
		{
			blocks: [
				'Edit a file, run a check, and restore the file whether or not the check threw:',
				{ code: fileEdit, language: 'typescript' },
				{
					columns: ['Helper', 'What it does'],
					rows: [
						[
							{ code: 'mutateFile(path, transform)' },
							'Rewrites the file atomically, so a watcher sees a rename'
						],
						[
							{ code: 'mutateFileInPlace(path, transform)' },
							'Writes over the same file, so a watcher sees a change, as most editors save'
						],
						[
							{ code: 'createFile(path, content)' },
							'Creates a file and records it for removal'
						],
						[
							{ code: 'renameFile(from, to)' },
							'Moves a file reversibly'
						],
						[
							{ code: 'restoreFile(path)' },
							'Undoes that file’s most recent recorded edit'
						],
						[
							{ code: 'restoreAllFiles()' },
							'Undoes every recorded edit, newest first. Call it in `afterEach`.'
						]
					]
				},
				{
					links: [
						{
							href: '/documentation/test-and-proof',
							label: 'Test and Proof',
							text: 'running tests with absolute test'
						}
					]
				}
			],
			id: 'files',
			title: 'Editing Files Safely'
		}
	],
	title: 'Testing Your App'
};

const prefixInstall = `bun add -d autoprefixer postcss`;

const prefixBrowsers = `// absolute.config.ts
export default defineConfig({
  browsers: ['last 2 versions', 'not dead']
});`;

export const vendorPrefixesGuide: Guide = {
	id: 'vendor-prefixes',
	intro: 'Add vendor prefixes to every stylesheet the build compiles by installing autoprefixer, and choose the browsers they target.',
	sections: [
		{
			blocks: [
				{ code: prefixInstall, language: 'bash' },
				'Nothing else is needed. Plain CSS, Sass, Less, Stylus, CSS modules and Angular, Svelte and Vue component styles all get prefixes, after your own PostCSS plugins. Without `autoprefixer` installed, CSS is emitted as written, and the build warns once when a stylesheet uses a property that needs a prefix.',
				{ code: prefixBrowsers, language: 'typescript' },
				'`browsers` is a browserslist query. Without it, your own browserslist config applies (`browserslist` in `package.json` or `.browserslistrc`), and `defaults` when there is none. Set `autoprefixer: false` to turn prefixing off while keeping the package installed.'
			],
			id: 'setup',
			title: 'Setup'
		},
		{
			blocks: [
				{
					terms: [
						{
							description:
								'Prefixes you wrote yourself are kept, even ones autoprefixer would consider outdated.',
							term: 'It only adds'
						},
						{
							description:
								'Bun’s CSS bundler already lowers nesting, `oklch()` and similar syntax, so `browsers` affects prefixes only.',
							term: 'It does not lower syntax'
						},
						{
							description:
								'If your PostCSS plugins already include autoprefixer, the built-in one stands down.',
							term: 'Your own setup wins'
						}
					]
				},
				'A warning that browserslist data is months old comes from browserslist itself. Refresh it with `npx update-browserslist-db@latest`, because which prefixes are added depends on that data.'
			],
			id: 'behaviour',
			title: 'What It Does and Does Not Do'
		}
	],
	title: 'Vendor Prefixes'
};
