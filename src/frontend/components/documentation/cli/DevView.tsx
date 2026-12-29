import { ReactNode } from 'react';
import { animated } from '@react-spring/web';
import { DocsViewProps } from '../../../../types/springTypes';
import { DocsNavigation } from '../DocsNavigation';
import {
	devCommand,
	devOutput,
	devConfigExample,
	devtoolsJsonResponse,
	devtoolsPluginExample
} from '../../../data/documentation/cliDocsCode';
import {
	h1Style,
	listItemStyle,
	listStyle,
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
import { ChecklistRows } from '../../utils/ChecklistRows';
import { DefinitionGrid } from '../../utils/DefinitionGrid';
import { PrismPlus } from '../../utils/PrismPlus';
import { TerminalFrame } from '../../utils/TerminalFrame';
import { MobileTableOfContents } from '../../utils/MobileTableOfContents';
import { TableOfContents, TocItem } from '../../utils/TableOfContents';
import { DevCliOptions } from './DevCliOptions';
import { DevFeaturesList } from './DevFeaturesList';

const tocItems: TocItem[] = [
	{ href: '#usage', label: 'Usage' },
	{ href: '#bun-compatibility', label: 'Bun 1.5 Compatibility' },
	{ href: '#https-in-dev', label: 'HTTPS in Dev' },
	{ href: '#chrome-devtools', label: 'Chrome DevTools' },
	{ href: '#dev-config', label: 'Dev Config' },
	{ href: '#plugin-usage', label: 'Plugin Usage' },
	{ href: '#options', label: 'Options' },
	{ href: '#features', label: 'Features' }
];

type DevListItem = {
	content: ReactNode;
	id: string;
};

type DevSectionListProps = {
	items: DevListItem[];
};

const DevSectionList = ({ items }: DevSectionListProps) => (
	<ul style={listStyle}>
		{items.map((item) => (
			<li key={item.id} style={listItemStyle}>
				{item.content}
			</li>
		))}
	</ul>
);

const chromeDevtoolsSteps: DevListItem[] = [
	{
		content: 'Open Chrome DevTools on a running AbsoluteJS app.',
		id: 'open-devtools'
	},
	{
		content: 'Chrome requests the well-known devtools JSON route.',
		id: 'request-json'
	},
	{
		content: (
			<>
				In <code>Sources -&gt; Workspaces</code>, Chrome offers a{' '}
				<code>Connect</code> action for the project root.
			</>
		),
		id: 'connect-workspace'
	},
	{
		content: (
			<>
				On Windows-hosted Chrome with WSL or Docker Desktop, AbsoluteJS
				rewrites Linux paths to UNC form so the workspace can mount
				correctly.
			</>
		),
		id: 'windows-paths'
	}
];

export const DevView = ({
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
					<h1 id="dev" style={h1Style(isMobileOrTablet)}>
						absolute dev
					</h1>
					<p style={paragraphLargeStyle}>
						Start the development server with hot module replacement
						across all frameworks.
					</p>
				</animated.div>

				<section style={sectionStyle}>
					<AnchorHeading
						id="usage"
						level="h2"
						style={gradientHeadingStyle(themeSprings)}
						themeSprings={themeSprings}
					>
						Usage
					</AnchorHeading>
					<PrismPlus
						codeString={devCommand}
						language="bash"
						showLineNumbers={false}
						themeSprings={themeSprings}
					/>
					<TerminalFrame
						command={devOutput.command}
						output={devOutput.output}
					/>
				</section>

				<section style={sectionStyle}>
					<AnchorHeading
						id="bun-compatibility"
						level="h2"
						style={gradientHeadingStyle(themeSprings)}
						themeSprings={themeSprings}
					>
						Bun 1.5 Compatibility
					</AnchorHeading>
					<p style={paragraphSpacedStyle}>
						When a React edit reloads the page, check{' '}
						<code>bun --revision</code> and{' '}
						<code>absolute bun-patch status</code>. Stock Bun 1.5
						lacks the per-file component registration that Fast
						Refresh uses to preserve state. The CLI can select a
						different Bun build from the one on your shell path.
					</p>
					<p style={paragraphSpacedStyle}>
						If the browser reports that React Refresh is in a
						production bundle, check custom build plugins. On Bun
						1.5, set <code>development: true</code> on the
						development <code>Bun.build</code> call for both client
						code and its shared dependencies. The JSX development
						setting alone does not select the development runtime.
						Keep Fast Refresh disabled in production.
					</p>
					<p style={paragraphSpacedStyle}>
						The AbsoluteJS Bun 1.5 release candidate carries four
						patches. It registers React components for Fast Refresh,
						maps Angular JIT stack traces back to TypeScript, and
						supports worker lockdown. On POSIX systems it also keeps
						file watching responsive when the system clock moves
						backward. Check the installed version before relying on
						these features.
					</p>
				</section>

				<section style={sectionStyle}>
					<AnchorHeading
						id="https-in-dev"
						level="h2"
						style={gradientHeadingStyle(themeSprings)}
						themeSprings={themeSprings}
					>
						HTTPS in Dev
					</AnchorHeading>
					<p style={paragraphSpacedStyle}>
						AbsoluteJS can run the dev server over HTTPS with local
						trusted certificates and HTTP/2 when you enable{' '}
						<code>dev.https</code>.
					</p>
					<ChecklistRows
						items={[
							'Use it to test secure-context browser APIs like service workers, Web Crypto, and geolocation.',
							'It improves production parity and helps catch mixed-content issues earlier.',
							'With mkcert configured, localhost runs without browser certificate warnings.'
						]}
						themeSprings={themeSprings}
						tone="info"
					/>
					<p style={{ ...paragraphSpacedStyle, marginBottom: 0 }}>
						For certificate setup and mkcert prerequisites, see the{' '}
						<code>absolute mkcert</code> documentation.
					</p>
				</section>

				<section style={sectionStyle}>
					<AnchorHeading
						id="chrome-devtools"
						level="h2"
						style={gradientHeadingStyle(themeSprings)}
						themeSprings={themeSprings}
					>
						Chrome DevTools Workspaces
					</AnchorHeading>
					<p style={paragraphSpacedStyle}>
						In development, AbsoluteJS automatically serves
						<code>
							/.well-known/appspecific/com.chrome.devtools.json
						</code>{' '}
						on localhost so Chrome DevTools can detect your project
						and offer a workspace connection.
					</p>
					<p style={paragraphSpacedStyle}>
						This route is dev-only. It is not served in production.
						Chrome uses it to map network files back to your local
						project root and keeps the mapping stable with a
						persisted UUID.
					</p>
					<DevSectionList items={chromeDevtoolsSteps} />
					<p style={{ ...paragraphSpacedStyle, marginTop: '1.5rem' }}>
						Example response:
					</p>
					<PrismPlus
						codeString={devtoolsJsonResponse}
						language="json"
						showLineNumbers={false}
						themeSprings={themeSprings}
					/>
				</section>

				<section style={sectionStyle}>
					<AnchorHeading
						id="dev-config"
						level="h2"
						style={gradientHeadingStyle(themeSprings)}
						themeSprings={themeSprings}
					>
						Dev Config
					</AnchorHeading>
					<p style={paragraphSpacedStyle}>
						AbsoluteJS uses a dedicated <code>dev</code> config
						namespace for development-server-only behavior. Today it
						includes HTTPS and Chrome DevTools workspace settings.
					</p>
					<p style={paragraphSpacedStyle}>
						The DevTools feature works automatically under{' '}
						<code>absolute dev</code>, but you can override its
						behavior with <code>dev.devtools</code>. HTTPS is also
						configured here through <code>dev.https</code>.
					</p>
					<PrismPlus
						codeString={devConfigExample}
						language="typescript"
						showLineNumbers={true}
						themeSprings={themeSprings}
					/>
					<DefinitionGrid
						items={[
							{
								description:
									'enables HTTPS in dev mode and allows the dev server to use local trusted certs and HTTP/2.',
								term: 'https'
							},
							{
								description:
									'overrides the path reported to Chrome DevTools.',
								term: 'projectRoot'
							},
							{
								description:
									'uses a fixed workspace UUID instead of generating one.',
								term: 'uuid'
							},
							{
								description:
									'changes where the generated UUID is persisted between dev restarts.',
								term: 'uuidCachePath'
							},
							{
								description:
									'rewrites Linux paths to UNC form for Chrome on Windows in WSL or Docker Desktop environments.',
								term: 'normalizeForWindowsContainer'
							}
						]}
						themeSprings={themeSprings}
					/>
				</section>

				<section style={sectionStyle}>
					<AnchorHeading
						id="plugin-usage"
						level="h2"
						style={gradientHeadingStyle(themeSprings)}
						themeSprings={themeSprings}
					>
						Plugin Usage
					</AnchorHeading>
					<p style={paragraphSpacedStyle}>
						If you are composing a custom Elysia server instead of
						relying on the built-in dev pipeline, AbsoluteJS also
						exposes the feature as a public plugin.
					</p>
					<PrismPlus
						codeString={devtoolsPluginExample}
						language="typescript"
						showLineNumbers={true}
						themeSprings={themeSprings}
					/>
					<p style={{ ...paragraphSpacedStyle, marginBottom: 0 }}>
						Use the plugin when you want the same Chrome DevTools
						workspace behavior in a custom server setup without
						depending on <code>prepare()</code> internals.
					</p>
				</section>

				<section style={sectionStyle}>
					<AnchorHeading
						id="options"
						level="h2"
						style={gradientHeadingStyle(themeSprings)}
						themeSprings={themeSprings}
					>
						Options
					</AnchorHeading>
					<DevCliOptions themeSprings={themeSprings} />
				</section>

				<section style={sectionStyle}>
					<AnchorHeading
						id="features"
						level="h2"
						style={gradientHeadingStyle(themeSprings)}
						themeSprings={themeSprings}
					>
						Features
					</AnchorHeading>
					<DevFeaturesList themeSprings={themeSprings} />
				</section>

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
