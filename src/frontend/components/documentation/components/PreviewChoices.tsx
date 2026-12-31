import { animated } from '@react-spring/web';
import { CSSProperties } from 'react';
import { ThemeSprings } from '../../../../types/springTypes';

export type PreviewChoice = { label: string; swatch?: string; value: string };
type PreviewChoicesProps = {
	choices: PreviewChoice[];
	label: string;
	onChoose: (value: string) => void;
	themeSprings: ThemeSprings;
	value: string;
};

const groupStyle: CSSProperties = {
	border: 'none',
	display: 'flex',
	flexWrap: 'wrap',
	gap: '0.4rem',
	margin: 0,
	padding: 0
};
const legendStyle: CSSProperties = {
	fontSize: '0.875rem',
	fontWeight: 600,
	padding: '0 0 0.4rem'
};
const swatchStyle = (color: string): CSSProperties => ({
	background: color,
	borderRadius: '50%',
	height: '0.875rem',
	width: '0.875rem'
});
const choiceStyle = (chosen: boolean): CSSProperties => ({
	alignItems: 'center',
	background: chosen ? 'rgba(99, 102, 241, 0.14)' : 'transparent',
	border: `1px solid ${chosen ? '#6366F1' : 'rgba(128, 128, 140, 0.4)'}`,
	borderRadius: '0.5rem',
	color: 'inherit',
	cursor: 'pointer',
	display: 'inline-flex',
	fontFamily: 'inherit',
	fontSize: '0.875rem',
	gap: '0.45rem',
	padding: '0.3rem 0.7rem'
});

export const PreviewChoices = ({
	choices,
	label,
	onChoose,
	themeSprings,
	value
}: PreviewChoicesProps) => (
	<animated.fieldset
		style={{ ...groupStyle, color: themeSprings.contrastPrimary }}
	>
		<legend style={legendStyle}>{label}</legend>
		{choices.map((choice) => (
			<button
				aria-pressed={choice.value === value}
				key={choice.value}
				onClick={() => onChoose(choice.value)}
				style={choiceStyle(choice.value === value)}
				type="button"
			>
				{choice.swatch ? (
					<span style={swatchStyle(choice.swatch)} />
				) : null}
				{choice.label}
			</button>
		))}
	</animated.fieldset>
);
