import { animated } from '@react-spring/web';
import type { ComponentType } from 'react';
import { Overview } from '../components/documentation/Overview';
import { Sandbox } from '../components/documentation/Sandbox';
import { Navbar } from '../components/navbar/Navbar';
import { Head } from '../components/page/Head';
import { Sidebar } from '../components/sidebar/Sidebar';
import { useAuthStatus } from '../hooks/useAuthStatus';
import { ThemeMode, useTheme } from '../hooks/useTheme';
import { htmlDefault, bodyDefault, mainDefault } from '../styles/styles';
import type { ThemeProps, ThemeSprings } from '../../types/types';

type DocumentationProps = {
  section: string;
  theme: ThemeMode | undefined;
};

const PAGES: Record<string, ComponentType<ThemeProps>> = {
  overview: Overview,
  sandbox: Sandbox,
};

// fallback so bodyDefault(...) never sees undefined
const DEFAULT_THEME: ThemeSprings = {
  theme: 'system:dark',
  themePrimary: '#0b0b0b',
  themeSecondary: '#14141e',
  themeTertiary: '#1e1e2e',
  contrastPrimary: '#ffffff',
  contrastSecondary: '#cbd5e1',
};

export const Documentation = ({ section, theme }: DocumentationProps) => {
  const { user, handleSignOut } = useAuthStatus();
  const [themeSprings, setTheme] = useTheme(theme);
  const safeTheme = (themeSprings ?? DEFAULT_THEME) as ThemeSprings;

  const Page = PAGES[section] ?? Overview;

  return (
    <html lang="en" style={htmlDefault}>
      <Head />
      <animated.body style={bodyDefault(safeTheme)}>
        <Navbar
          setTheme={setTheme}
          themeSprings={safeTheme}
          user={user}
          handleSignOut={handleSignOut}
        />
        <main style={mainDefault}>
          <div style={{ display: 'flex', flex: 1, width: '100%' }}>
            <Sidebar themeSprings={safeTheme} />
            <Page themeSprings={safeTheme} />
          </div>
        </main>
      </animated.body>
    </html>
  );
};
