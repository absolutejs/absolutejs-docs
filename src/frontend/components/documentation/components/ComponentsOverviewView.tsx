import { animated } from '@react-spring/web';
import { DocsViewProps } from '../../../../types/springTypes';
import {
	authCopyCommands,
	authCopyNames,
	authInstall
} from '../../../data/documentation/authComponentsDocsCode';
import {
	h1Style,
	paragraphLargeStyle,
	paragraphSpacedStyle
} from '../../../styles/docsStyles';
import { heroGradientStyle } from '../../../styles/gradientStyles';
import { DocsTable } from '../../utils/DocsTable';
import { PrismPlus } from '../../utils/PrismPlus';
import { TocItem } from '../../utils/TableOfContents';
import { DocsNavigation } from '../DocsNavigation';
import { DocumentationViewLayout } from '../DocumentationViewLayout';
import { DocsSection } from './DocsSection';

const tocItems: TocItem[] = [
	{ href: '#install', label: 'Install the package' },
	{ href: '#copy', label: 'Copy into your project' },
	{ href: '#which', label: 'Which one to pick' },
	{ href: '#available', label: 'What there is' }
];

export const ComponentsOverviewView = ({
	currentPageId,
	isMobileOrTablet,
	onNavigate,
	onTocToggle,
	themeSprings,
	tocOpen
}: DocsViewProps) => (
	<DocumentationViewLayout
		isMobileOrTablet={isMobileOrTablet}
		items={tocItems}
		onTocToggle={onTocToggle}
		themeSprings={themeSprings}
		tocOpen={tocOpen}
	>
		<animated.div style={heroGradientStyle(themeSprings)}>
			<h1 id="components-overview" style={h1Style(isMobileOrTablet)}>
				Components
			</h1>
			<p style={paragraphLargeStyle}>
				Finished interface parts for your own pages, in React, Vue,
				Svelte, Angular, HTML and HTMX. They work in any app, with or
				without the AbsoluteJS framework.
			</p>
		</animated.div>

		<DocsSection
			id="install"
			themeSprings={themeSprings}
			title="Install the package"
		>
			<p style={paragraphSpacedStyle}>
				Import the parts you need. Updates arrive with the package, and
				you restyle them from outside.
			</p>
			<PrismPlus
				codeString={authInstall}
				language="bash"
				showLineNumbers={false}
				themeSprings={themeSprings}
			/>
		</DocsSection>

		<DocsSection
			id="copy"
			themeSprings={themeSprings}
			title="Copy into your project"
		>
			<p style={paragraphSpacedStyle}>
				In a project that uses{' '}
				<a href="https://ui.shadcn.com">shadcn</a>, one command puts the
				files in your own components folder. They are made from your
				buttons, inputs and colors, and they are yours to edit.
			</p>
			<PrismPlus
				codeString={authCopyCommands}
				language="bash"
				options={authCopyNames}
				showLineNumbers={false}
				themeSprings={themeSprings}
			/>
			<p style={paragraphSpacedStyle}>
				What you copy is how it looks. The part that signs people in
				stays in the package, so its fixes still reach you.
			</p>
		</DocsSection>

		<DocsSection
			id="which"
			themeSprings={themeSprings}
			title="Which one to pick"
		>
			<DocsTable
				columns={['', 'Package', 'Copy']}
				rows={[
					[
						'Works in',
						'React, Vue, Svelte, Angular, HTML, HTMX',
						'React, Vue, Svelte with shadcn'
					],
					[
						'Changing the look',
						'Variables, classes on any part, or no styles of ours',
						'Edit the files'
					],
					[
						'New versions of the look',
						'Update the package',
						'Run the command again'
					]
				]}
				themeSprings={themeSprings}
			/>
		</DocsSection>

		<DocsSection
			id="available"
			themeSprings={themeSprings}
			title="What there is"
		>
			<DocsTable
				columns={['Component', 'What it does']}
				rows={[
					[
						{
							code: 'AuthDropdown',
							href: '/documentation/components-sign-in'
						},
						'A sign-in button that opens the form, then the picture and menu of whoever is signed in'
					],
					[
						{
							code: 'SignIn, SignUp, ForgotPassword',
							href: '/documentation/components-sign-in#form'
						},
						'The form on its own'
					],
					[
						{
							code: 'UserButton',
							href: '/documentation/components-sign-in#dropdown'
						},
						'The picture and menu on their own'
					]
				]}
				themeSprings={themeSprings}
			/>
		</DocsSection>

		<DocsNavigation
			currentPageId={currentPageId}
			isMobileOrTablet={isMobileOrTablet}
			onNavigate={onNavigate}
			themeSprings={themeSprings}
		/>
	</DocumentationViewLayout>
);
