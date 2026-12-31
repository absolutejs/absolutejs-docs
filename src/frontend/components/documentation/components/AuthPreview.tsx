import {
	AuthDropdown,
	createPreviewFlow,
	SignIn,
	type AuthProvider
} from '@absolutejs/components/auth/react';
import '@absolutejs/components/auth/styles.css';
import { animated } from '@react-spring/web';
import { CSSProperties, useState } from 'react';
import { ThemeProps } from '../../../../types/springTypes';
import { PrismPlus } from '../../utils/PrismPlus';
import { PreviewChoice, PreviewChoices } from './PreviewChoices';

const shapes: PreviewChoice[] = [
	{ label: 'Dropdown', value: 'dropdown' },
	{ label: 'Form', value: 'form' }
];
const accents: PreviewChoice[] = [
	{ label: 'Indigo', swatch: '#4F46E5', value: '#4F46E5' },
	{ label: 'Green', swatch: '#0B6E4F', value: '#0B6E4F' },
	{ label: 'Plum', swatch: '#A21C5F', value: '#A21C5F' },
	{ label: 'Rust', swatch: '#B4420C', value: '#B4420C' }
];
const corners: PreviewChoice[] = [
	{ label: 'Square', value: '0' },
	{ label: 'Soft', value: '0.5rem' },
	{ label: 'Round', value: '1.25rem' }
];
const [firstAccent] = accents;

const providers: AuthProvider[] = [
	{
		icon: { inked: false, url: '/assets/svg/google-logo.svg' },
		label: 'Google',
		provider: 'google',
		url: ''
	},
	{
		icon: { inked: true, url: '/assets/svg/GitHub_Invertocat_Dark.svg' },
		label: 'GitHub',
		provider: 'github',
		url: ''
	}
];

const siteHeaderStyle: CSSProperties = {
	alignItems: 'center',
	borderBottom: '1px solid rgba(128, 128, 140, 0.25)',
	display: 'flex',
	justifyContent: 'space-between',
	minHeight: '4rem',
	padding: '0.5rem 1.25rem'
};
const siteBodyStyle: CSSProperties = {
	boxSizing: 'border-box',
	display: 'grid',
	minHeight: '34rem',
	padding: '1.5rem 1.25rem',
	placeItems: 'center'
};
const choicesStyle: CSSProperties = {
	display: 'flex',
	flexWrap: 'wrap',
	gap: '1rem 2rem',
	marginBottom: '1rem'
};

export const AuthPreview = ({ themeSprings }: ThemeProps) => {
	const [shape, setShape] = useState('dropdown');
	const [accent, setAccent] = useState(firstAccent?.value ?? '');
	const [corner, setCorner] = useState('0.5rem');
	const [email, setEmail] = useState('');
	const [flow] = useState(() => createPreviewFlow({ providers }, setEmail));
	const user = email === '' ? null : { email };

	return (
		<>
			<div style={choicesStyle}>
				<PreviewChoices
					choices={shapes}
					label="Show"
					onChoose={setShape}
					themeSprings={themeSprings}
					value={shape}
				/>
				<PreviewChoices
					choices={accents}
					label="Color"
					onChoose={setAccent}
					themeSprings={themeSprings}
					value={accent}
				/>
				<PreviewChoices
					choices={corners}
					label="Corners"
					onChoose={setCorner}
					themeSprings={themeSprings}
					value={corner}
				/>
			</div>
			<animated.div
				style={{
					'--abs-auth-accent': accent,
					'--abs-auth-on-accent': '#FFFFFF',
					'--abs-auth-radius': corner,
					background: themeSprings.themeSecondary,
					border: '1px solid rgba(128, 128, 140, 0.35)',
					borderRadius: '0.75rem',
					color: themeSprings.contrastPrimary,
					colorScheme: themeSprings.theme.to((theme) =>
						theme.endsWith('dark') ? 'dark' : 'light'
					),
					marginBottom: '1.5rem'
				}}
			>
				<div style={siteHeaderStyle}>
					<strong>Your site</strong>
					{shape === 'dropdown' || user !== null ? (
						<AuthDropdown
							flow={flow}
							onSignOut={() => setEmail('')}
							user={user}
						/>
					) : null}
				</div>
				<div style={siteBodyStyle}>
					{shape === 'form' && user === null ? (
						<SignIn flow={flow} />
					) : null}
				</div>
			</animated.div>
			<PrismPlus
				codeString={`:root {\n\t--abs-auth-accent: ${accent.toLowerCase()};\n\t--abs-auth-radius: ${corner};\n}`}
				language="css"
				showLineNumbers={false}
				themeSprings={themeSprings}
			/>
		</>
	);
};
