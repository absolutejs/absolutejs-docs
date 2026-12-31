import { animated } from '@react-spring/web';
import { DocsViewProps } from '../../../../types/springTypes';
import {
	authClassNames,
	authHeadless,
	authPreview,
	authTexts,
	authVariables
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
	{ href: '#variables', label: 'A few variables' },
	{ href: '#classes', label: 'Tailwind or your classes' },
	{ href: '#none', label: 'None of our styles' },
	{ href: '#words', label: 'Your own words' },
	{ href: '#interface', label: 'Your own interface' },
	{ href: '#preview', label: 'Style guides and tests' }
];

export const ComponentsStylingView = ({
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
			<h1 id="components-styling" style={h1Style(isMobileOrTablet)}>
				Make them yours
			</h1>
			<p style={paragraphLargeStyle}>
				Components start with your page&apos;s font and its light or
				dark <code>color-scheme</code>. Change a color, or everything.
			</p>
		</animated.div>

		<DocsSection
			id="variables"
			themeSprings={themeSprings}
			title="A few variables"
		>
			<PrismPlus
				codeString={authVariables}
				language="css"
				showLineNumbers={false}
				themeSprings={themeSprings}
			/>
			<DocsTable
				columns={['Variable', 'What it changes']}
				rows={[
					[{ code: '--abs-auth-accent' }, 'The main button'],
					[{ code: '--abs-auth-on-accent' }, 'Text on it'],
					[{ code: '--abs-auth-surface' }, 'The background'],
					[{ code: '--abs-auth-ink' }, 'Text'],
					[{ code: '--abs-auth-soft' }, 'Quieter text'],
					[{ code: '--abs-auth-line' }, 'Borders'],
					[{ code: '--abs-auth-problem' }, 'Error messages'],
					[{ code: '--abs-auth-radius' }, 'Corners'],
					[{ code: '--abs-auth-gap' }, 'Space between parts'],
					[{ code: '--abs-auth-padding' }, 'Space around the form']
				]}
				themeSprings={themeSprings}
			/>
		</DocsSection>

		<DocsSection
			id="classes"
			themeSprings={themeSprings}
			title="Tailwind or your classes"
		>
			<p style={paragraphSpacedStyle}>
				Put classes on any part. With Tailwind 4, import{' '}
				<code>auth/tailwind.css</code> instead of{' '}
				<code>auth/styles.css</code>: the same look, where
				Tailwind&apos;s classes win. With your own CSS, load yours after
				ours. In HTML and HTMX it is an attribute:{' '}
				<code>class-button=&quot;…&quot;</code>.
			</p>
			<PrismPlus
				codeString={authClassNames}
				themeSprings={themeSprings}
			/>
			<DocsTable
				columns={['Where', 'Parts']}
				rows={[
					[
						'The form',
						'root, title, problem, note, form, field, label, input, hint, button, others, divider, other, mark, links, link, badge'
					],
					[
						'The dropdown',
						'dropdown, trigger, panel, avatar, menu, person, item'
					]
				]}
				themeSprings={themeSprings}
			/>
			<p style={paragraphSpacedStyle}>
				Each part also has a plain class for your own CSS, such as{' '}
				<code>.abs-auth-button</code>. The root is{' '}
				<code>.abs-auth</code>.
			</p>
		</DocsSection>

		<DocsSection
			id="none"
			themeSprings={themeSprings}
			title="None of our styles"
		>
			<p style={paragraphSpacedStyle}>
				Leave out <code>styles.css</code>, and only yours are left.
			</p>
		</DocsSection>

		<DocsSection
			id="words"
			themeSprings={themeSprings}
			title="Your own words"
		>
			<PrismPlus
				codeString={authTexts}
				showLineNumbers={false}
				themeSprings={themeSprings}
			/>
		</DocsSection>

		<DocsSection
			id="interface"
			themeSprings={themeSprings}
			title="Your own interface"
		>
			<p style={paragraphSpacedStyle}>
				<code>useAuthFlow()</code> does the work and draws nothing. Its{' '}
				<code>screen</code> is what to show right now. In Angular it is{' '}
				<code>injectAuthFlow()</code>, and <code>createAuthFlow()</code>{' '}
				works anywhere.
			</p>
			<PrismPlus codeString={authHeadless} themeSprings={themeSprings} />
		</DocsSection>

		<DocsSection
			id="preview"
			themeSprings={themeSprings}
			title="Style guides and tests"
		>
			<p style={paragraphSpacedStyle}>
				A preview moves from step to step like the real one and sends
				nothing anywhere.
			</p>
			<PrismPlus codeString={authPreview} themeSprings={themeSprings} />
		</DocsSection>

		<DocsNavigation
			currentPageId={currentPageId}
			isMobileOrTablet={isMobileOrTablet}
			onNavigate={onNavigate}
			themeSprings={themeSprings}
		/>
	</DocumentationViewLayout>
);
