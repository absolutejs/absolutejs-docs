import type { Guide } from '../../../components/documentation/GuideView';

const loggingConfig = `// absolute.config.ts
export default defineConfig({
  logging: { requests: 'json' }
});`;

const jsonLine = `{"at":"2026-11-23T05:46:39.099Z","durationMs":1.9,"level":"info","method":"GET","msg":"request","path":"/react","requestId":"30ca111e-5434-4472-90a6-d36c530b07e8","size":2670,"status":200}`;

const textLine = `2026-11-23T05:46:39.099Z GET /react 200 1.9ms req=30ca111e-5434-4472-90a6-d36c530b07e8`;

const requestId = `import { getCurrentRequestId } from '@absolutejs/absolute';

app.post('/api/orders', async ({ body }) => {
  logger.info({ requestId: getCurrentRequestId(), msg: 'order placed' });
});`;

const awsHeader = `logging: { requests: 'json', requestIdHeader: 'x-amzn-trace-id' }`;

const tracer = `import { registerTracer } from '@absolutejs/absolute';
import { tracerOrNoop } from '@absolutejs/telemetry';

registerTracer(tracerOrNoop(provider, 'app'));`;

const trace = `render.page      1.49ms  { phase: page, framework: html, page: HTMLExample, route: /pages/:name }
  render.response 0.27ms  { phase: response, route: /pages/:name }`;

export const logsAndTracingGuide: Guide = {
	id: 'logs-and-tracing',
	intro: 'Log one line per request with an id the client can quote back to you, and trace how long each page takes to render on a tracer you already have.',
	sections: [
		{
			blocks: [
				'Request logging is off by default. Turn it on in the config.',
				{ code: loggingConfig, language: 'typescript' },
				{ code: jsonLine, language: 'json' },
				"`requests: 'text'` writes one line for a person reading a terminal instead:",
				{ code: textLine, language: 'text' },
				{
					columns: ['Option', 'Default', 'What it does'],
					rows: [
						[
							{ code: 'requests' },
							'off',
							"`'json'` (or `true`), `'text'`, or `false`"
						],
						[
							{ code: 'echoRequestId' },
							'true',
							'Send the id back as `x-request-id`'
						],
						[
							{ code: 'requestIdHeader' },
							'x-request-id',
							'The inbound header to adopt an id from'
						],
						[
							{ code: 'flushEachLine' },
							'false',
							'Write each line at once instead of batching'
						],
						[
							{ code: 'logInternalRequests' },
							'false',
							'Also log `/__absolute/*` traffic such as health probes'
						]
					]
				},
				'Lines are batched, up to 256 lines or 50 ms, and flushed on a normal exit. On the example app that costs 2.5% of throughput, against 12% for writing each line. A process killed by a signal loses what is still buffered; set `flushEachLine` when those lines matter more.'
			],
			id: 'request-logs',
			title: 'Request Logs'
		},
		{
			blocks: [
				'A proxy usually assigns an id and forwards it, so an inbound id is kept and only a request without one gets a new UUID. The id is echoed on every response, 404s and 500s included, so a user reporting a problem can quote the string you search for.',
				'Read it anywhere inside a request:',
				{ code: requestId, language: 'typescript' },
				'An inbound id is only kept when it looks like an id: letters, digits and `. _ - : ; = @`, up to 96 characters. Anything else is replaced with a new UUID, which keeps terminal escapes and padding out of your logs. AWS X-Ray and Google Cloud trace headers fit:',
				{ code: awsHeader, language: 'typescript' }
			],
			id: 'request-id',
			title: 'The Request Id'
		},
		{
			blocks: [
				'Register a tracer and the framework adds spans for each page render.',
				{ code: tracer, language: 'typescript' },
				'Any tracer with OpenTelemetry’s `startActiveSpan` works, including one from `@opentelemetry/api`. The framework depends on neither package. With no tracer registered, rendering is not measurably slower.',
				{
					columns: ['Span', 'Covers'],
					rows: [
						[
							{ code: 'render.page' },
							'A page render, from the handler to its response'
						],
						[
							{ code: 'render.response' },
							'The ETag hash and compression, inside the page span'
						]
					]
				},
				{ code: trace, language: 'text' },
				{
					columns: ['Attribute', 'Value'],
					rows: [
						[
							{ code: 'abs.render.framework' },
							'`react`, `svelte`, `vue`, `angular`, `html` or `htmx`'
						],
						[
							{ code: 'abs.render.page' },
							'The page, as the manifest names it'
						],
						[
							{ code: 'abs.render.phase' },
							'`page`, `response`, `island` or `hole`'
						],
						[
							{ code: 'abs.render.route' },
							'The route pattern, such as `/blog/:slug`, so a dashboard groups by route'
						]
					]
				},
				'A render that throws records the error on its span and is thrown on, so your error handling is unchanged. HTML and HTMX pages serve their error page themselves, so their span ends successfully and the error reporter carries the failure.'
			],
			id: 'tracing',
			title: 'Render Tracing'
		}
	],
	title: 'Request Logs and Tracing'
};
