import type { GuideSection } from '../../../components/documentation/GuideView';

const vueForm = `<script setup lang="ts">
import { ref } from 'vue';
import type { ActionState } from '@absolutejs/absolute';
import { useFormAction } from '@absolutejs/absolute/vue';

const props = defineProps<{ signupState: ActionState | null }>();
const signup = useFormAction('/actions/signup', {
  initialState: props.signupState
});
const name = ref(signup.values.value.name ?? '');
</script>

<template>
  <form v-bind="signup.formProps">
    <input v-model="name" name="name" />
    <p v-if="signup.errors.value.name">{{ signup.errors.value.name }}</p>
    <button :disabled="signup.pending.value">Sign up</button>
  </form>
</template>`;

const svelteForm = `<script lang="ts">
  import { formAction } from '@absolutejs/absolute/svelte';

  let { signupState } = $props();
  const signup = formAction('/actions/signup', { initialState: signupState });
  let name = $state(signupState?.values?.name ?? '');
</script>

<form {...signup.formProps} use:signup.enhance>
  <input bind:value={name} name="name" />
  {#if $signup.errors.name}<p>{$signup.errors.name}</p>{/if}
  <button disabled={$signup.pending}>Sign up</button>
</form>`;

const angularForm = `import { Component } from '@angular/core';
import { useFormAction } from '@absolutejs/absolute/angular';
import { AbsoluteActionDirective } from '@absolutejs/absolute/angular/components';

@Component({
  imports: [AbsoluteActionDirective],
  selector: 'signup-page',
  template: \`
    <form [absoluteAction]="signup">
      <input name="name" />
      @if (signup.errors().name; as error) {
        <p>{{ error }}</p>
      }
      <button [disabled]="signup.pending()">Sign up</button>
    </form>
  \`
})
export class SignupPage {
  readonly signup = useFormAction('/actions/signup');
}`;

const layout = `// src/frontend/react/routes/layout.tsx
import type { ReactNode } from 'react';
import { Island } from '@absolutejs/absolute/react';

const RootLayout = ({ children }: { children: ReactNode }) => (
  <html lang="en">
    <body>
      <Island component="Navbar" framework="react" props={{}} />
      <main>{children}</main>
    </body>
  </html>
);

export default RootLayout;`;

const serverExports = `// src/frontend/react/routes/blog/[slug].server.ts
export const client = 'none'; // send no page JavaScript
// or
export const ssr = false; // render in the browser only`;

const navigationConfig = `// absolute.config.ts
import { defineConfig } from '@absolutejs/absolute';

export default defineConfig({
  navigation: true,
  reactDirectory: 'src/frontend/react',
  vueDirectory: 'src/frontend/vue'
});`;

export const fileRouteSections: GuideSection[] = [
	{
		blocks: [
			{
				columns: ['File', 'What it does'],
				rows: [
					[{ code: '[slug].tsx' }, 'One param'],
					[{ code: '[[lang]]/about.tsx' }, 'An optional param'],
					[{ code: 'docs/[...rest].tsx' }, 'Everything below /docs'],
					[
						{ code: '(marketing)/pricing.tsx' },
						'/pricing. The group adds nothing to the URL'
					],
					[
						{ code: 'layout.tsx' },
						'Wraps its folder and all below it'
					],
					[
						{ code: 'layout.server.ts' },
						'Guards every route in its folder'
					],
					[{ code: 'error.tsx' }, 'The error page for its folder'],
					[{ code: 'not-found.tsx' }, 'The 404 page for its folder'],
					[
						{ code: 'loading.tsx' },
						'Shown while a link to its folder loads'
					]
				]
			},
			"The names are the same in every framework, with that framework's file extension. HTML and HTMX routes are static files, so they take plain names and groups only."
		],
		id: 'conventions',
		title: 'File Names'
	},
	{
		blocks: [
			'A `layout` wraps every route in its folder and below. Layouts nest, and the outermost one renders the document.',
			{ code: layout, language: 'tsx' },
			'React and Svelte layouts take `children`. Vue layouts use `<slot />`, and Angular layouts use `<ng-content />`.',
			'With `navigation: true`, an island in a layout keeps running as visitors move between the pages under it.'
		],
		id: 'layouts',
		title: 'Layouts'
	},
	{
		blocks: [
			'The server module can also say how the page reaches the browser.',
			{ code: serverExports, language: 'typescript' },
			{
				links: [
					{
						href: '/documentation/server-only-content',
						label: 'Pages Without JavaScript',
						text: 'when to use each'
					},
					{
						href: '/documentation/caching',
						label: 'Caching and Revalidation',
						text: 'pre-render dynamic routes with `entries`'
					}
				]
			}
		],
		id: 'rendering',
		title: 'How a Route Renders'
	}
];
export const formActionFrameworkSections: GuideSection[] = [
	{
		blocks: [
			'`formAction` returns a store. Spread its `formProps` on the form and add `use:enhance`.',
			{ code: svelteForm, language: 'svelte' }
		],
		id: 'svelte',
		title: 'Svelte'
	},
	{
		blocks: [
			'`useFormAction` returns refs. Seed a `ref` from `values` and bind that, so showing an error does not wipe what the visitor typed.',
			{ code: vueForm, language: 'vue' }
		],
		id: 'vue',
		title: 'Vue'
	},
	{
		blocks: [
			'`useFormAction` returns signals, and the `absoluteAction` directive connects the form.',
			{ code: angularForm, language: 'typescript' }
		],
		id: 'angular',
		title: 'Angular'
	},
	{
		blocks: [
			"Forms with `data-absolute-action` on a page rendered with `client: 'none'` are enhanced for you.",
			'After an action succeeds, the page that posted it refreshes in place. With live pages on, `revalidateTag()` in the action refreshes everyone else.',
			{
				links: [
					{
						href: '/documentation/live-pages',
						label: 'Live Pages',
						text: 'show a change on every open page'
					}
				]
			}
		],
		id: 'after-an-action',
		title: 'After an Action'
	}
];
export const navigationConfigSection: GuideSection = {
	blocks: [
		'Turn it on for every page in the config.',
		{ code: navigationConfig, language: 'typescript' },
		'A static HTML or HTMX page has no framework entry to add it to. If visitors can start there, call `enableNavigation()` from a script on that page.',
		'To turn it on for some pages only, leave the option out and call `enableNavigation()` from `@absolutejs/absolute/client/navigation` on each page that takes part: in an effect, `onMount` or `ngOnInit`. Calling it more than once is safe. Do not call `disableNavigation()` when a component unmounts, because every navigation unmounts the page.'
	],
	id: 'enable',
	title: 'Enable Navigation'
};
export const navigationSupportSections: GuideSection[] = [
	{
		blocks: [
			'An island with a `persist` key is carried over to the next page when that page has an island with the same key. It is never unmounted, so a player keeps playing.',
			'Islands in a file route layout persist without a key.',
			{
				links: [
					{
						href: '/documentation/islands',
						label: 'Islands',
						text: 'more on keeping state'
					}
				]
			}
		],
		id: 'persistent-islands',
		title: 'Persistent Islands'
	},
	{
		blocks: [
			'Navigation without a reload works between React, Svelte, Vue, Angular, HTML and HTMX pages.',
			"Search forms that use GET and `location.assign()` also navigate in place in browsers with the Navigation API. In others, they load the page normally. A framework router's own navigation is left to the router."
		],
		id: 'supported-pages',
		title: 'Supported Pages'
	}
];
