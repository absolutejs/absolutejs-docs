import { ReactNode } from 'react';
import { animated } from '@react-spring/web';
import { headingStyle } from '../../styles/styles';
import type { ThemeSprings } from '../../../types/types';

type Props = {
  title: string;
  children: ReactNode;
  themeSprings?: ThemeSprings; // optional to support pages that don't pass it
};

const DEFAULT_THEME: ThemeSprings = {
  theme: 'system:dark',
  themePrimary: '#0b0b0b',
  themeSecondary: '#14141e',
  themeTertiary: '#1e1e2e',
  contrastPrimary: '#ffffff',
  contrastSecondary: '#cbd5e1'
};

export const DocLayout = ({ title, children, themeSprings }: Props) => {
  const ts = themeSprings ?? DEFAULT_THEME;

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '24px 16px', width: '100%' }}>
      <animated.h1
        style={{ ...headingStyle(ts), textAlign: 'center', marginBottom: 20 }}
      >
        {title}
      </animated.h1>
      {children}
    </div>
  );
};