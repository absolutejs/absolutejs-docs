// src/frontend/pages/Documentation.tsx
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
import type { ThemeProps } from '../../types/types';

type DocumentationProps = {
  section: string;
  theme: ThemeMode | undefined;
};

const PAGES: Record<string, ComponentType<ThemeProps>> = {
  overview: Overview,
  sandbox: Sandbox
};

export const Documentation = ({ section, theme }: DocumentationProps) => {
  const { user, handleSignOut } = useAuthStatus();
  const [themeSprings, setTheme] = useTheme(theme); // always returns real springs

  const Page = PAGES[section] ?? Overview;

  return (
    <html lang="en" style={htmlDefault}>
      <Head />
      <animated.body style={bodyDefault(themeSprings)}>
        <Navbar
          setTheme={setTheme}
          themeSprings={themeSprings}
          user={user}
          handleSignOut={handleSignOut}
        />
        <main style={mainDefault}>
          <div style={{ display: 'flex', flex: 1, width: '100%' }}>
            <Sidebar themeSprings={themeSprings} />
            <Page themeSprings={themeSprings} />
          </div>
        </main>
      </animated.body>
    </html>
  );
};
