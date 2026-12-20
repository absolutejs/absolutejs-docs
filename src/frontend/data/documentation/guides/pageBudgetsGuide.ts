import type { Guide } from '../../../components/documentation/GuideView';

const output = `  JavaScript per page             up front         raw       later       files
  ReactExample                      100 KB      451 KB           -          10
  VueExample                         90 KB      366 KB           -           5
  SvelteExample                      75 KB      316 KB           -          11
  HTMXExample                        17 KB       51 KB           -           1`;

const config = `// absolute.config.ts
import { defineConfig } from '@absolutejs/absolute';

export default defineConfig({
  sizeBudgets: {
    pages: { '*': '150kb', Home: '60kb', 'Admin*': '300kb' }
  }
});`;

const commands = `absolute analyze --pages   # every page
absolute analyze --check   # fail if a budget is exceeded`;

export const pageBudgetsGuide: Guide = {
	id: 'page-budgets',
	intro: 'See how much JavaScript each page costs a visitor, and fail the build when a page goes over its limit.',
	sections: [
		{
			blocks: [
				'`absolute build` ends with the cost of each page.',
				{ code: output, language: 'text' },
				{
					terms: [
						{
							description:
								'What the browser downloads before the page is interactive: its entry, shared chunks and framework runtime, gzipped.',
							term: 'Up front'
						},
						{
							description:
								'Code loaded only when something calls `import()`.',
							term: 'Later'
						}
					]
				}
			],
			id: 'cost',
			title: 'What a Page Costs'
		},
		{
			blocks: [
				'Budgets apply to the up-front size. Keys are page names and `*` matches any characters. The most specific key wins.',
				{ code: config, language: 'typescript' },
				'A page over its budget fails `absolute build`.'
			],
			id: 'budgets',
			title: 'Set a Budget'
		},
		{
			blocks: [
				{ code: commands, language: 'bash' },
				"In `absolute dev`, the toolbar's Page panel shows the current page's cost from the last build."
			],
			id: 'check',
			title: 'Check Any Time'
		},
		{
			blocks: [
				{
					links: [
						{
							href: '/documentation/server-only-content',
							label: 'Pages Without JavaScript',
							text: 'send none for a page that is content'
						},
						{
							href: '/documentation/islands',
							label: 'Islands',
							text: 'load only the interactive parts, when they are needed'
						},
						{
							href: '/documentation/analyze',
							label: 'Analyze',
							text: 'find what is taking the space'
						}
					]
				}
			],
			id: 'reduce',
			title: 'Bringing It Down'
		}
	],
	title: 'JavaScript Budgets'
};
