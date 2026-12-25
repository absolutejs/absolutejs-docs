import type { Guide } from '../../../components/documentation/GuideView';

const config = `// absolute.config.ts
export default defineConfig({
  bundlerConcurrency: 2,
  compressionConcurrency: 4
});`;

const trace = `ABSOLUTE_BUILD_TRACE=1 absolute build`;

export const buildPerformanceGuide: Guide = {
	id: 'build-performance',
	intro: 'Control how much of the machine a production build uses, and record where a build spends its time and memory.',
	sections: [
		{
			blocks: [
				'The defaults adapt to the CPUs and memory available. Set them explicitly on a small machine or a CI runner, or to compare runs.',
				{ code: config, language: 'typescript' },
				{
					columns: ['Setting', 'Environment override', 'Default'],
					rows: [
						[
							{ code: 'bundlerConcurrency' },
							'`ABSOLUTE_BUILD_BUNDLERS` (1 to 7)',
							'1 to 3 of the seven bundling passes at once, one per 2 GiB of available memory'
						],
						[
							{ code: 'compressionConcurrency' },
							'`ABSOLUTE_BUILD_COMPRESSION_CONCURRENCY` (1 to 16)',
							'Files compressed at once: CPUs, at most 4, one per 128 MiB available'
						],
						[
							'Compiler workers',
							'`ABSOLUTE_BUILD_WORKERS` (0 to 64)',
							'CPUs, at most 8, 384 MiB each after 2 GiB for the main process; 0 or 1 runs compilers inline'
						]
					]
				},
				'An invalid value fails the build with a clear message. Available memory includes the process’s cgroup v2 limit where there is one; set the values yourself under cgroup v1. These settings do not coordinate separate commands, so on a memory-constrained laptop run a dev build and a production build one after the other.'
			],
			id: 'parallelism',
			title: 'Parallelism'
		},
		{
			blocks: [
				{ code: trace, language: 'bash' },
				'Works for `absolute build` and `absolute compile`. Records go to `.absolutejs/diagnostics/build-*.jsonl`, outside the served output, readable only by the owner, with no environment values or command lines. The `.absolute-trace` summary is still written.',
				{
					terms: [
						{
							description:
								'Each phase records a start and an end, even when the build throws. A phase with no end was interrupted, not successful.',
							term: 'Phases'
						},
						{
							description:
								'Hits, misses and the reason for each miss, plus write failures with their error codes.',
							term: 'Cache'
						},
						{
							description:
								'On Linux, `absolute compile` samples memory every 100 ms, including child processes. Other platforms record memory and CPU at phase boundaries.',
							term: 'Memory'
						}
					]
				},
				{
					note: 'Keep `.absolutejs/diagnostics` after a crash, and out of anything you publish. Timings for work that overlaps do not add up to wall time.',
					variant: 'note'
				}
			],
			id: 'tracing',
			title: 'Tracing a Build'
		}
	],
	title: 'Build Performance'
};
