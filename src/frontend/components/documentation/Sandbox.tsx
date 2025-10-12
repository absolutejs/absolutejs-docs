// src/frontend/components/documentation/Sandbox.tsx
import { DocLayout } from './DocLayout';
import { animated } from '@react-spring/web';
import { PrismPlus } from '../utils/PrismPlus';
import { ThemeProps, ThemeSprings } from '../../../types/types';

// ---- Safe default to avoid undefined theme during first render ----
const DEFAULT_THEME: ThemeSprings = {
  theme: 'system:dark',
  themePrimary: '#0b0b0b',     // page background
  themeSecondary: '#14141e',   // heavy card bg
  themeTertiary: '#1e1e2e',    // lighter navy panel bg
  contrastPrimary: '#ffffff',  // primary text
  contrastSecondary: '#cbd5e1' // secondary text
};

const color = (v: string | undefined, fb: string) => v ?? fb;

type Section = {
  title: string;
  body?: React.ReactNode;
  code?: { language: 'bash' | 'ts' | 'tsx' | 'json' | 'yaml'; text: string };
};

// list spacing helpers
const listWrap: React.CSSProperties = { margin: 0, paddingLeft: 20, lineHeight: 1.5 };
const liTight: React.CSSProperties = { marginBottom: 6 };

const sections: Section[] = [
  {
    title: 'Workflow',
    body: (
      <ul style={listWrap}>
        <li style={liTight}><code>main</code> is protected. PR review and CI required.</li>
        <li style={liTight}>Work only in your <code>*-doc</code> branch. One section per branch.</li>
        <li>Open PR to <code>main</code> only when the page builds clean.</li>
      </ul>
    )
  },
  {
    title: 'Dev startup',
    code: {
      language: 'bash',
      text: `git checkout -b <section>-doc
pnpm i
PORT=3001 pnpm dev   # runs website app (Bun/Elysia) on 3001`
    }
  },
  {
    title: 'Add your docs page (component)',
    code: {
      language: 'tsx',
      text: `// src/frontend/components/documentation/Auth.tsx
import { DocLayout } from './DocLayout';
export const Auth = () => (
  <DocLayout title="Auth">
    <p>absoluteAuthConfig and providersConfiguration patterns.</p>
  </DocLayout>
);`
    }
  },
  {
    title: 'Register page and render by section',
    code: {
      language: 'tsx',
      text: `// src/frontend/pages/Documentation.tsx (excerpt)
import { Overview } from '../components/documentation/Overview';
import { Sandbox } from '../components/documentation/Sandbox';
import { Auth } from '../components/documentation/Auth';

const PAGES: Record<string, React.ComponentType> = {
  overview: Overview,
  sandbox: Sandbox,
  auth: Auth, // ← add your page
};

// later in JSX
const Page = PAGES[section] ?? Overview;
<Page />`
    }
  },
  {
    title: 'Add sidebar link',
    code: {
      language: 'ts',
      text: `// src/frontend/components/data/sidebarData.ts
export const sidebarData = [
  { href: '/documentation', label: 'Overview' },
  { href: '/documentation/sandbox', label: 'Sandbox' },
  { href: '/documentation/auth', label: 'Auth' }, // ← add your page
];`
    }
  },
  {
    title: 'URL → page wiring (already implemented)',
    code: {
      language: 'ts',
      text: `// src/backend/server.ts (present)
.get('/documentation/:section?', ({ params: { section }, cookie: { theme } }) =>
  handleReactPageRequest(Documentation, documentationIndex, {
    section: section ?? 'overview',
    theme: theme?.value
  })
)`
    }
  },
  {
    title: 'Authoring rules',
    body: (
      <ul style={listWrap}>
        <li style={liTight}>Use <code>DocLayout</code> for all pages.</li>
        <li style={liTight}>No layout edits outside your page. Sidebar fixed width 240px.</li>
        <li>Keep content concise. One concept per page. Use normal anchors.</li>
      </ul>
    )
  },
  {
    title: 'Docusaurus + Twoslash (optional)',
    body: <p>Run separately. Do not block the website app.</p>,
    code: {
      language: 'bash',
      text: `pnpm docusaurus start --port 3000

# docs/absolutejs/*.mdx
\`\`\`ts twoslash
type Cfg = { port: number; secure?: boolean }
const cfg: Cfg = { port: 3000 }
//        ^?
\`\`\`

# install
pnpm add -D shiki @shikijs/twoslash remark-shiki-twoslash

# docusaurus.config.ts
import remarkShikiTwoslash from 'remark-shiki-twoslash';
export default {
  markdown: {
    remarkPlugins: [[remarkShikiTwoslash, {
      themes: { light: 'github-light', dark: 'github-dark' },
      defaultCompilerOptions: { strict: true, target: 'ES2022', jsx: 'react-jsx' }
    }]]
  }
};`
    }
  },
  {
    title: 'TypeDoc (API reference)',
    code: {
      language: 'bash',
      text: `pnpm add -D typedoc typedoc-plugin-markdown docusaurus-plugin-typedoc

# typedoc.base.json
{ "entryPoints": ["../packages/absolutejs/src/index.ts"],
  "out": "docs/absolutejs/api-reference",
  "plugin": ["typedoc-plugin-markdown"],
  "readme": "none" }

# docusaurus.config.ts
plugins: [['docusaurus-plugin-typedoc',{
  tsconfig: '../packages/absolutejs/tsconfig.json',
  typedocOptions: require('./typedoc.base.json')
}]]

# generate when API changes
pnpm typedoc`
    }
  },
  {
    title: 'Build check before PR',
    code: { language: 'bash', text: `pnpm build` }
  },
  {
    title: 'PR checklist',
    body: (
      <ul style={listWrap}>
        <li style={liTight}>New page under <code>components/documentation</code>.</li>
        <li style={liTight}>Registered in <code>PAGES</code> and linked in <code>sidebarData</code>.</li>
        <li style={liTight}>No broken links. No layout regressions.</li>
        <li><code>pnpm build</code> passes.</li>
        <li>If API changed, ran <code>pnpm typedoc</code> in the Docusaurus repo.</li>
      </ul>
    )
  },
  {
    title: 'Minimal CI (docs build)',
    code: {
      language: 'yaml',
      text: `.github/workflows/docs.yml
on: [pull_request]
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v2
        with: { version: 9 }
      - uses: actions/setup-node@v4
        with: { node-version: 20, cache: 'pnpm' }
      - run: pnpm i
      - run: pnpm build`
    }
  },
  {
    title: 'Commit and push',
    code: {
      language: 'bash',
      text: `git add -A
git commit -m "docs(<section>): add <page> and sidebar link"
git push -u origin <section>-doc
# open PR to main`
    }
  }
];

