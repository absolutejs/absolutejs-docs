import { animated } from '@react-spring/web';
import { DocsViewProps } from '../../../../types/springTypes';
import { DocsNavigation } from '../DocsNavigation';
import { GuideSections } from '../GuideView';
import {
	islandHydrationSections,
	islandMoreSections,
	islandRegistrySections
} from '../../../data/documentation/guides/islandSections';
import {
	islandsHtml,
	islandsSharedStateNote,
	islandsStore,
	islandsStoreUsage
} from '../../../data/documentation/islandsDocsCode';
import {
	h1Style,
	mainContentStyle,
	paragraphLargeStyle,
	paragraphSpacedStyle,
	sectionStyle
} from '../../../styles/docsStyles';
import {
	gradientHeadingStyle,
	heroGradientStyle
} from '../../../styles/gradientStyles';
import { AnchorHeading } from '../../utils/AnchorHeading';
import { IslandsOverviewList } from './IslandsOverviewList';
import { PrismPlus } from '../../utils/PrismPlus';
import { MobileTableOfContents } from '../../utils/MobileTableOfContents';
import { TableOfContents, TocItem } from '../../utils/TableOfContents';

const tocItems: TocItem[] = [
	{ href: '#overview', label: 'Overview' },
	{ href: '#registry', label: 'Registry' },
	{ href: '#typed-islands', label: 'Typed Islands' },
	{ href: '#island-stores', label: 'Island Stores' },
	{ href: '#hydration', label: 'Hydration Modes' },
	{ href: '#state', label: 'Keeping State' },
	{ href: '#html-htmx', label: 'HTML & HTMX' },
	{ href: '#more', label: 'More About Islands' }
];

export const IslandsView = ({
	currentPageId,
	onNavigate,
	themeSprings,
	tocOpen,
	onTocToggle,
	isMobileOrTablet
}: DocsViewProps) => {
	const showDesktopToc = !isMobileOrTablet;

	return (
		<div
			style={{
				display: 'flex',
				flex: 1,
				minHeight: 0,
				overflowX: 'hidden',
				overflowY: 'auto',
				position: 'relative'
			}}
		>
			<div style={mainContentStyle(isMobileOrTablet)}>
				<animated.div style={heroGradientStyle(themeSprings)}>
					<h1 id="islands" style={h1Style(isMobileOrTablet)}>
						Islands
					</h1>
					<p style={paragraphLargeStyle}>
						AbsoluteJS islands let one SSR-first page host
						interactive components from React, Vue, Svelte, and
						Angular without turning the whole page into a client
						app. Page handlers stay pure. AbsoluteJS owns the SSR
						markers, manifest wiring, bootstrap, hydration, and
						cross-framework runtime.
					</p>
				</animated.div>

				<section style={sectionStyle}>
					<AnchorHeading
						id="overview"
						level="h2"
						style={gradientHeadingStyle(themeSprings)}
						themeSprings={themeSprings}
					>
						Overview
					</AnchorHeading>
					<p style={paragraphSpacedStyle}>
						Use islands when most of a page should remain
						server-rendered HTML, but a few areas need
						interactivity. A host page can stay in its own framework
						while selectively embedding islands from other
						frameworks.
					</p>
					<IslandsOverviewList themeSprings={themeSprings} />
				</section>

				<GuideSections
					sections={islandRegistrySections}
					themeSprings={themeSprings}
				/>

				<section style={sectionStyle}>
					<AnchorHeading
						id="island-stores"
						level="h2"
						style={gradientHeadingStyle(themeSprings)}
						themeSprings={themeSprings}
					>
						Island Stores
					</AnchorHeading>
					<p style={paragraphSpacedStyle}>
						Shared state is not passed through island props.
						Instead, define a real store with{' '}
						<code>createIslandStore(...)</code> and import that same
						store into any island component that should share it.
						This follows the same store-first mental model you would
						use with Zustand itself.
					</p>
					<PrismPlus
						codeString={islandsStore}
						language="typescript"
						showLineNumbers={true}
						themeSprings={themeSprings}
					/>
					<PrismPlus
						codeString={islandsStoreUsage}
						language="tsx"
						showLineNumbers={true}
						themeSprings={themeSprings}
					/>
					<PrismPlus
						codeString={islandsSharedStateNote}
						language="text"
						showLineNumbers={false}
						themeSprings={themeSprings}
					/>
				</section>

				<GuideSections
					sections={islandHydrationSections}
					themeSprings={themeSprings}
				/>

				<section style={sectionStyle}>
					<AnchorHeading
						id="html-htmx"
						level="h2"
						style={gradientHeadingStyle(themeSprings)}
						themeSprings={themeSprings}
					>
						HTML & HTMX
					</AnchorHeading>
					<p style={paragraphSpacedStyle}>
						HTML and HTMX hosts use the platform-native{' '}
						<code>&lt;absolute-island&gt;</code> custom element
						instead of a component import. AbsoluteJS lowers it into
						SSR island markup and wires the runtime automatically.
					</p>
					<PrismPlus
						codeString={islandsHtml}
						language="html"
						showLineNumbers={true}
						themeSprings={themeSprings}
					/>
					<p style={paragraphSpacedStyle}>
						Because HTML attributes are strings, HTML and HTMX do
						not get the same prop-level inference as{' '}
						<code>createTypedIsland(registry)</code>
						on TS-based component hosts. They still use the same
						runtime, SSR, hydration modes, and island stores.
					</p>
				</section>

				<GuideSections
					sections={islandMoreSections}
					themeSprings={themeSprings}
				/>

				<DocsNavigation
					currentPageId={currentPageId}
					isMobileOrTablet={isMobileOrTablet}
					onNavigate={onNavigate}
					themeSprings={themeSprings}
				/>
			</div>

			{showDesktopToc && (
				<TableOfContents items={tocItems} themeSprings={themeSprings} />
			)}
			{isMobileOrTablet && onTocToggle && (
				<MobileTableOfContents
					isOpen={tocOpen ?? false}
					items={tocItems}
					onToggle={onTocToggle}
					themeSprings={themeSprings}
				/>
			)}
		</div>
	);
};
