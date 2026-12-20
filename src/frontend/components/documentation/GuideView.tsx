import { animated } from '@react-spring/web';
import { DocsViewProps } from '../../../types/springTypes';
import {
	h1Style,
	mainContentStyle,
	paragraphLargeStyle,
	paragraphSpacedStyle,
	sectionStyle
} from '../../styles/docsStyles';
import {
	gradientHeadingStyle,
	heroGradientStyle
} from '../../styles/gradientStyles';
import { AnchorHeading } from '../utils/AnchorHeading';
import { Callout, CalloutVariant } from '../utils/Callout';
import { DefinitionGrid } from '../utils/DefinitionGrid';
import { DocsTable, DocsTableCell } from '../utils/DocsTable';
import { MobileTableOfContents } from '../utils/MobileTableOfContents';
import { PrismPlus } from '../utils/PrismPlus';
import { RichText } from '../utils/RichText';
import { TableOfContents } from '../utils/TableOfContents';
import { DocsNavigation } from './DocsNavigation';

/** One piece of a guide. Text takes `backticks` for inline code. */
export type GuideBlock =
	| string
	| { code: string; language: string }
	| { columns: string[]; rows: DocsTableCell[][] }
	| { links: { href: string; label: string; text: string }[] }
	| { note: string; title?: string; variant?: CalloutVariant }
	| { terms: { description: string; term: string }[] };

export type GuideSection = {
	blocks: GuideBlock[];
	id: string;
	title: string;
};

export type Guide = {
	id: string;
	intro: string;
	sections: GuideSection[];
	title: string;
};

type GuideBlockViewProps = {
	block: GuideBlock;
	themeSprings: DocsViewProps['themeSprings'];
};

const GuideBlockView = ({ block, themeSprings }: GuideBlockViewProps) => {
	if (typeof block === 'string')
		return (
			<p style={paragraphSpacedStyle}>
				<RichText text={block} />
			</p>
		);
	if ('code' in block)
		return (
			<PrismPlus
				codeString={block.code}
				language={block.language}
				showLineNumbers={block.language !== 'text'}
				themeSprings={themeSprings}
			/>
		);
	if ('columns' in block)
		return (
			<DocsTable
				columns={block.columns}
				rows={block.rows}
				themeSprings={themeSprings}
			/>
		);
	if ('terms' in block)
		return (
			<DefinitionGrid
				items={block.terms.map(({ description, term }) => ({
					description: <RichText text={description} />,
					term
				}))}
				themeSprings={themeSprings}
			/>
		);
	if ('links' in block)
		return (
			<ul style={{ lineHeight: 1.8, paddingLeft: '1.25rem' }}>
				{block.links.map(({ href, label, text }) => (
					<li key={href}>
						<a href={href} style={{ color: 'inherit' }}>
							{label}
						</a>
						{': '}
						<RichText text={text} />
					</li>
				))}
			</ul>
		);

	return (
		<Callout
			themeSprings={themeSprings}
			title={block.title}
			variant={block.variant ?? 'info'}
		>
			<RichText text={block.note} />
		</Callout>
	);
};

type GuideSectionsProps = {
	sections: GuideSection[];
	themeSprings: DocsViewProps['themeSprings'];
};

/** Sections written as data, for a page that also has its own markup. */
export const createGuideView = (guide: Guide) => {
	const tocItems = guide.sections.map(({ id, title }) => ({
		href: `#${id}`,
		label: title
	}));

	const GuideView = ({
		currentPageId,
		onNavigate,
		themeSprings,
		tocOpen,
		onTocToggle,
		isMobileOrTablet
	}: DocsViewProps) => (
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
					<h1 id={guide.id} style={h1Style(isMobileOrTablet)}>
						{guide.title}
					</h1>
					<p style={paragraphLargeStyle}>
						<RichText text={guide.intro} />
					</p>
				</animated.div>

				<GuideSections
					sections={guide.sections}
					themeSprings={themeSprings}
				/>

				<DocsNavigation
					currentPageId={currentPageId}
					isMobileOrTablet={isMobileOrTablet}
					onNavigate={onNavigate}
					themeSprings={themeSprings}
				/>
			</div>

			{!isMobileOrTablet && (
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

	return GuideView;
};
export const GuideSections = ({
	sections,
	themeSprings
}: GuideSectionsProps) => (
	<>
		{sections.map((section) => (
			<section key={section.id} style={sectionStyle}>
				<AnchorHeading
					id={section.id}
					level="h2"
					style={gradientHeadingStyle(themeSprings)}
					themeSprings={themeSprings}
				>
					{section.title}
				</AnchorHeading>
				{section.blocks.map((block, index) => (
					<GuideBlockView
						block={block}
						key={`${section.id}-${index}`}
						themeSprings={themeSprings}
					/>
				))}
			</section>
		))}
	</>
);
