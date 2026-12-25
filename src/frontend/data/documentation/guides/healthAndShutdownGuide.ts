import type { Guide } from '../../../components/documentation/GuideView';

const healthCheck = `import { registerHealthCheck } from '@absolutejs/absolute';

registerHealthCheck('database', async () => {
  await db.query('select 1');
});

registerHealthCheck('cache', () => redis.status === 'ready');`;

const healthConfig = `// absolute.config.ts
export default defineConfig({
  health: {
    details: true,
    liveness: '/healthz',
    readiness: '/readyz',
    timeoutMs: 1000
  }
});`;

const kubernetes = `livenessProbe:
  httpGet: { path: /__absolute/live, port: 3000 }
readinessProbe:
  httpGet: { path: /__absolute/ready, port: 3000 }
  periodSeconds: 5`;

const frameworkChecks = `import { createHealthChecker } from '@absolutejs/health';
import { createAbsoluteHealthChecks } from '@absolutejs/absolute/health';

const checker = createHealthChecker({ checks: createAbsoluteHealthChecks() });`;

const shutdownConfig = `// absolute.config.ts
export default defineConfig({
  shutdown: {
    cleanupTimeoutMs: 10_000,
    drainTimeoutMs: 10_000,
    readinessGraceMs: 5_000
  }
});`;

const onStop = `new Elysia().use(networking).onStop(async () => {
  await queue.close();
  await logger.flush();
});`;

export const healthAndShutdownGuide: Guide = {
	id: 'health-and-shutdown',
	intro: 'A production server answers liveness and readiness probes with no setup, and finishes the requests already in flight before it exits.',
	sections: [
		{
			blocks: [
				{
					columns: ['Endpoint', 'Answers'],
					rows: [
						[
							{ code: 'GET /__absolute/live' },
							'Is the process running? Always `{"status":"ok"}`, without running any check.'
						],
						[
							{ code: 'GET /__absolute/ready' },
							'Can it serve? Runs every registered check, and answers `503 {"status":"unready"}` when any fails.'
						]
					]
				},
				'Both are on by default and answer `cache-control: no-store`. Probe these instead of a page: a liveness probe on a page restarts a healthy process when one page breaks, and an app with no `/` route reads as dead.'
			],
			id: 'endpoints',
			title: 'Liveness and Readiness'
		},
		{
			blocks: [
				'The framework cannot know what your app depends on, so register it.',
				{ code: healthCheck, language: 'typescript' },
				'Return `false` or throw when the dependency is unusable. Return nothing, or `true`, when it is fine. Registering the same name again replaces the check, and the call returns a function that removes it.',
				{
					terms: [
						{
							description:
								'Each check has `timeoutMs` (default 2000) and is reported as `timed out` when it overruns.',
							term: 'A check cannot hang the probe'
						},
						{
							description:
								'A throw becomes that check’s error. The endpoint still answers.',
							term: 'A check cannot crash the probe'
						},
						{
							description:
								'Checks run at the same time, so a probe costs the slowest one, not the sum.',
							term: 'More checks are not slower'
						},
						{
							description:
								'A report is reused for `cacheMs` (default 1000), and probes that arrive together share one run. 500 concurrent probes cost one run of your checks.',
							term: 'A flood of probes runs your checks once'
						}
					]
				},
				{
					note: 'Only register what this process needs to serve. A check on a dependency it can work without turns that dependency’s outage into this process leaving rotation.',
					variant: 'warning'
				},
				'An app with no checks is ready. Rate limits never apply to these endpoints unless a rule names them, because a refused readiness probe is a failed one.'
			],
			id: 'checks',
			title: 'Readiness Checks'
		},
		{
			blocks: [
				{ code: healthConfig, language: 'typescript' },
				'`health: false` removes both endpoints. `details` is off by default, because anyone who can reach the app can reach these endpoints, and your dependency names may be private. With it on, the body lists each check’s name, duration and error.',
				'The access log skips `/__absolute/*` requests. Set `logging: { logInternalRequests: true }` to log them while you debug a probe.',
				{ code: kubernetes, language: 'yaml' },
				'Keep the probe’s own `timeoutSeconds` above `timeoutMs`, so a slow check is reported by name instead of as a probe timeout.'
			],
			id: 'options',
			title: 'Options and Kubernetes'
		},
		{
			blocks: [
				'`@absolutejs/absolute/health` gives `@absolutejs/health` checks for what the framework runs for you: the page store, the data cache store, the instance bus, image optimization and inline server action captures. Each records itself.',
				{ code: frameworkChecks, language: 'typescript' },
				'These belong on a status page, not on readiness. A remote image host going down should not take every instance out of rotation.'
			],
			id: 'framework-checks',
			title: 'Framework Dependency Checks'
		},
		{
			blocks: [
				'On `SIGTERM` or `SIGINT` the production server stops taking new connections, lets requests in flight finish, runs your `onStop` hooks, and exits with the conventional code for the signal: `143` for `SIGTERM`, `130` for `SIGINT`. Without this, a request interrupted by a deploy reaches the client as a connection error. It is on by default.',
				{ code: shutdownConfig, language: 'typescript' },
				{
					columns: ['Option', 'Default', 'What it does'],
					rows: [
						[
							{ code: 'drainTimeoutMs' },
							'10000',
							'How long requests in flight get before their connections are closed'
						],
						[
							{ code: 'cleanupTimeoutMs' },
							'10000',
							'How long `onStop` hooks get after that'
						],
						[
							{ code: 'readinessGraceMs' },
							'0',
							'How long to keep serving after readiness turns unready, before refusing new connections'
						]
					]
				},
				'`shutdown: false` stops the process the moment it is signalled. Keep the timeouts together under your orchestrator’s grace period: Kubernetes allows 30 seconds and `docker stop` 10 before they kill the process.',
				{ code: onStop, language: 'typescript' },
				'Hooks run once the last connection closes. An open event stream or WebSocket never closes by itself, so whatever is left is closed at `drainTimeoutMs`. A hook that throws is logged and the others still run. On a rolling deploy the next instance is usually serving by then, so cleanup must not assume it is the only one.'
			],
			id: 'shutdown',
			title: 'Graceful Shutdown'
		},
		{
			blocks: [
				'On `SIGTERM`, readiness answers 503 at once so the balancer takes the instance out of rotation. But the drain also stops accepting connections at once, so with `readinessGraceMs: 0` the next probe cannot connect at all.',
				'Set `readinessGraceMs` to how long your balancer takes to notice an unready backend. During that window the server keeps serving normally and the handover is clean. Requests in flight finish either way.',
				{
					terms: [
						{
							description:
								'An operator pressing Ctrl+C is not being deregistered, so the wait is skipped.',
							term: '`SIGINT` skips the grace window'
						},
						{
							description:
								'A failing liveness probe kills the process, which is the opposite of letting it drain.',
							term: 'Liveness stays ok during a drain'
						},
						{
							description:
								'Both deadlines end in an exit, even when a hook never finishes.',
							term: 'Shutdown cannot hang'
						},
						{
							description:
								'Pressing Ctrl+C twice skips the drain.',
							term: 'A second signal exits at once'
						}
					]
				},
				'`absolute dev` does not drain: it restarts on every server change.'
			],
			id: 'load-balancers',
			title: 'Behind a Load Balancer'
		}
	],
	title: 'Health Checks and Graceful Shutdown'
};
