import type { Guide } from '../../../components/documentation/GuideView';

const defineEnv = `// src/env.ts
import { Type } from 'typebox';
import { defineEnv } from '@absolutejs/absolute';

export const env = defineEnv({
  DATABASE_URL: Type.String({ format: 'uri' }),
  LOG_LEVEL: Type.Union([Type.Literal('debug'), Type.Literal('info')], {
    default: 'info'
  }),
  PORT: Type.Number({ default: 3000 })
});`;

const failure = `Environment validation failed:
  ✗ DATABASE_URL — required but not set
  ✓ LOG_LEVEL — "info"
  ✗ PORT — must be number, got "notanumber"`;

const report = `declared in src/env.ts
  ✗ DATABASE_URL  string (uri)      missing
  ✓ LOG_LEVEL     "debug" | "info"  default "info"
  ✓ PORT          number            default 3000

3 declared · 1 unsatisfied

read with getEnv(), not declared
  ✗ STRIPE_SECRET  missing  1 file

1 referenced · 1 missing`;

const publicEnv = `// absolute.config.ts
export default defineConfig({ publicEnv: 'PUBLIC_' });`;

export const typedEnvGuide: Guide = {
	id: 'typed-env',
	intro: 'Declare the environment variables your app needs with a schema, get a typed object, and fail at startup with a clear table instead of at the first request.',
	sections: [
		{
			blocks: [
				{ code: defineEnv, language: 'typescript' },
				"`env.PORT` is a `number`, `env.LOG_LEVEL` is `'debug' | 'info'`, and a typo is a type error. Values arrive as strings, so a number schema coerces, and a default fills in a variable that is not set.",
				'A missing or invalid variable stops the process with a table:',
				{ code: failure, language: 'text' },
				'A variable whose name looks like a secret (`SECRET`, `KEY`, `TOKEN`, `PASSWORD`) is shown as `set`, never printed. If `.env` holds one and is not in `.gitignore`, you get one warning at startup.'
			],
			id: 'define-env',
			title: 'Declaring the Environment'
		},
		{
			blocks: [
				'String formats work out of the box: `date-time`, `duration`, `email`, `hostname`, `ipv4`, `ipv6`, `uri`, `uri-reference`, `url` and `uuid`. They catch the wrong kind of value, such as a bare word where a URL goes. Use a `pattern` for an exact grammar.',
				'`uri` means an absolute URI, as in JSON Schema; relative references are `uri-reference`. A format your project registers itself is left alone.'
			],
			id: 'formats',
			title: 'Formats'
		},
		{
			blocks: [
				'`absolute env` reports both what the schema declares and what code reads with `getEnv()`.',
				{ code: report, language: 'text' },
				{
					columns: ['Flag', 'What it does'],
					rows: [
						[
							{ code: '--check' },
							'Exit 1 when anything is missing or set to an invalid value. Run it in CI.'
						],
						[{ code: '--json' }, 'Print the same report as JSON'],
						[
							{ code: '--file <path>' },
							'Read a schema module other than `src/env.ts`, `src/env/index.ts` or `env.ts`'
						]
					]
				},
				'A variable that is read but not declared is usually one to add to the schema.'
			],
			id: 'cli',
			title: 'Checking It: absolute env'
		},
		{
			blocks: [
				"Bun does not inline `process.env` into browser bundles. To send variables with a prefix to the browser on purpose, name the prefix. A string or a list both work, such as `'NEXT_PUBLIC_'` or `'VITE_'`.",
				{ code: publicEnv, language: 'typescript' },
				'Browser code then sees each prefixed variable’s value at build time, and `undefined` for anything else.',
				{
					note: 'These values are written into the bundle that every visitor downloads. Only use a prefix for values that are meant to be public.',
					variant: 'warning'
				},
				{
					links: [
						{
							href: '/documentation/server-client-boundary',
							label: 'Server and Client Boundary',
							text: 'what the build refuses'
						}
					]
				}
			],
			id: 'public-env',
			title: 'Public Variables in the Browser'
		}
	],
	title: 'Typed Environment Variables'
};
