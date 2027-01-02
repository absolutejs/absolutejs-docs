import { DataTable } from './DataTable';
import {
	codegen,
	memorySavedOf,
	primary,
	projectOn,
	provenOf,
	speedupOf,
	summaryOf,
	systems
} from './systems';

const times = (before: number, after: number) =>
	`${(before / after).toFixed(1)}×`;
const yes = (value: boolean) => (value ? '✓' : '✗');
const MS_PER_SECOND = 1000;
const seconds = (milliseconds: number) =>
	`${(milliseconds / MS_PER_SECOND).toFixed(2)} s`;
const percent = (value: number) => `${value.toFixed(0)}%`;

export const CodegenTable = () => (
	<DataTable
		columns={[
			'Project',
			'Vue files',
			'JavaScript codegen',
			'Native codegen',
			'Faster'
		]}
		rows={codegen.map((project) => ({
			cells: [
				project.name,
				project.files,
				seconds(project.javascriptMs),
				seconds(project.nativeMs),
				times(project.javascriptMs, project.nativeMs)
			],
			key: project.name
		}))}
	/>
);

export const PhaseTable = () => (
	<DataTable
		columns={['Project', 'Vue codegen', 'bun check', 'Mapping']}
		rows={primary.projects.map((project) => ({
			cells: [
				project.name,
				`${project.phases.codegenS} s · ${project.phases.codegenMB} MB`,
				`${project.phases.checkS} s · ${project.phases.checkMB} MB`,
				`${project.phases.mapS} s · ${project.phases.mapMB} MB`
			],
			key: project.name
		}))}
	/>
);

const machineOf = (system: (typeof systems)[number]) =>
	system.environment.cpus.length === 1
		? `${system.environment.cpus[0]}, ${system.environment.totalMemoryGB} GB`
		: `${system.environment.cpus.length} CPU models, ${system.environment.cores} cores`;

export const ProofTable = () => (
	<DataTable
		columns={[
			'Project',
			'vue-tsc',
			'Errors',
			...systems.map((system) => `Proven on ${system.name}`),
			'TypeScript 7 changes'
		]}
		rows={primary.projects.map((project) => ({
			cells: [
				project.name,
				project.vueTsc.version,
				project.errors,
				...systems.map((system) => {
					const measured = projectOn(system, project.name);

					return measured === undefined
						? '–'
						: yes(provenOf(measured));
				}),
				project.typeScript7Changes
			],
			key: project.name
		}))}
	/>
);
export const SystemProjectsTable = () => (
	<DataTable
		columns={['Project', ...systems.map((system) => system.name)]}
		rows={primary.projects.map((project) => ({
			cells: [
				project.name,
				...systems.map((system) => {
					const measured = projectOn(system, project.name);

					return measured === undefined
						? 'not measured'
						: `${speedupOf(measured).toFixed(1)}× · ${percent(memorySavedOf(measured))} less`;
				})
			],
			key: project.name
		}))}
	/>
);
export const SystemsTable = () => (
	<DataTable
		columns={[
			'System',
			'Machine',
			'Median speedup',
			'Median memory saved',
			'Faster on',
			'Same errors'
		]}
		rows={systems.map((system) => {
			const summary = summaryOf(system);

			return {
				cells: [
					system.name,
					machineOf(system),
					`${summary.speedup.toFixed(1)}×`,
					percent(summary.memorySaved),
					`${summary.faster} of ${system.projects.length}`,
					`${summary.proven} of ${system.projects.length}`
				],
				key: system.key
			};
		})}
	/>
);
