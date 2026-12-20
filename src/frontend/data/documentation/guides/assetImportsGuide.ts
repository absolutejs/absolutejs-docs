import type { Guide } from '../../../components/documentation/GuideView';

const url = `import photo from '../assets/team.png';

export const Team = () => <img alt="Our team" src={photo} />;`;

const react = `import Logo from '../assets/logo.svg?component';

export const Header = () => <Logo aria-label="Home" className="logo" />;`;

const svelte = `<script lang="ts">
  import Logo from '../assets/logo.svg?component';
</script>

<Logo aria-label="Home" class="logo" />`;

const angular = `import { Component } from '@angular/core';
import Logo from '../assets/logo.svg?component';

@Component({
  imports: [Logo],
  selector: 'app-header',
  template: '<logo-svg class="logo" />'
})
export class Header {}`;

export const assetImportsGuide: Guide = {
	id: 'asset-imports',
	intro: 'Import an image, font or other file to get its URL, or an SVG to get a component. It works the same in React, Svelte, Vue and Angular.',
	sections: [
		{
			blocks: [
				{ code: url, language: 'tsx' },
				'The file is copied once and named after its content, as in `/_assets/team-<hash>.png`. A changed file gets a new URL, so browsers never show an old one. Your `basePath` is included.',
				'Images, fonts, audio, video and `.wasm` files all work this way, in development and production.'
			],
			id: 'urls',
			title: 'Files as URLs'
		},
		{
			blocks: [
				'Add `?component` to an SVG import.',
				{ code: react, language: 'tsx' },
				{ code: svelte, language: 'svelte' },
				'Vue works the same way. In Angular, add it to `imports` and write its selector, which is the file name followed by `-svg`.',
				{ code: angular, language: 'typescript' },
				"Attributes you pass replace the file's own, and classes are joined. Without `?component`, the import is still a URL."
			],
			id: 'svg',
			title: 'SVGs as Components'
		},
		{
			blocks: [
				'`absolute typecheck` knows these imports, and types an SVG component for the framework importing it. If your editor does not, add `@absolutejs/absolute/asset-module-shim` to `types` in your `tsconfig.json`.'
			],
			id: 'types',
			title: 'Types'
		}
	],
	title: 'Images, Fonts and SVGs'
};
