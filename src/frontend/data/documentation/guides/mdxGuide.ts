import type { Guide } from '../../../components/documentation/GuideView';

const page = `---
title: Getting started
---

import { Counter } from '../components/Counter';
export const answer = 2 + 3;

# {frontmatter.title}

The answer is {answer}.

<Counter start={2} />`;

const components = `// mdx-components.tsx (project root, React)
import { Callout } from './src/frontend/react/components/Callout';
import { Heading } from './src/frontend/react/components/Heading';

export const components = { blockquote: Callout, h2: Heading };`;

const angular = `import { Component } from '@angular/core';
import Message from '../content/message.mdx';

@Component({
  imports: [Message],
  selector: 'app-about',
  template: '<message-mdx />'
})
export class About {}`;

export const mdxGuide: Guide = {
	id: 'mdx',
	intro: 'Write pages in Markdown with components in them. An `.mdx` file compiles to a real component of the framework it is used in: React, Svelte, Vue or Angular.',
	sections: [
		{
			blocks: [
				'Install the compiler.',
				{ code: 'bun add @mdx-js/mdx', language: 'bash' },
				"Put an `.mdx` file in a framework's `pages` folder, or make it a file route: `routes/guide.mdx` serves `/guide`.",
				{ code: page, language: 'mdx' },
				"Front matter is available as `frontmatter`, and the page's props as `props`. In Angular, `props` is the request context."
			],
			id: 'pages',
			title: 'Pages'
		},
		{
			blocks: [
				'Import an `.mdx` file to use it as a component. It belongs to the framework of the file importing it, so all four can share one document.',
				'In Angular, add it to `imports` and write its selector, which is the file name followed by `-mdx`.',
				{ code: angular, language: 'typescript' }
			],
			id: 'components',
			title: 'As a Component'
		},
		{
			blocks: [
				'Map Markdown elements to your components. React reads `mdx-components.tsx` at the project root. Svelte, Vue and Angular read `mdx-components.ts` in their own directory.',
				{ code: components, language: 'tsx' },
				'To wrap one document, use `export default Layout` in the file.'
			],
			id: 'customize',
			title: 'Your Own Elements and Layouts'
		},
		{
			blocks: [
				'JSX inside `{expressions}` works in every framework. In Svelte and Angular it can be `cond && <X />`, `cond ? <A /> : <B />` or `list.map(…)`. Any other shape is a build error that names the file.',
				'`absolute typecheck` types each import for its framework.'
			],
			id: 'expressions',
			title: 'Expressions'
		}
	],
	title: 'MDX'
};
