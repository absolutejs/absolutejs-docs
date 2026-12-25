import type { Guide } from '../../../components/documentation/GuideView';

const serverOnly = `// src/lib/db.ts
import '@absolutejs/absolute/server-only';

import { Database } from 'bun:sqlite';

export const db = new Database(getEnv('DATABASE_PATH'));`;

const guarded = `const region = typeof process !== 'undefined' ? process.env.REGION : '';`;

const earlyReturn = `const secrets = () => {
  if (typeof process === 'undefined') return [];

  return Object.entries(process.env).filter(isSensitive);
};`;

const config = `// absolute.config.ts
export default defineConfig({
  clientBoundary: { processEnv: 'warn' }
});`;

export const serverClientBoundaryGuide: Guide = {
	id: 'server-client-boundary',
	intro: 'The build stops server code, environment variables and secrets from reaching the browser, and tells you which file to fix.',
	sections: [
		{
			blocks: [
				{
					columns: ['How a server value could leak', 'What stops it'],
					rows: [
						[
							'Client code imports a server module, directly or through other imports',
							"`import '@absolutejs/absolute/server-only'` makes it a build error"
						],
						[
							'Client code reads `process.env.X`',
							'A build error naming the file and line'
						],
						[
							'A secret’s value is passed to a page as a prop',
							'The props are refused before they are serialized'
						]
					]
				},
				'The first two checks run on every browser bundling pass and none of the server passes.'
			],
			id: 'overview',
			title: 'Three Checks'
		},
		{
			blocks: [
				'Mark a module that must never reach a browser:',
				{ code: serverOnly, language: 'typescript' },
				'Any browser bundle that reaches it fails the build. The error names the file holding the import. To find why it was bundled, follow the imports back from the page’s client entry: the usual causes are a barrel `index.ts` that re-exports server and client code together, or a type import written without `import type`.',
				'The bare `server-only` specifier that Next.js uses is handled the same way. When the marked module is in a dependency, the error names the package instead. The marker also throws if it is ever run in a browser, which covers the dev module server, where files are not bundled.'
			],
			id: 'server-only',
			title: 'Server-Only Modules'
		},
		{
			blocks: [
				'Bun leaves `process.env.X` in a browser bundle as written, so nothing leaks, but the page throws `ReferenceError: process is not defined` when it loads. The build reports it first:',
				{
					terms: [
						{
							description:
								'Bun substitutes it in every browser bundle.',
							term: '`process.env.NODE_ENV` is allowed'
						},
						{
							description:
								'Including keys you add with `bunBuild.define`, and prefixes listed in `publicEnv`.',
							term: 'Keys the build substitutes are allowed'
						},
						{
							description:
								'In an `if`, ternary, `&&`, `||` or `??`, or an early return before the read.',
							term: 'Reads guarded by `typeof process` are allowed'
						},
						{
							description:
								'Files under `node_modules` are not checked.',
							term: 'Dependencies are skipped'
						}
					]
				},
				{ code: guarded, language: 'typescript' },
				{ code: earlyReturn, language: 'typescript' },
				'Read the value on the server and pass it through the page’s props, or guard it as above.',
				{ code: config, language: 'typescript' },
				{
					columns: ['Value', 'Effect'],
					rows: [
						[
							"`'error'`",
							'Fails the build. The default for `absolute build`.'
						],
						[
							"`'warn'`",
							'Logs the file, key and line. The default under `absolute dev`, where a failed pass would take down every page in it.'
						],
						["`'off'`", 'No check']
					]
				},
				'The server-only marker cannot be turned off.'
			],
			id: 'process-env',
			title: 'process.env in Client Code'
		},
		{
			blocks: [
				'Node’s global `Buffer` works in browser code, as it does in a Next.js app. When a client bundle uses a bare `Buffer`, the build adds a small module that sets `globalThis.Buffer`, fetched once and only when needed.'
			],
			id: 'buffer',
			title: 'Buffer in the Browser'
		}
	],
	title: 'Server and Client Boundary'
};
