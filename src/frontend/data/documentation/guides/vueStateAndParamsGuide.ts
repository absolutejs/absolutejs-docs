import type { Guide } from '../../../components/documentation/GuideView';

const pinia = `// src/vue/pages/Shop.vue  →  <script lang="ts">
export const setupApp = (app, ctx) => {
  const pinia = createPinia();
  app.use(pinia);

  if (ctx.isServer) ctx.transferState('pinia', () => pinia.state.value);
  else pinia.state.value = ctx.restoredState('pinia') ?? {};
};`;

const routeParam = `import { useRoute } from 'vue-router';
import { useRouteParam } from '@absolutejs/absolute/vue';
import { watch } from 'vue';

const route = useRoute();
const matchId = useRouteParam(() => route.params.matchId);

watch(
  matchId,
  async (id, _previous, onCleanup) => {
    if (id === undefined) return;
    const controller = new AbortController();
    onCleanup(() => controller.abort());

    try {
      const response = await fetch(\`/api/matches/\${encodeURIComponent(id)}\`, {
        signal: controller.signal
      });
      if (!response.ok) throw new Error(\`Request failed: \${response.status}\`);
      showMatch(await response.json());
    } catch (error) {
      if (!controller.signal.aborted) throw error;
    }
  },
  { immediate: true }
);`;

export const vueStateAndParamsGuide: Guide = {
	id: 'vue-state-and-params',
	intro: 'Carry Pinia or any store’s server state into the browser so it does not reset on hydration, and read route parameters safely while Vue Router navigates.',
	sections: [
		{
			blocks: [
				'A store filled during the server render starts empty in the browser, so the visitor sees the server’s values flash away on hydration. `setupApp` gets two calls that carry the state across.',
				{ code: pinia, language: 'typescript' },
				{
					terms: [
						{
							description:
								'It is read after the render, when the store is full. A value taken when `setupApp` runs would always be empty.',
							term: '`transferState(key, () => value)` takes a getter'
						},
						{
							description:
								'`transferState` does nothing in the browser and `restoredState` returns `undefined` on the server, so one hook can call both.',
							term: 'Both exist on both sides'
						},
						{
							description:
								'A key holding a `Map`, a class instance or a function is dropped with an error naming it. The page still renders.',
							term: 'The state is JSON'
						}
					]
				},
				'The framework does not depend on Pinia, so the same two calls work for a plain reactive object or any other store. A page that transfers nothing adds no script. Islands have no `setupApp`; use `useServerData` for an island’s server data.'
			],
			id: 'app-state',
			title: 'Store State Across Hydration'
		},
		{
			blocks: [
				'`getRouteParam` reads a parameter once and `useRouteParam` reads it reactively. Both return `string | undefined`.',
				{ code: routeParam, language: 'typescript' },
				{
					columns: ['Parameter value', 'Result'],
					rows: [
						['A string, even an empty one', 'That string'],
						['An array', 'Its first element'],
						['Missing, `null` or an empty array', '`undefined`']
					]
				},
				'The route changes before the outgoing component finishes unmounting, so even a required parameter can be missing while a watcher is still alive. Cancel pending work when the parameter changes, as above. The helpers neither validate nor authorize an id, and when every repeated segment matters, read the whole array from the route.',
				'`useRouteParam` takes a getter, so it tracks your own Vue Router without a second router instance.',
				{
					note: 'New create-absolutejs projects turn on `noUncheckedIndexedAccess`, which `strict` does not include. Add it to `compilerOptions` in an existing project and handle the missing values it reports instead of silencing them with `!`.',
					variant: 'note'
				}
			],
			id: 'route-params',
			title: 'Route Parameters'
		}
	],
	title: 'Vue State and Route Parameters'
};
