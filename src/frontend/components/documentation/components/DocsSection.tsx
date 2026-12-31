import { ReactNode } from 'react';
import { ThemeProps } from '../../../../types/springTypes';
import { sectionStyle } from '../../../styles/docsStyles';
import { gradientHeadingStyle } from '../../../styles/gradientStyles';
import { AnchorHeading } from '../../utils/AnchorHeading';

type DocsSectionProps = ThemeProps & {
	children: ReactNode;
	id: string;
	title: string;
};

export const DocsSection = ({
	children,
	id,
	themeSprings,
	title
}: DocsSectionProps) => (
	<section style={sectionStyle}>
		<AnchorHeading
			id={id}
			level="h2"
			style={gradientHeadingStyle(themeSprings)}
			themeSprings={themeSprings}
		>
			{title}
		</AnchorHeading>
		{children}
	</section>
);
