import { type SystemKey, type SystemResults, vueCheckResults } from './results';

const PERCENT = 100;

/* The system the per-project charts and the step table are drawn from:
 * every project measured on the same machine. */
const PRIMARY: SystemKey = 'darwin';

export const { codegen, systems } = vueCheckResults;

const found = systems.find((system) => system.key === PRIMARY) ?? systems[0];
if (found === undefined) throw new Error('vue-check results have no systems');
export const primary: SystemResults = found;

export const median = (values: number[]) => {
	const sorted = [...values].sort((first, second) => first - second);
	const middle = Math.floor(sorted.length / 2);
	const upper = sorted[middle] ?? 0;
	const lower = sorted[middle - 1] ?? upper;

	return sorted.length % 2 === 0 ? (lower + upper) / 2 : upper;
};

type Project = SystemResults['projects'][number];

export const listNames = (names: string[]) =>
	new Intl.ListFormat('en-US', { type: 'conjunction' }).format(names);
export const memorySavedOf = (project: Project) =>
	(1 - project.vueCheck.mb / project.vueTsc.mb) * PERCENT;
export const projectOn = (system: SystemResults, name: string) =>
	system.projects.find((project) => project.name === name);
export const provenOf = (project: Project) =>
	project.identical && project.bunMatchesTsc7;
export const speedupOf = (project: Project) =>
	project.vueTsc.s / project.vueCheck.s;
export const summaryOf = (system: SystemResults) => ({
	faster: system.projects.filter((project) => speedupOf(project) > 1).length,
	lessMemory: system.projects.filter((project) => memorySavedOf(project) > 0)
		.length,
	memorySaved: median(system.projects.map(memorySavedOf)),
	proven: system.projects.filter(provenOf).length,
	speedup: median(system.projects.map(speedupOf))
});