export const Sandbox = ({ themeSprings }: ThemeProps) => {
  const ts = themeSprings ?? DEFAULT_THEME;

  // page + card palette per your color system
  const pageBg = color(ts.themePrimary, '#0b0b0b');
  const cardBg = color(ts.themeTertiary, '#1e1e2e'); // lighter navy for panels
  const text = color(ts.contrastPrimary, '#ffffff');
  const subtext = color(ts.contrastSecondary, '#cbd5e1');

  const sectionGap = 20;

  const cardStyle = (i: number): React.CSSProperties => ({
    background: cardBg,
    color: text,
    padding: 20,
    borderRadius: 12,
    boxShadow: '0 10px 24px rgba(0,0,0,0.25)',
    border: '1px solid rgba(255,255,255,0.06)',
    marginTop: i === 0 ? 0 : sectionGap
  });

  const h2Style: React.CSSProperties = {
    fontSize: 20,
    margin: 0,
    marginBottom: 12,
    color: text,
    textAlign: 'left'
  };

  const bodyWrap: React.CSSProperties = {
    marginBottom: 12,
    color: subtext,
    fontSize: 16,
    lineHeight: 1.5,
    textAlign: 'left'
  };

  const pageIntro: React.CSSProperties = {
    color: subtext,
    marginBottom: sectionGap,
    textAlign: 'center',
    fontSize: 18
  };

  return (
    <DocLayout title="Docs Sandbox • Contributor Brief" themeSprings={ts}>
      <div style={{ background: pageBg }}>
        <p style={pageIntro}>
          Single workflow for AbsoluteJS docs. One section per branch. PRs gated by CI.
        </p>

        {sections.map((s, i) => (
          <animated.article key={s.title} style={cardStyle(i)}>
            <h2 style={h2Style}>{s.title}</h2>
            {s.body && <div style={bodyWrap}>{s.body}</div>}
            {s.code && (
              <PrismPlus
                themeSprings={ts}
                codeString={s.code.text}
                language={s.code.language}
              />
            )}
          </animated.article>
        ))}
      </div>
    </DocLayout>
  );
};
