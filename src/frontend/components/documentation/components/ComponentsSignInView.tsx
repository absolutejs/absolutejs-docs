import { animated } from '@react-spring/web';
import { DocsViewProps } from '../../../../types/springTypes';
import {
	authCopyCommands,
	authCopyNames,
	authDropdownUse,
	authFormUse,
	authFrameworkNames,
	authInstall
} from '../../../data/documentation/authComponentsDocsCode';
import {
	h1Style,
	paragraphLargeStyle,
	paragraphSpacedStyle
} from '../../../styles/docsStyles';
import { heroGradientStyle } from '../../../styles/gradientStyles';
import { PrismPlus } from '../../utils/PrismPlus';
import { TocItem } from '../../utils/TableOfContents';
import { DocsNavigation } from '../DocsNavigation';
import { DocumentationViewLayout } from '../DocumentationViewLayout';
import { AuthPreview } from './AuthPreview';
import { DocsSection } from './DocsSection';

const tocItems: TocItem[] = [
	{ href: '#try', label: 'Try it' },
	{ href: '#before', label: 'Before you start' },
	{ href: '#dropdown', label: 'In your header' },
	{ href: '#form', label: 'The form on its own' },
	{ href: '#copy', label: 'Copy into your project' },
	{ href: '#leaves', label: 'What opens another page' }
];

export const ComponentsSignInView = ({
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
			<h1 id="components-sign-in" style={h1Style(isMobileOrTablet)}>
				Sign-in
			</h1>
			<p style={paragraphLargeStyle}>
				Sign in, create an account, reset a password and a user menu,
				inside your own pages instead of on a separate one.
			</p>
		</animated.div>

		<DocsSection id="try" themeSprings={themeSprings} title="Try it">
			<p style={paragraphSpacedStyle}>
				This is the real component with nothing behind it. Type
				anything: it goes nowhere.
			</p>
			<AuthPreview themeSprings={themeSprings} />
		</DocsSection>

		<DocsSection
			id="before"
			themeSprings={themeSprings}
			title="Before you start"
		>
			<p style={paragraphSpacedStyle}>
				The components are for apps that use hosted sign-in from{' '}
				<a href="https://absoluteauth.com">absoluteauth.com</a>. If a
				plain link to <code>/oauth2/absolutejs/authorization</code>{' '}
				already signs people in, nothing on your server changes.{' '}
				<a href="https://absoluteauth.com/docs">Set that up first</a> if
				it does not.
			</p>
			<p style={paragraphSpacedStyle}>
				They work on the addresses your app returns to after a sign-in.
				On any other address people get a button to the hosted page.
			</p>
		</DocsSection>

		<DocsSection
			id="dropdown"
			themeSprings={themeSprings}
			title="In your header"
		>
			<PrismPlus
				codeString={authInstall}
				language="bash"
				showLineNumbers={false}
				themeSprings={themeSprings}
			/>
			<p style={paragraphSpacedStyle}>
				<code>user</code> is whoever your app says is signed in, or{' '}
				<code>null</code> for nobody. While you do not know yet, leave
				it <code>undefined</code> and nothing shows.
			</p>
			<PrismPlus
				codeString={authDropdownUse}
				options={authFrameworkNames}
				themeSprings={themeSprings}
			/>
			<p style={paragraphSpacedStyle}>
				For HTML, serve <code>dist/auth/elements.js</code> and{' '}
				<code>dist/auth/styles.css</code> from the package. There is
				nothing to build. <code>sign-out-url</code> is sent a{' '}
				<code>DELETE</code>.
			</p>
		</DocsSection>

		<DocsSection
			id="form"
			themeSprings={themeSprings}
			title="The form on its own"
		>
			<p style={paragraphSpacedStyle}>
				For a page of its own. <code>SignIn</code>, <code>SignUp</code>{' '}
				and <code>ForgotPassword</code> lead to each other, so one of
				them is enough.
			</p>
			<PrismPlus
				codeString={authFormUse}
				options={authFrameworkNames}
				themeSprings={themeSprings}
			/>
		</DocsSection>

		<DocsSection
			id="copy"
			themeSprings={themeSprings}
			title="Copy into your project"
		>
			<p style={paragraphSpacedStyle}>
				With shadcn, this adds the dropdown and the form, built from
				your own parts. End the name in <code>auth-form</code> for the
				form alone.
			</p>
			<PrismPlus
				codeString={authCopyCommands}
				language="bash"
				options={authCopyNames}
				showLineNumbers={false}
				themeSprings={themeSprings}
			/>
		</DocsSection>

		<DocsSection
			id="leaves"
			themeSprings={themeSprings}
			title="What opens another page"
		>
			<p style={paragraphSpacedStyle}>
				Google and the other providers, a company&apos;s own sign-in,
				and passkeys. They all come back to your app.
			</p>
		</DocsSection>

		<DocsNavigation
			currentPageId={currentPageId}
			isMobileOrTablet={isMobileOrTablet}
			onNavigate={onNavigate}
			themeSprings={themeSprings}
		/>
	</DocumentationViewLayout>
);
