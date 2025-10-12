import type { ReactNode } from 'react';

export const DocLayout = ({ title, children }: { title: string; children: ReactNode }) => (
  <div style={{ display: 'flex', flex: 1, flexDirection: 'column', padding: '1rem 2rem' }}>
    <h1>{title}</h1>
    {children}
  </div>
);
