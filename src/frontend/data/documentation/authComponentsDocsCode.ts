export const authClassNames = `import '@absolutejs/components/auth/tailwind.css';

<AuthDropdown
	classNames={{
		button: 'rounded-full bg-fuchsia-600 hover:bg-fuchsia-700',
		panel: 'w-96 shadow-2xl',
		title: 'text-3xl font-black'
	}}
	onSignOut={signOut}
	user={user}
/>`;
export const authCopyCommands = [
	'npx shadcn@latest add absolutejs/components/auth-dropdown',
	'npx shadcn-vue@latest add absolutejs/components/vue-auth-dropdown',
	'npx shadcn-svelte@latest add https://raw.githubusercontent.com/absolutejs/components/main/r/svelte/auth-dropdown.json'
];
export const authCopyNames = ['React', 'Vue', 'Svelte'];
export const authDropdownUse = [
	`import { AuthDropdown } from '@absolutejs/components/auth/react';
import '@absolutejs/components/auth/styles.css';

export const Header = ({ user }) => (
	<header>
		<AuthDropdown
			links={[{ href: '/orders', label: 'Orders' }]}
			onSignOut={signOut}
			user={user}
		/>
	</header>
);`,
	`<script setup lang="ts">
import { AuthDropdown } from '@absolutejs/components/auth/vue';
import '@absolutejs/components/auth/styles.css';
</script>

<template>
	<AuthDropdown
		:links="[{ href: '/orders', label: 'Orders' }]"
		:user="user"
		@sign-out="signOut"
	/>
</template>`,
	`<script lang="ts">
	import { AuthDropdown } from '@absolutejs/components/auth/svelte';
	import '@absolutejs/components/auth/styles.css';
</script>

<AuthDropdown
	links={[{ href: '/orders', label: 'Orders' }]}
	onSignOut={signOut}
	{user}
/>`,
	`import { Component } from '@angular/core';
import { AuthDropdown } from '@absolutejs/components/auth/angular';

@Component({
	imports: [AuthDropdown],
	selector: 'app-header',
	template: \`
		<abs-auth-dropdown
			[links]="[{ href: '/orders', label: 'Orders' }]"
			[user]="user()"
			(signOut)="signOut()"
		/>
	\`
})
export class HeaderComponent {}`,
	`<link rel="stylesheet" href="/styles.css" />
<script type="module" src="/elements.js"></script>

<!-- Leave user-email out when nobody is signed in -->
<abs-auth-dropdown
	user-email="ann@example.com"
	sign-out-url="/oauth2/signout"
>
	<a href="/orders">Orders</a>
</abs-auth-dropdown>`,
	`<!-- The same elements, wherever they are swapped in -->
<abs-auth-dropdown
	user-email="ann@example.com"
	hx-delete="/oauth2/signout"
	hx-trigger="abs-sign-out"
>
	<a href="/orders">Orders</a>
</abs-auth-dropdown>`
];
export const authFormUse = [
	`import { SignIn } from '@absolutejs/components/auth/react';

<SignIn title="Welcome back" />`,
	`<script setup lang="ts">
import { SignIn } from '@absolutejs/components/auth/vue';
</script>

<template>
	<SignIn title="Welcome back" />
</template>`,
	`<script lang="ts">
	import { SignIn } from '@absolutejs/components/auth/svelte';
</script>

<SignIn title="Welcome back" />`,
	`<abs-sign-in heading="Welcome back" />`,
	`<abs-sign-in heading="Welcome back"></abs-sign-in>`,
	`<abs-sign-in heading="Welcome back"></abs-sign-in>`
];
export const authFrameworkNames = [
	'React',
	'Vue',
	'Svelte',
	'Angular',
	'HTML',
	'HTMX'
];
export const authHeadless = `import { useAuthFlow, valuesOf } from '@absolutejs/components/auth/react';

export const MySignIn = () => {
	const { screen } = useAuthFlow();

	return (
		<form
			method="post"
			onSubmit={(event) => {
				event.preventDefault();
				screen.send(valuesOf(event.currentTarget));
			}}
		>
			<h1>{screen.title}</h1>
			<p role="alert">{screen.problem}</p>
			{/* Draw screen.fields, screen.others and screen.links your way */}
			<button disabled={screen.busy}>{screen.button}</button>
		</form>
	);
};`;
export const authInstall = 'bun add @absolutejs/components';
export const authPreview = `import { createPreviewFlow } from '@absolutejs/components/auth';
import { SignIn } from '@absolutejs/components/auth/react';

const flow = createPreviewFlow();

<SignIn flow={flow} />`;
export const authTexts = `<SignIn texts={{ signIn: 'Log in', signUp: 'Join' }} />`;
export const authVariables = `:root {
	--abs-auth-accent: #0b6e4f;
	--abs-auth-on-accent: #ffffff;
	--abs-auth-radius: 1.5rem;
}`;
