# AI Systems Engineering Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build and verify Sofyan Eka Febriyanto's bilingual (EN/ID) AI Systems Engineering portfolio website in `/home/sofyan/Documents/project/portofolio-ai` with interactive topology, asymmetric spotlight, filterable systems ledger, and deep-linked architecture dossier drawer.

**Architecture:** Static Vite + React + TypeScript application backed by typed bilingual project data (`src/data/projects.ts`, `src/data/i18n.ts`), three-layer semantic CSS tokens (`src/styles/tokens.css`, `base.css`, `layout.css`), and URL-hash/localStorage hooks (`useLocale`, `useDossierHash`) driving accessible, mobile-first components (`Header`, `Hero`, `EcosystemTopology`, `FlagshipSpotlight`, `SystemsLedger`, `DossierDrawer`, `ArchitectureDiagram`, `CapabilitiesSection`, `InvalidDossierNotice`, `Footer`). Self-hosted fonts (`@fontsource/ibm-plex-sans`, `@fontsource/jetbrains-mono`) eliminate external render-blocking requests and layout shift.

**Tech Stack:** Node 22 / Vite 6 / React 19 / TypeScript 5 / `@fontsource/ibm-plex-sans` / `@fontsource/jetbrains-mono` / Vitest + React Testing Library + jsdom / Playwright (Python Chromium QA).

**Spec:** `docs/superpowers/specs/2026-12-04-ai-portfolio-design.md`

## Global Constraints

- Vite static build with `base: './'` so `dist/` works on both root domains and GitHub Pages subpaths.
- Zero external font or third-party script requests in `index.html`; self-host `IBM Plex Sans` (400, 500, 600, 700) and `JetBrains Mono` (400, 500, 600) via `@fontsource`.
- Verified WCAG AA palette (`src/styles/tokens.css`): `--bg: #0B0F14`, `--surface: #121820`, `--surface-2: #18202B`, `--border: #26303D`, `--border-strong: #5A697B`, `--border-surface: #657589`, `--text: #E6EDF3`, `--text-muted: #919CA8`, `--gold: #E8B84B`, `--gold-dim: #B78A1F`, `--ok: #3FB950`, `--info: #79C0FF`.
- Design Read: `ENERGY 2 / RHYTHM 3 / MOTION 2` (asymmetric section composition, zero uniform template grids, zero fake terminals).
- Copywriting (`antislop-copywriting`): zero em dashes (`—`) anywhere in UI copy, zero banned buzzwords (`ai-powered`, `revolutionary`, `seamless`, `cutting-edge`, `next-generation`, `unlock`, `elevate`, `game-changer`, `revolusioner`, `terdepan`, `tanpa batas`), zero generic CTAs (`Get Started`, `Learn More`, `Try Now`, `Explore`, `Discover`), zero fabricated metrics or testimonials.
- Motion (`emil-design-eng`): `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`, `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)`, `--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1)`, durations 120ms to 260ms, animate only `transform`, `opacity`, `clip-path`, and `filter`; zero `transition: all`; zero `scale(0)`; zero `ease-in`; zero looping/pulsing animations; tactile `:active { transform: scale(0.97); }`; hover gated with `@media (hover: hover) and (pointer: fine)`; `@media (prefers-reduced-motion: reduce)` fallback.
- Accessibility (`antislop-human`): pointer cursor base layer (R-39), `:focus-visible` outline `2px solid var(--gold)` with `2px` offset (R-32), native `<button>` and `<a href>` controls only (zero clickable `<div>`/`<span>`), skip link, landmarks (`header`, `nav`, `main`, `footer`), single `<h1>`, ARIA `role="tablist"` with arrow keys, dialog focus trap + `Escape` + focus restore, `aria-live="polite"`.
- Mobile (`antislop-layoutmobile`): 3 responsive states (`<640px`, `640px-1023px`, `>=1024px`), fluid `clamp()` typography, `>=44x44px` tap targets with `>=8px` spacing, labeled `"Menu"` button on mobile, zero horizontal overflow (`scrollWidth <= innerWidth`) and zero clipping at 200% zoom.
- Curated Catalog (8 verified projects): `Agents` = 3 (`kantor-ai`, `otnay-agent`, `obsidian-vault`), `Voice & Media` = 2 (`noir-app`, `noirstudio-content-engine`), `ML & Infra` = 3 (`trading-ai`, `noirskala`, `collab-ollama`). Honest fork attribution (`Fork, Brand Adaptation & ID/EN Localization (upstream ARTEX)`) for `noirskala`; honest private local prototype status (`isLocalOnly: true`) for `trading-ai` and `collab-ollama`.

---

## File Structure

- `.gitignore` — Ignores `node_modules/`, `dist/`, `.vite/`, coverage artifacts.
- `package.json` — Dependencies, React 19, Vite 6, TypeScript, `@fontsource` fonts, Vitest, Testing Library.
- `tsconfig.json` — Strict TypeScript config for React JSX and Vitest globals.
- `vite.config.ts` — Vite React config with `base: './'`.
- `vitest.config.ts` — Vitest jsdom environment and `src/test-setup.ts`.
- `index.html` — Static document shell (`lang="en"`, dark background `#0B0F14`, zero external scripts).
- `src/test-setup.ts` — Imports `@testing-library/jest-dom/vitest`.
- `src/styles/tokens.css` — 3-layer CSS custom properties (primitives, semantic, component, motion, radii, spacing).
- `src/styles/base.css` — Reset, self-hosted font declarations, pointer cursor base layer, `:focus-visible`, skip link, fluid typography, tactile button rules, reduced motion.
- `src/styles/layout.css` — 3-breakpoint responsive layout styles for every section and drawer.
- `src/main.tsx` — Entry point importing `@fontsource` faces, stylesheets, and mounting `App`.
- `src/data/types.ts` — Shared TypeScript interfaces for projects, architecture graphs, capabilities, and i18n.
- `src/data/projects.ts` — Verified bilingual data and architecture graphs for all 8 AI projects + 4 capability pillars.
- `src/data/i18n.ts` — Complete EN and ID UI chrome strings, ARIA labels, empty/error states, and footer copy.
- `src/hooks/useLocale.ts` — Language state (`en`/`id`), `localStorage` persistence, `<html lang>` & `<title>` sync, crossfade transition state.
- `src/hooks/useDossierHash.ts` — Bidirectional `#project/<slug>` hash sync and invalid slug detection.
- `src/components/Header.tsx` — Sticky hairline header, `EN | ID` switch, availability indicator, labeled mobile `"Menu"` drawer.
- `src/components/EcosystemTopology.tsx` — Interactive SVG hub-and-cluster diagram connecting `NOIR ECOSYSTEM` to 8 keyboard-focusable project nodes.
- `src/components/Hero.tsx` — Asymmetric hero section pairing `<h1>` positioning and CTAs with `EcosystemTopology`.
- `src/components/InvalidDossierNotice.tsx` — Dismissible `role="alert"` recovery banner for unknown `#project/<slug>` hashes.
- `src/components/FlagshipSpotlight.tsx` — Asymmetric `RHYTHM 3` lead (`kantor-ai` + schematic) and 2 stacked companions (`noir-app`, `noirstudio-content-engine`).
- `src/components/SystemsLedger.tsx` — ARIA `tablist` domain filters with `clip-path` active tab highlight, visible-labeled search, ranked `01`–`08` rows, `aria-live` count, and empty state with `"Reset Filters"`.
- `src/components/ArchitectureDiagram.tsx` — Responsive SVG flow diagram rendered from each project's typed `ArchitectureGraph`.
- `src/components/DossierDrawer.tsx` — Focus-trapped slide-in right drawer / mobile bottom sheet with `Escape` close, focus restoration, Prev/Next navigation, `"Copy Dossier Link"`, and verifiable project links.
- `src/components/CapabilitiesSection.tsx` — 2-column engineering discipline matrix linked directly to project dossiers.
- `src/components/Footer.tsx` — Asymmetric 2-part closing band with verified GitHub, `sefy.my.id`, `tim.sefy.my.id`, and `@fya.n9` links.
- `src/App.tsx` — Top-level shell coordinating hooks, focus opener tracking, skip link, and landmarks.
- `src/__tests__/copy-hygiene.test.ts` — Automated guard verifying 8 projects, domain counts, zero em dashes, zero buzzwords, graph integrity, honest fork/local markers, and EN/ID key parity.
- `src/__tests__/hooks.test.tsx` — Unit tests for `useLocale` and `useDossierHash`.
- `src/__tests__/hero-header.test.tsx` — Unit/component tests for `Header`, `Hero`, `EcosystemTopology`, and `InvalidDossierNotice`.
- `src/__tests__/ledger-spotlight.test.tsx` — Unit/component tests for `FlagshipSpotlight` and `SystemsLedger` (ARIA tabs, arrow keys, search, empty state + reset).
- `src/__tests__/app.test.tsx` — Full end-to-end integration tests for `App` including `DossierDrawer` focus trap, `Escape` focus restore, Prev/Next, clipboard copy, capabilities, and invalid hash error state.

---

### Task 1: Project Scaffold, Tooling, Bundled Fonts & 3-Layer CSS Design Tokens

**Files:**
- Create: `.gitignore`
- Create: `package.json`
- Create: `tsconfig.json`
- Create: `vite.config.ts`
- Create: `vitest.config.ts`
- Create: `index.html`
- Create: `src/test-setup.ts`
- Create: `src/styles/tokens.css`
- Create: `src/styles/base.css`
- Create: `src/styles/layout.css`
- Create: `src/App.tsx` (minimal scaffold shell, replaced in Task 6)
- Create: `src/main.tsx`

**Interfaces:**
- Consumes: `@fontsource/ibm-plex-sans` (400/500/600/700), `@fontsource/jetbrains-mono` (400/500/600).
- Produces: Complete Vite/Vitest/TypeScript toolchain and CSS custom properties (`--bg`, `--surface`, `--surface-2`, `--border`, `--border-strong`, `--border-surface`, `--text`, `--text-muted`, `--gold`, `--gold-dim`, `--ok`, `--info`, `--ease-out`, `--ease-in-out`, `--ease-drawer`) plus layout classes used by Tasks 4–6.

- [ ] **Step 1: Create `.gitignore`, `package.json`, `tsconfig.json`, `vite.config.ts`, `vitest.config.ts`, `index.html`, and `src/test-setup.ts`**

Create `.gitignore`:
```gitignore
node_modules
dist
.vite
coverage
*.local
```

Create `package.json`:
```json
{
  "name": "portofolio-ai",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc --noEmit && vite build",
    "preview": "vite preview",
    "test": "vitest run",
    "typecheck": "tsc --noEmit"
  },
  "dependencies": {
    "@fontsource/ibm-plex-sans": "^5.2.5",
    "@fontsource/jetbrains-mono": "^5.2.5",
    "react": "^19.0.0",
    "react-dom": "^19.0.0"
  },
  "devDependencies": {
    "@testing-library/jest-dom": "^6.6.3",
    "@testing-library/react": "^16.2.0",
    "@testing-library/user-event": "^14.6.1",
    "@types/react": "^19.0.10",
    "@types/react-dom": "^19.0.4",
    "@vitejs/plugin-react": "^4.3.4",
    "jsdom": "^26.0.0",
    "typescript": "^5.7.3",
    "vite": "^6.1.0",
    "vitest": "^3.0.5"
  }
}
```

Create `tsconfig.json`:
```json
{
  "compilerOptions": {
    "target": "ES2022",
    "useDefineForClassFields": true,
    "lib": ["ES2022", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "types": ["vitest/globals", "@testing-library/jest-dom/vitest"]
  },
  "include": ["src"]
}
```

Create `vite.config.ts`:
```ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: './',
  plugins: [react()],
});
```

Create `vitest.config.ts`:
```ts
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test-setup.ts'],
  },
});
```

Create `index.html`:
```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta
      name="description"
      content="Sofyan Eka Febriyanto: AI systems engineering portfolio covering multi-agent orchestration, voice runtimes, code-first media pipelines, and applied ML."
    />
    <title>Sofyan Eka Febriyanto | AI Systems Engineering</title>
  </head>
  <body style="background-color: #0b0f14; color: #e6edf3;">
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

Create `src/test-setup.ts`:
```ts
import '@testing-library/jest-dom/vitest';
```

- [ ] **Step 2: Create 3-layer CSS tokens (`src/styles/tokens.css`), base rules (`src/styles/base.css`), and responsive layout styles (`src/styles/layout.css`)**

Create `src/styles/tokens.css`:
```css
:root {
  /* 1. Primitive Tokens */
  --raw-obsidian-950: #0b0f14;
  --raw-obsidian-900: #121820;
  --raw-obsidian-850: #18202b;
  --raw-slate-800: #26303d;
  --raw-slate-600: #5a697b;
  --raw-slate-550: #657589;
  --raw-slate-300: #919ca8;
  --raw-ink-100: #e6edf3;
  --raw-gold-400: #e8b84b;
  --raw-gold-600: #b78a1f;
  --raw-emerald-400: #3fb950;
  --raw-sky-300: #79c0ff;

  /* 2. Semantic Tokens (WCAG AA Verified) */
  --bg: var(--raw-obsidian-950);
  --surface: var(--raw-obsidian-900);
  --surface-2: var(--raw-obsidian-850);
  --border: var(--raw-slate-800);
  --border-strong: var(--raw-slate-600);
  --border-surface: var(--raw-slate-550);
  --text: var(--raw-ink-100);
  --text-muted: var(--raw-slate-300);
  --gold: var(--raw-gold-400);
  --gold-dim: var(--raw-gold-600);
  --ok: var(--raw-emerald-400);
  --info: var(--raw-sky-300);
  --scrim: rgba(6, 9, 13, 0.76);

  /* Typography */
  --font-sans: 'IBM Plex Sans', system-ui, -apple-system, BlinkMacSystemFont, sans-serif;
  --font-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;

  --text-display: clamp(2.125rem, 1.5rem + 2.6vw, 3.625rem);
  --text-h2: clamp(1.5rem, 1.25rem + 1.1vw, 2.125rem);
  --text-h3: clamp(1.125rem, 1.05rem + 0.35vw, 1.375rem);
  --text-body: clamp(0.95rem, 0.92rem + 0.15vw, 1.05rem);
  --text-meta: 0.8125rem;

  /* Spacing Scale */
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 24px;
  --space-6: 32px;
  --space-7: 48px;
  --space-8: 72px;

  /* Radii (deliberate hierarchy, zero pill-everywhere) */
  --radius-sm: 4px;
  --radius-md: 6px;
  --radius-lg: 8px;
  --radius-drawer: 10px;

  /* Motion (emil-design-eng curves) */
  --ease-out: cubic-bezier(0.23, 1, 0.32, 1);
  --ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);
  --ease-drawer: cubic-bezier(0.32, 0.72, 0, 1);
  --dur-press: 120ms;
  --dur-ui: 180ms;
  --dur-drawer-enter: 260ms;
  --dur-drawer-exit: 200ms;

  /* 3. Component Tokens */
  --container-max: 1180px;
  --header-height: 68px;
  --drawer-width: 680px;
}
```

Create `src/styles/base.css`:
```css
*,
*::before,
*::after {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
  color-scheme: dark;
}

body {
  margin: 0;
  background-color: var(--bg);
  color: var(--text);
  font-family: var(--font-sans);
  font-size: var(--text-body);
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
  overflow-x: clip;
}

/* Pointer cursor base layer (antislop R-39) */
a[href],
button,
summary,
select,
label[for],
label:has(> input[type='checkbox'], > input[type='radio']),
[role='button'],
[role='link'],
[role='tab'],
[role='menuitem'],
[role='option'],
[role='switch'],
input[type='checkbox'],
input[type='radio'],
input[type='file'],
input[type='submit'],
input[type='button'],
input[type='reset'] {
  cursor: pointer;
}

:disabled,
[aria-disabled='true'] {
  cursor: not-allowed;
  opacity: 0.55;
}

/* Keyboard focus indicator (antislop R-32: >= 3:1 contrast) */
:focus-visible {
  outline: 2px solid var(--gold);
  outline-offset: 2px;
}

/* Skip link */
.skip-link {
  position: absolute;
  top: -64px;
  left: var(--space-4);
  z-index: 200;
  padding: 10px 16px;
  min-height: 44px;
  display: inline-flex;
  align-items: center;
  background: var(--gold);
  color: var(--bg);
  font-weight: 600;
  text-decoration: none;
  border-radius: var(--radius-md);
  transition: transform var(--dur-ui) var(--ease-out);
}

.skip-link:focus {
  top: var(--space-3);
}

h1,
h2,
h3,
h4,
p,
ul,
ol,
dl,
dd {
  margin: 0;
}

ul,
ol {
  padding: 0;
  list-style: none;
}

img,
svg {
  display: block;
  max-width: 100%;
}

button,
input {
  font: inherit;
  color: inherit;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.mono {
  font-family: var(--font-mono);
  font-variant-numeric: tabular-nums;
}

/* Tactile press feedback (emil-design-eng) */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  min-height: 44px;
  padding: 10px 18px;
  border-radius: var(--radius-md);
  border: 1px solid var(--border-strong);
  background-color: var(--surface);
  color: var(--text);
  font-weight: 500;
  font-size: 0.9375rem;
  text-decoration: none;
  transition:
    transform var(--dur-press) var(--ease-out),
    background-color var(--dur-ui) var(--ease-out),
    border-color var(--dur-ui) var(--ease-out),
    color var(--dur-ui) var(--ease-out);
}

.btn:active:not(:disabled) {
  transform: scale(0.97);
}

.btn-primary {
  background-color: var(--gold);
  border-color: var(--gold);
  color: var(--bg);
  font-weight: 600;
}

.btn-ghost {
  background-color: transparent;
  border-color: var(--border-strong);
  color: var(--text);
}

.btn-surface {
  background-color: var(--surface-2);
  border-color: var(--border-surface);
  color: var(--text);
}

@media (hover: hover) and (pointer: fine) {
  .btn:hover:not(:disabled) {
    border-color: var(--gold);
  }
  .btn-primary:hover:not(:disabled) {
    background-color: #f0c766;
    border-color: #f0c766;
  }
  .btn-ghost:hover:not(:disabled),
  .btn-surface:hover:not(:disabled) {
    background-color: var(--surface-2);
  }
}

/* Language switch copy crossfade (emil-design-eng) */
.copy-region {
  transition: opacity 150ms var(--ease-out), filter 150ms var(--ease-out);
}

.copy-region[data-transitioning='true'] {
  opacity: 0.72;
  filter: blur(2px);
}

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 150ms !important;
  }
  .btn:active:not(:disabled) {
    transform: none;
  }
  .copy-region[data-transitioning='true'] {
    filter: none;
  }
}
```

Create `src/styles/layout.css`:
```css
.container {
  width: 100%;
  max-width: var(--container-max);
  margin-inline: auto;
  padding-inline: var(--space-4);
}

/* Header */
.site-header {
  position: sticky;
  top: 0;
  z-index: 60;
  background-color: var(--surface);
  border-bottom: 1px solid var(--border);
}

.header-inner {
  min-height: var(--header-height);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
}

.brand-mark {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding-inline: 2px;
  color: var(--text);
  text-decoration: none;
  font-family: var(--font-mono);
  font-size: 0.9375rem;
  font-weight: 600;
  letter-spacing: 0.02em;
}

.brand-accent {
  color: var(--gold);
}

.header-desktop-nav {
  display: none;
  align-items: center;
  gap: var(--space-5);
}

.nav-link {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  color: var(--text-muted);
  text-decoration: none;
  font-size: 0.9375rem;
  font-weight: 500;
  transition: color var(--dur-ui) var(--ease-out);
}

@media (hover: hover) and (pointer: fine) {
  .nav-link:hover {
    color: var(--text);
  }
}

.header-actions {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}

.availability-chip {
  display: none;
  align-items: center;
  gap: 8px;
  padding: 6px 10px;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  background-color: var(--bg);
  color: var(--text-muted);
  font-family: var(--font-mono);
  font-size: 0.75rem;
}

.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  flex-shrink: 0;
}

.status-dot-ok {
  background-color: var(--ok);
}

.status-dot-info {
  background-color: var(--info);
}

.lang-toggle {
  display: inline-flex;
  border: 1px solid var(--border-surface);
  border-radius: var(--radius-md);
  background-color: var(--bg);
  padding: 2px;
  gap: 2px;
}

.lang-btn {
  min-width: 44px;
  min-height: 40px;
  padding: 6px 10px;
  border: 0;
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--text-muted);
  font-family: var(--font-mono);
  font-size: 0.8125rem;
  font-weight: 600;
  transition:
    background-color var(--dur-ui) var(--ease-out),
    color var(--dur-ui) var(--ease-out),
    transform var(--dur-press) var(--ease-out);
}

.lang-btn[aria-pressed='true'] {
  background-color: var(--gold);
  color: var(--bg);
}

.lang-btn:active {
  transform: scale(0.97);
}

.mobile-menu-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 44px;
  min-width: 68px;
  padding: 8px 12px;
  border: 1px solid var(--border-surface);
  border-radius: var(--radius-md);
  background-color: var(--surface-2);
  color: var(--text);
  font-weight: 500;
  font-size: 0.875rem;
}

.mobile-nav-panel {
  border-top: 1px solid var(--border);
  background-color: var(--surface);
  padding-block: var(--space-3);
}

.mobile-nav-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
}

.mobile-nav-link {
  display: flex;
  align-items: center;
  min-height: 44px;
  padding: 10px 4px;
  color: var(--text);
  text-decoration: none;
  font-weight: 500;
  border-bottom: 1px solid var(--border);
}

.mobile-nav-status {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  padding-top: var(--space-3);
  color: var(--text-muted);
  font-size: var(--text-meta);
}

/* Alert Notice (Invalid Deep Link) */
.notice-banner {
  margin-top: var(--space-4);
  padding: var(--space-4);
  border: 1px solid var(--gold-dim);
  border-radius: var(--radius-md);
  background-color: var(--surface);
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.notice-actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
}

/* Hero Section */
.hero-section {
  padding-block: var(--space-6) var(--space-7);
  border-bottom: 1px solid var(--border);
}

.hero-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-6);
  align-items: start;
}

.hero-copy {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.hero-title {
  font-size: var(--text-display);
  line-height: 1.1;
  letter-spacing: -0.025em;
  font-weight: 700;
  max-width: 18ch;
}

.hero-summary {
  color: var(--text-muted);
  max-width: 60ch;
}

.hero-availability {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  color: var(--text);
  font-family: var(--font-mono);
  font-size: var(--text-meta);
}

.hero-cta-row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
  padding-top: var(--space-1);
}

/* Interactive Ecosystem Topology */
.topology-frame {
  background-color: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: var(--space-4);
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.topology-header {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: var(--space-2);
  flex-wrap: wrap;
}

.topology-title {
  font-family: var(--font-mono);
  font-size: var(--text-meta);
  color: var(--text);
  font-weight: 600;
}

.topology-hint {
  font-size: var(--text-meta);
  color: var(--text-muted);
}

.topology-svg-wrap {
  width: 100%;
  overflow: hidden;
}

.topology-svg {
  width: 100%;
  height: auto;
}

.topology-node-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-2);
}

.topology-node-btn {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
  width: 100%;
  min-height: 44px;
  padding: 8px 12px;
  border: 1px solid var(--border-surface);
  border-radius: var(--radius-md);
  background-color: var(--surface-2);
  color: var(--text);
  text-align: left;
  font-size: 0.875rem;
  transition:
    border-color var(--dur-ui) var(--ease-out),
    background-color var(--dur-ui) var(--ease-out),
    transform var(--dur-press) var(--ease-out);
}

.topology-node-btn:active {
  transform: scale(0.97);
}

@media (hover: hover) and (pointer: fine) {
  .topology-node-btn:hover {
    border-color: var(--gold);
  }
}

.topology-node-btn[data-active='true'] {
  border-color: var(--gold);
}

.topology-node-index {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--gold);
  margin-right: var(--space-2);
}

.topology-node-domain {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--text-muted);
  flex-shrink: 0;
}

/* Section Headers */
.section-header {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  margin-bottom: var(--space-5);
}

.section-title {
  font-size: var(--text-h2);
  line-height: 1.2;
  letter-spacing: -0.02em;
  font-weight: 700;
}

.section-subtitle {
  color: var(--text-muted);
  max-width: 62ch;
}

/* Flagship Spotlight (RHYTHM 3 Asymmetric) */
.spotlight-section {
  padding-block: var(--space-7);
  border-bottom: 1px solid var(--border);
}

.spotlight-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-5);
}

.spotlight-lead {
  background-color: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: var(--space-5);
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.spotlight-companions {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.spotlight-companion {
  background-color: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: var(--space-4);
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.spotlight-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
  flex-wrap: wrap;
}

.spotlight-index {
  font-family: var(--font-mono);
  font-size: var(--text-meta);
  color: var(--gold);
  font-weight: 600;
}

.status-label {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-family: var(--font-mono);
  font-size: 0.75rem;
  padding: 3px 8px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-surface);
  background-color: var(--bg);
}

.status-label[data-tone='ok'] {
  color: var(--ok);
}

.status-label[data-tone='info'] {
  color: var(--info);
}

.spotlight-title {
  font-size: var(--text-h3);
  line-height: 1.3;
  font-weight: 600;
}

.spotlight-desc {
  color: var(--text-muted);
}

.spotlight-schematic {
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  background-color: var(--bg);
  padding: var(--space-3);
}

.spotlight-actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
  margin-top: auto;
}

/* Systems Ledger */
.ledger-section {
  padding-block: var(--space-7);
  border-bottom: 1px solid var(--border);
}

.ledger-controls {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  margin-bottom: var(--space-4);
}

.filter-tablist {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}

.filter-tab {
  position: relative;
  min-height: 44px;
  padding: 8px 14px;
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-md);
  background-color: var(--surface);
  color: var(--text-muted);
  font-size: 0.875rem;
  font-weight: 500;
  overflow: hidden;
  transition:
    color var(--dur-ui) var(--ease-out),
    border-color var(--dur-ui) var(--ease-out),
    transform var(--dur-press) var(--ease-out);
}

.filter-tab::before {
  content: '';
  position: absolute;
  inset: 0;
  background-color: var(--gold);
  clip-path: inset(0 100% 0 0);
  transition: clip-path var(--dur-ui) var(--ease-out);
  z-index: 0;
}

.filter-tab[aria-selected='true'] {
  color: var(--bg);
  border-color: var(--gold);
  font-weight: 600;
}

.filter-tab[aria-selected='true']::before {
  clip-path: inset(0 0 0 0);
}

.filter-tab-text {
  position: relative;
  z-index: 1;
}

.filter-tab:active {
  transform: scale(0.97);
}

.search-field {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
}

.search-label {
  font-size: var(--text-meta);
  color: var(--text-muted);
  font-weight: 500;
}

.search-input-wrap {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}

.search-input {
  width: 100%;
  min-height: 44px;
  padding: 10px 14px;
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-md);
  background-color: var(--surface);
  color: var(--text);
  font-size: 0.9375rem;
}

.search-input::placeholder {
  color: var(--text-muted);
}

.ledger-status-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: var(--space-3);
  border-bottom: 1px solid var(--border);
  font-family: var(--font-mono);
  font-size: var(--text-meta);
  color: var(--text-muted);
}

.ledger-list {
  display: flex;
  flex-direction: column;
}

.ledger-row {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-3);
  padding-block: var(--space-4);
  border-bottom: 1px solid var(--border);
  align-items: center;
}

.ledger-row-main {
  display: flex;
  align-items: flex-start;
  gap: var(--space-3);
  min-width: 0;
}

.ledger-index {
  font-family: var(--font-mono);
  font-size: var(--text-meta);
  color: var(--gold);
  font-weight: 600;
  padding-top: 3px;
  flex-shrink: 0;
}

.ledger-title-group {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}

.ledger-name {
  font-size: 1.0625rem;
  font-weight: 600;
  color: var(--text);
}

.ledger-tagline {
  font-size: 0.9375rem;
  color: var(--text-muted);
}

.ledger-role-note {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--info);
}

.ledger-meta-group {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-2);
}

.stack-tag {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  padding: 3px 8px;
  border-radius: var(--radius-sm);
  background-color: var(--surface);
  border: 1px solid var(--border);
  color: var(--text-muted);
}

.ledger-action {
  display: flex;
  justify-content: flex-start;
}

.empty-state {
  padding: var(--space-6) var(--space-4);
  border-bottom: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-3);
}

.empty-state-text {
  color: var(--text-muted);
}

/* Architecture Diagram SVG */
.arch-diagram-box {
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  background-color: var(--bg);
  padding: var(--space-3);
}

.arch-diagram-svg {
  width: 100%;
  height: auto;
}

/* Capabilities Matrix */
.capabilities-section {
  padding-block: var(--space-7);
  border-bottom: 1px solid var(--border);
}

.capabilities-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-4);
}

.capability-card {
  background-color: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: var(--space-5);
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.capability-title {
  font-size: var(--text-h3);
  font-weight: 600;
}

.capability-desc {
  color: var(--text-muted);
}

.capability-proof-row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  margin-top: auto;
  padding-top: var(--space-2);
}

.proof-btn {
  min-height: 44px;
  padding: 6px 12px;
  border-radius: var(--radius-md);
  border: 1px solid var(--border-surface);
  background-color: var(--surface-2);
  color: var(--text);
  font-family: var(--font-mono);
  font-size: 0.8125rem;
  transition:
    border-color var(--dur-ui) var(--ease-out),
    transform var(--dur-press) var(--ease-out);
}

.proof-btn:active {
  transform: scale(0.97);
}

@media (hover: hover) and (pointer: fine) {
  .proof-btn:hover {
    border-color: var(--gold);
  }
}

/* Dossier Drawer */
.drawer-backdrop {
  position: fixed;
  inset: 0;
  z-index: 120;
  background-color: var(--scrim);
  display: flex;
  justify-content: flex-end;
  align-items: flex-end;
  animation: fade-in var(--dur-drawer-enter) var(--ease-out);
}

.drawer-panel {
  width: 100%;
  max-height: 92dvh;
  background-color: var(--surface);
  border-top: 1px solid var(--border-surface);
  border-top-left-radius: var(--radius-drawer);
  border-top-right-radius: var(--radius-drawer);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  animation: sheet-up var(--dur-drawer-enter) var(--ease-drawer);
}

.drawer-header {
  padding: var(--space-4);
  border-bottom: 1px solid var(--border);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
}

.drawer-nav-group {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-2);
}

.drawer-body {
  padding: var(--space-5) var(--space-4);
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: var(--space-5);
}

.drawer-title {
  font-size: clamp(1.375rem, 1.2rem + 0.8vw, 1.875rem);
  line-height: 1.2;
  font-weight: 700;
}

.drawer-section-label {
  font-family: var(--font-mono);
  font-size: var(--text-meta);
  color: var(--gold);
  margin-bottom: var(--space-2);
  font-weight: 600;
}

.drawer-decisions {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.drawer-decision-item {
  padding-left: var(--space-3);
  border-left: 2px solid var(--gold-dim);
  color: var(--text);
}

.drawer-links-row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
}

.local-only-note {
  padding: var(--space-3);
  border: 1px solid var(--border-surface);
  border-radius: var(--radius-md);
  background-color: var(--bg);
  color: var(--text-muted);
  font-family: var(--font-mono);
  font-size: var(--text-meta);
}

.copy-feedback {
  font-family: var(--font-mono);
  font-size: var(--text-meta);
  color: var(--ok);
}

@keyframes fade-in {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes sheet-up {
  from {
    opacity: 0;
    transform: translateY(24px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes drawer-in {
  from {
    opacity: 0;
    transform: translateX(32px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

/* Footer (Asymmetric 2-part closing band) */
.site-footer {
  padding-block: var(--space-7) var(--space-6);
}

.footer-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-6);
  padding-bottom: var(--space-6);
  border-bottom: 1px solid var(--border);
}

.footer-lead {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.footer-heading {
  font-size: var(--text-h2);
  line-height: 1.2;
  font-weight: 700;
}

.footer-links-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.footer-link {
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  min-height: 44px;
  padding: 8px 0;
  border-bottom: 1px solid var(--border);
  color: var(--text);
  text-decoration: none;
  transition: color var(--dur-ui) var(--ease-out);
}

@media (hover: hover) and (pointer: fine) {
  .footer-link:hover {
    color: var(--gold);
  }
}

.footer-link-meta {
  font-family: var(--font-mono);
  font-size: var(--text-meta);
  color: var(--text-muted);
}

.footer-bottom {
  padding-top: var(--space-4);
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: var(--space-3);
  color: var(--text-muted);
  font-family: var(--font-mono);
  font-size: var(--text-meta);
}

/* State 2: Tablet & Small Laptop (640px - 1023px) */
@media (min-width: 640px) {
  .container {
    padding-inline: var(--space-5);
  }

  .header-desktop-nav {
    display: flex;
  }

  .mobile-menu-btn,
  .mobile-nav-panel {
    display: none;
  }

  .topology-node-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .ledger-controls {
    flex-direction: row;
    align-items: flex-end;
    justify-content: space-between;
  }

  .search-field {
    min-width: 260px;
    max-width: 340px;
    width: 100%;
  }

  .capabilities-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .drawer-backdrop {
    align-items: stretch;
  }

  .drawer-panel {
    max-width: 560px;
    max-height: 100dvh;
    height: 100%;
    border-top: 0;
    border-left: 1px solid var(--border-surface);
    border-radius: 0;
    animation: drawer-in var(--dur-drawer-enter) var(--ease-drawer);
  }

  .drawer-body {
    padding: var(--space-6);
  }
}

/* State 3: Desktop (>= 1024px) */
@media (min-width: 1024px) {
  .container {
    padding-inline: var(--space-6);
  }

  .availability-chip {
    display: inline-flex;
  }

  .hero-section {
    padding-block: var(--space-8);
  }

  .hero-grid {
    grid-template-columns: minmax(0, 1.12fr) minmax(0, 0.88fr);
    gap: var(--space-7);
  }

  .spotlight-grid {
    grid-template-columns: minmax(0, 1.2fr) minmax(0, 0.8fr);
    align-items: stretch;
  }

  .ledger-row {
    grid-template-columns: minmax(0, 1.5fr) minmax(0, 1.2fr) auto;
    gap: var(--space-4);
  }

  .ledger-action {
    justify-content: flex-end;
  }

  .drawer-panel {
    max-width: var(--drawer-width);
  }

  .footer-grid {
    grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
    gap: var(--space-7);
  }
}
```

- [ ] **Step 3: Create minimal `src/App.tsx` and `src/main.tsx`**

Create `src/App.tsx`:
```tsx
export function App() {
  return (
    <main id="main-content" className="container" style={{ paddingBlock: '48px' }}>
      <h1>AI Systems Engineering Portfolio</h1>
    </main>
  );
}

export default App;
```

Create `src/main.tsx`:
```tsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/ibm-plex-sans/400.css';
import '@fontsource/ibm-plex-sans/500.css';
import '@fontsource/ibm-plex-sans/600.css';
import '@fontsource/ibm-plex-sans/700.css';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/500.css';
import '@fontsource/jetbrains-mono/600.css';
import './styles/tokens.css';
import './styles/base.css';
import './styles/layout.css';
import { App } from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
```

- [ ] **Step 4: Install dependencies, typecheck, and build**

Run: `npm install && npm run build`
Expected: `npm install` installs packages cleanly, `tsc --noEmit` exits 0, `vite build` creates `dist/index.html` and bundled `.woff2` assets in `dist/assets/`.

- [ ] **Step 5: Commit scaffold and design tokens**

```bash
git add .gitignore package.json package-lock.json tsconfig.json vite.config.ts vitest.config.ts index.html src/test-setup.ts src/styles/tokens.css src/styles/base.css src/styles/layout.css src/App.tsx src/main.tsx
git commit -m "chore: scaffold Vite React TS app with fontsource and CSS design tokens"
```

---

### Task 2: Typed Bilingual Data Layer & Automated Copy-Hygiene Guard

**Files:**
- Create: `src/data/types.ts`
- Create: `src/data/projects.ts`
- Create: `src/data/i18n.ts`
- Test: `src/__tests__/copy-hygiene.test.ts`

**Interfaces:**
- Produces (`src/data/types.ts`):
  - `Locale = 'en' | 'id'`
  - `DomainKey = 'all' | 'agents' | 'voice-media' | 'ml-infra'`
  - `ProjectDomain = 'agents' | 'voice-media' | 'ml-infra'`
  - `ProjectStatus = 'live' | 'active' | 'local-rd' | 'fork-localization'`
  - `LocalizedText = Record<Locale, string>`
  - `LocalizedList = Record<Locale, readonly string[]>`
  - `ArchitectureNode = { id: string; label: string; sublabel?: string; col: number; row: number; tone?: 'gold' | 'ok' | 'info' | 'default' }`
  - `ArchitectureEdge = { from: string; to: string; label?: string }`
  - `ArchitectureGraph = { cols: number; rows: number; nodes: readonly ArchitectureNode[]; edges: readonly ArchitectureEdge[] }`
  - `ProjectLink = { label: LocalizedText; url: string; kind: 'live' | 'github' }`
  - `ProjectDossier = { index: string; slug: string; name: string; domain: ProjectDomain; status: ProjectStatus; featured?: 'lead' | 'companion'; isLocalOnly: boolean; roleNote: LocalizedText; tagline: LocalizedText; summary: LocalizedText; problem: LocalizedText; solution: LocalizedText; decisions: LocalizedList; stack: readonly string[]; links: readonly ProjectLink[]; graph: ArchitectureGraph }`
  - `CapabilityPillar = { id: string; title: LocalizedText; description: LocalizedText; projectSlugs: readonly string[] }`
  - `UiCopy = { ... }` (typed bilingual dictionary for all UI strings)
- Produces (`src/data/projects.ts`): `PROJECTS: readonly ProjectDossier[]`, `CAPABILITY_PILLARS: readonly CapabilityPillar[]`, `DOMAIN_COUNTS: Record<DomainKey, number>`.
- Produces (`src/data/i18n.ts`): `UI_COPY: Record<Locale, UiCopy>`.

- [ ] **Step 1: Write the failing copy-hygiene and data integrity test (`src/__tests__/copy-hygiene.test.ts`)**

```ts
import { describe, expect, it } from 'vitest';
import { CAPABILITY_PILLARS, DOMAIN_COUNTS, PROJECTS } from '../data/projects';
import { UI_COPY } from '../data/i18n';

const BANNED_BUZZWORDS = [
  'ai-powered',
  'ai powered',
  'revolutionary',
  'seamless',
  'cutting-edge',
  'cutting edge',
  'next-generation',
  'next generation',
  'unlock',
  'elevate',
  'game-changer',
  'game changer',
  'revolusioner',
  'terdepan',
  'tanpa batas',
];

function collectStrings(value: unknown, trail = ''): Array<{ path: string; text: string }> {
  if (typeof value === 'string') {
    return [{ path: trail, text: value }];
  }
  if (Array.isArray(value)) {
    return value.flatMap((item, idx) => collectStrings(item, `${trail}[${idx}]`));
  }
  if (value && typeof value === 'object') {
    return Object.entries(value).flatMap(([key, child]) =>
      collectStrings(child, trail ? `${trail}.${key}` : key)
    );
  }
  return [];
}

describe('Portfolio data & antislop copy hygiene', () => {
  it('contains exactly 8 verified projects matching domain totals', () => {
    expect(PROJECTS).toHaveLength(8);
    expect(DOMAIN_COUNTS.all).toBe(8);
    expect(DOMAIN_COUNTS.agents).toBe(3);
    expect(DOMAIN_COUNTS['voice-media']).toBe(2);
    expect(DOMAIN_COUNTS['ml-infra']).toBe(3);
    expect(DOMAIN_COUNTS.agents + DOMAIN_COUNTS['voice-media'] + DOMAIN_COUNTS['ml-infra']).toBe(8);
  });

  it('has zero em dashes and zero banned AI buzzwords across all bilingual strings', () => {
    const entries = [
      ...collectStrings(PROJECTS, 'PROJECTS'),
      ...collectStrings(CAPABILITY_PILLARS, 'CAPABILITY_PILLARS'),
      ...collectStrings(UI_COPY, 'UI_COPY'),
    ];

    for (const { path, text } of entries) {
      expect(text, `Em dash found at ${path}`).not.toContain('—');
      const lower = text.toLowerCase();
      for (const word of BANNED_BUZZWORDS) {
        expect(lower, `Banned buzzword "${word}" found at ${path}`).not.toContain(word);
      }
    }
  });

  it('has valid architecture graph node references and 3 decisions per project', () => {
    for (const project of PROJECTS) {
      const nodeIds = new Set(project.graph.nodes.map((n) => n.id));
      expect(project.decisions.en).toHaveLength(3);
      expect(project.decisions.id).toHaveLength(3);
      for (const edge of project.graph.edges) {
        expect(nodeIds.has(edge.from), `${project.slug} missing source node ${edge.from}`).toBe(true);
        expect(nodeIds.has(edge.to), `${project.slug} missing target node ${edge.to}`).toBe(true);
      }
    }
  });

  it('frames Noirskala fork honestly and marks local-only prototypes accurately', () => {
    const noirskala = PROJECTS.find((p) => p.slug === 'noirskala');
    expect(noirskala?.status).toBe('fork-localization');
    expect(noirskala?.roleNote.en).toContain('ARTEX');
    expect(noirskala?.roleNote.id).toContain('ARTEX');

    const localSlugs = PROJECTS.filter((p) => p.isLocalOnly).map((p) => p.slug);
    expect(localSlugs).toEqual(['trading-ai', 'collab-ollama']);
    for (const project of PROJECTS.filter((p) => p.isLocalOnly)) {
      expect(project.links).toHaveLength(0);
    }
  });

  it('maintains identical top-level and nested key parity between EN and ID UI copy', () => {
    const enKeys = collectStrings(UI_COPY.en).map((entry) => entry.path).sort();
    const idKeys = collectStrings(UI_COPY.id).map((entry) => entry.path).sort();
    expect(enKeys).toEqual(idKeys);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/__tests__/copy-hygiene.test.ts`
Expected: FAIL because `../data/projects` and `../data/i18n` do not exist yet.

- [ ] **Step 3: Create `src/data/types.ts`, `src/data/projects.ts`, and `src/data/i18n.ts`**

Create `src/data/types.ts`:
```ts
export type Locale = 'en' | 'id';

export type ProjectDomain = 'agents' | 'voice-media' | 'ml-infra';
export type DomainKey = 'all' | ProjectDomain;

export type ProjectStatus = 'live' | 'active' | 'local-rd' | 'fork-localization';

export type LocalizedText = Record<Locale, string>;
export type LocalizedList = Record<Locale, readonly string[]>;

export interface ArchitectureNode {
  id: string;
  label: string;
  sublabel?: string;
  col: number;
  row: number;
  tone?: 'gold' | 'ok' | 'info' | 'default';
}

export interface ArchitectureEdge {
  from: string;
  to: string;
  label?: string;
}

export interface ArchitectureGraph {
  cols: number;
  rows: number;
  nodes: readonly ArchitectureNode[];
  edges: readonly ArchitectureEdge[];
}

export interface ProjectLink {
  label: LocalizedText;
  url: string;
  kind: 'live' | 'github';
}

export interface ProjectDossier {
  index: string;
  slug: string;
  name: string;
  domain: ProjectDomain;
  status: ProjectStatus;
  featured?: 'lead' | 'companion';
  isLocalOnly: boolean;
  roleNote: LocalizedText;
  tagline: LocalizedText;
  summary: LocalizedText;
  problem: LocalizedText;
  solution: LocalizedText;
  decisions: LocalizedList;
  stack: readonly string[];
  links: readonly ProjectLink[];
  graph: ArchitectureGraph;
}

export interface CapabilityPillar {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  projectSlugs: readonly string[];
}

export interface UiCopy {
  metaTitle: string;
  skipToMain: string;
  navAriaLabel: string;
  navSystems: string;
  navCapabilities: string;
  navContact: string;
  menuLabel: string;
  closeMenuLabel: string;
  availabilityShort: string;
  availabilityFull: string;
  heroTitle: string;
  heroSummary: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  topologyTitle: string;
  topologyHint: string;
  topologyHubLabel: string;
  invalidHashTitle: string;
  invalidHashBodyPrefix: string;
  invalidHashReset: string;
  dismissLabel: string;
  spotlightTitle: string;
  spotlightSubtitle: string;
  openLiveOffice: string;
  inspectDossier: string;
  ledgerTitle: string;
  ledgerSubtitle: string;
  domainLabels: Record<DomainKey, string>;
  searchLabel: string;
  searchPlaceholder: string;
  clearSearchLabel: string;
  countPrefix: string;
  countMiddle: string;
  countSuffix: string;
  emptyStatePrefix: string;
  emptyStateMiddle: string;
  resetFiltersLabel: string;
  statusLabels: Record<ProjectStatus, string>;
  capabilitiesTitle: string;
  capabilitiesSubtitle: string;
  capabilitiesProofLabel: string;
  drawerPrev: string;
  drawerNext: string;
  drawerCopyLink: string;
  drawerLinkCopied: string;
  drawerLinkCopyError: string;
  drawerClose: string;
  drawerRoleLabel: string;
  drawerProblemLabel: string;
  drawerSolutionLabel: string;
  drawerArchitectureLabel: string;
  drawerDecisionsLabel: string;
  drawerStackLabel: string;
  drawerLinksLabel: string;
  drawerLocalOnlyNotice: string;
  footerTitle: string;
  footerBody: string;
  footerPrimaryCta: string;
  footerLinks: {
    github: string;
    website: string;
    kantor: string;
    instagram: string;
  };
  footerHallmark: string;
  footerOwnerNote: string;
}
```

Create `src/data/projects.ts`:
```ts
import type { CapabilityPillar, DomainKey, ProjectDossier } from './types';

export const PROJECTS: readonly ProjectDossier[] = [
  {
    index: '01',
    slug: 'kantor-ai',
    name: 'Kantor AI',
    domain: 'agents',
    status: 'live',
    featured: 'lead',
    isLocalOnly: false,
    roleNote: {
      en: 'Author & Systems Builder',
      id: 'Penulis & Arsitek Sistem',
    },
    tagline: {
      en: '3D isometric multi-agent office orchestration with live runtime telemetry',
      id: 'Orkestrasi kantor 3D isometrik multi-agent dengan telemetri runtime nyata',
    },
    summary: {
      en: 'Visualizes 156+ active AI agents across 18 divisions in a Three.js isometric office connected to a Python dispatcher and natural-language command panel.',
      id: 'Memvisualisasikan 156+ AI agent aktif di 18 divisi dalam kantor isometrik Three.js yang terhubung ke dispatcher Python dan panel perintah bahasa natural.',
    },
    problem: {
      en: 'Background multi-agent workflows expose only raw terminal logs, making team delegation, bottlenecks, and agent states hard to monitor.',
      id: 'Alur kerja multi-agent di background biasanya hanya terlihat lewat log terminal, sehingga delegasi tim dan status agent sulit dipantau.',
    },
    solution: {
      en: 'Built a real-time office visualizer in Three.js/WebGL backed by a zero-dependency Python state server, plus a PixiJS/TypeScript variant with Live and 9:16 Director modes.',
      id: 'Membangun visualizer kantor real-time di Three.js/WebGL dengan server state Python tanpa dependensi, ditambah varian PixiJS/TypeScript untuk mode Live dan Director 9:16.',
    },
    decisions: {
      en: [
        'Mapped real agent tool states (working, reading, running, idle, waiting, done) directly to 3D chibi animations instead of looping fake motion.',
        'Separated live backend snapshots from procedural ambient mode so stale or empty feeds are visually honest.',
        'Added a natural-language "Command to Noir" queue matched against division personas via scheduled dispatch.',
      ],
      id: [
        'Memetakan status tool nyata agent (working, reading, running, idle, waiting, done) langsung ke animasi 3D, bukan gerak dekoratif.',
        'Memisahkan snapshot backend live dari mode ambient prosedural agar kondisi data kosong tetap terbaca jujur.',
        'Menambahkan antrean "Perintah ke Noir" berbahasa natural yang dicocokkan ke persona tiap divisi oleh dispatcher.',
      ],
    },
    stack: ['Three.js', 'WebGL', 'Python stdlib', 'TypeScript', 'PixiJS'],
    links: [
      {
        label: { en: 'Open Live Office', id: 'Buka Kantor Live' },
        url: 'https://sefy.my.id/kantorv3/',
        kind: 'live',
      },
      {
        label: { en: 'Kantor AI Landing', id: 'Landing Kantor AI' },
        url: 'https://tim.sefy.my.id',
        kind: 'live',
      },
      {
        label: { en: 'GitHub Repository', id: 'Repositori GitHub' },
        url: 'https://github.com/SofyanEkaFebriyanto/kantor-ai',
        kind: 'github',
      },
    ],
    graph: {
      cols: 4,
      rows: 2,
      nodes: [
        { id: 'cmd', label: 'NL Command', sublabel: 'POST /api/commands', col: 0, row: 0, tone: 'gold' },
        { id: 'disp', label: 'Dispatcher', sublabel: 'Python + Personas', col: 1, row: 0, tone: 'ok' },
        { id: 'snap', label: 'Snapshot API', sublabel: '156+ Agents / 18 Divs', col: 2, row: 0 },
        { id: 'office', label: '3D Isometric UI', sublabel: 'Three.js / WebGL', col: 3, row: 0, tone: 'gold' },
        { id: 'pixi', label: 'Director Mode', sublabel: 'PixiJS 9:16', col: 3, row: 1, tone: 'info' },
      ],
      edges: [
        { from: 'cmd', to: 'disp' },
        { from: 'disp', to: 'snap' },
        { from: 'snap', to: 'office' },
        { from: 'snap', to: 'pixi' },
      ],
    },
  },
  {
    index: '02',
    slug: 'noir-app',
    name: 'Noir App',
    domain: 'voice-media',
    status: 'active',
    featured: 'companion',
    isLocalOnly: false,
    roleNote: {
      en: 'Author & Systems Architect',
      id: 'Penulis & Arsitek Sistem',
    },
    tagline: {
      en: 'Zero-text voice-to-voice AI companion with a 24/7 Go brain and Flutter body',
      id: 'Asisten suara full voice-to-voice tanpa teks dengan otak Go 24/7 dan aplikasi Flutter',
    },
    summary: {
      en: 'Follows a single-brain, multi-body architecture: noir-brain runs 24/7 on Armbian STB in Go with SQLite memory, paired with a Flutter voice mobile client.',
      id: 'Menggunakan arsitektur satu otak banyak badan: noir-brain berjalan 24/7 di STB Armbian dengan Go + SQLite memory, terhubung ke klien suara Flutter.',
    },
    problem: {
      en: 'Most mobile AI assistants force users into chat bubbles and typing, breaking hands-free conversational flow.',
      id: 'Sebagian besar asisten AI mobile masih memaksa interaksi lewat teks dan chat bubble, memutus alur bicara langsung.',
    },
    solution: {
      en: 'Designed a pure voice-to-voice loop ("Hey Noir" wake word, on-device STT, sentence-streamed TTS, and 4-state avatar) decoupled over WebSockets to a persistent Go backend.',
      id: 'Merancang loop voice-to-voice murni (wake word "Hey Noir", STT on-device, TTS per kalimat, avatar 4 status) yang terhubung lewat WebSocket ke backend Go.',
    },
    decisions: {
      en: [
        'Split brain (noir-brain in Go/Gin) from body (noir-mobile in Flutter) so future hardware robots can share the same memory and persona.',
        'Implemented Hermes-style SQLite fact consolidation, daily notes, and vault export directly inside the Go backend.',
        'Added opencode-inspired file/search toolsets and voice guards for reliable hands-free execution.',
      ],
      id: [
        'Memisahkan otak (noir-brain di Go/Gin) dari badan (noir-mobile di Flutter) agar perangkat fisik di masa depan bisa memakai memori yang sama.',
        'Mengimplementasikan konsolidasi fakta SQLite, daily notes, dan export vault ala Hermes langsung di backend Go.',
        'Menambahkan toolset file/search ala opencode dan voice guard untuk eksekusi suara yang aman.',
      ],
    },
    stack: ['Go', 'Gin', 'WebSocket', 'Flutter', 'SQLite'],
    links: [
      {
        label: { en: 'GitHub Repository', id: 'Repositori GitHub' },
        url: 'https://github.com/SofyanEkaFebriyanto/noir-app',
        kind: 'github',
      },
    ],
    graph: {
      cols: 4,
      rows: 2,
      nodes: [
        { id: 'wake', label: 'noir-mobile', sublabel: 'Flutter + Wake Word', col: 0, row: 0, tone: 'gold' },
        { id: 'ws', label: 'WebSocket Bus', sublabel: 'Events + Audio Stream', col: 1, row: 0 },
        { id: 'brain', label: 'noir-brain', sublabel: 'Go + Gin (24/7 STB)', col: 2, row: 0, tone: 'ok' },
        { id: 'mem', label: 'SQLite Memory', sublabel: 'Facts + Toolset', col: 3, row: 0, tone: 'info' },
        { id: 'avatar', label: 'Voice + Avatar', sublabel: 'Sentence TTS (4 states)', col: 0, row: 1 },
      ],
      edges: [
        { from: 'wake', to: 'ws' },
        { from: 'ws', to: 'brain' },
        { from: 'brain', to: 'mem' },
        { from: 'ws', to: 'avatar' },
      ],
    },
  },
  {
    index: '03',
    slug: 'noirstudio-content-engine',
    name: 'Noir Studio Content Engine',
    domain: 'voice-media',
    status: 'active',
    featured: 'companion',
    isLocalOnly: false,
    roleNote: {
      en: 'Author & Pipeline Engineer',
      id: 'Penulis & Engineer Pipeline',
    },
    tagline: {
      en: 'Code-first video production engine turning TypeScript episode specs into mastered films',
      id: 'Engine produksi video berbasis kode yang mengubah spec TypeScript menjadi film siap tayang',
    },
    summary: {
      en: 'Compiles typed episode.ts specs into frame-accurate Remotion motion graphics with 20 studio shots, 126 motion recipes, AI voiceovers, loudness mastering, and Zernio publishing.',
      id: 'Mengompilasi spec episode.ts menjadi motion graphics Remotion presisi frame dengan 20 studio shot, 126 motion recipe, voiceover AI, loudness mastering, dan publish Zernio.',
    },
    problem: {
      en: 'Manual timeline editing breaks whenever script copy changes, causing captions, audio cues, and aspect-ratio exports to drift apart.',
      id: 'Editing timeline manual memakan waktu ulang tiap naskah berubah dan sering membuat subtitle, audio cue, dan format platform tidak sinkron.',
    },
    solution: {
      en: 'Treated every film as typed data in TypeScript: timeline, captions, sound cues, loudness mastering, and social publishing payloads all derive from one episode spec.',
      id: 'Memperlakukan setiap video sebagai data terstruktur TypeScript: timeline, caption, cue audio, mastering suara, dan payload publish berasal dari satu file spec.',
    },
    decisions: {
      en: [
        'Built 20 reusable studio shots and integrated 126 motion recipes from video-shotcraft inside Remotion.',
        'Automated narration alignment and soundtrack cues using ElevenLabs and AI Studio voiceover imports.',
        'Paired with noir-video-workflow for 9:16 pixel-art narrated episodes generated via Claude Code.',
      ],
      id: [
        'Membangun 20 studio shot reusable dan mengintegrasikan 126 motion recipe dari video-shotcraft di Remotion.',
        'Mengotomatiskan alignment narasi dan cue musik menggunakan ElevenLabs serta import voiceover AI Studio.',
        'Dilengkapi noir-video-workflow untuk produksi episode pixel-art bernarasi 9:16 lewat Claude Code.',
      ],
    },
    stack: ['TypeScript', 'Remotion', 'Python', 'ElevenLabs', 'Zernio'],
    links: [
      {
        label: { en: 'GitHub Repository', id: 'Repositori GitHub' },
        url: 'https://github.com/SofyanEkaFebriyanto/noirstudio-content-engine',
        kind: 'github',
      },
    ],
    graph: {
      cols: 4,
      rows: 2,
      nodes: [
        { id: 'spec', label: 'episode.ts', sublabel: 'Typed Film Spec', col: 0, row: 0, tone: 'gold' },
        { id: 'remotion', label: 'Remotion Engine', sublabel: '20 Shots + 126 Recipes', col: 1, row: 0, tone: 'ok' },
        { id: 'vo', label: 'Voice & Audio', sublabel: 'ElevenLabs + Mastering', col: 1, row: 1, tone: 'info' },
        { id: 'master', label: 'Loudness Master', sublabel: 'Captions + Cue Sync', col: 2, row: 0 },
        { id: 'pub', label: 'Zernio Publish', sublabel: 'Multi-Platform Output', col: 3, row: 0, tone: 'gold' },
      ],
      edges: [
        { from: 'spec', to: 'remotion' },
        { from: 'spec', to: 'vo' },
        { from: 'remotion', to: 'master' },
        { from: 'vo', to: 'master' },
        { from: 'master', to: 'pub' },
      ],
    },
  },
  {
    index: '04',
    slug: 'otnay-agent',
    name: 'OTNAY Agent',
    domain: 'agents',
    status: 'active',
    isLocalOnly: false,
    roleNote: {
      en: 'Author & Workflow Designer',
      id: 'Penulis & Perancang Workflow',
    },
    tagline: {
      en: 'Role-isolated Hermes editorial agent system for literary brand @catatan.otnay',
      id: 'Sistem kerja redaksi AI berbasis Hermes dengan isolasi peran untuk @catatan.otnay',
    },
    summary: {
      en: 'Structures a full editorial newsroom inside Hermes Agent with 21 command skills, 4 calibrated voices, persistent taste rules, and dual writing paths.',
      id: 'Menyusun struktur ruang redaksi di Hermes Agent dengan 21 skill perintah, 4 voice terkalibrasi, aturan taste persisten, dan dua jalur penulisan.',
    },
    problem: {
      en: 'Single-prompt writing assistants mix brainstorming, drafting, and critique in one context, producing generic literary tone.',
      id: 'Asisten penulisan satu-prompt mencampur riset, penulisan, dan kritik dalam satu konteks sehingga suara tulisan terasa generik.',
    },
    solution: {
      en: 'Enforced strict "one skill = one role" isolation across 21 commands (/challenge, /commission, /idea, etc.) backed by explicit brand taste and memory files.',
      id: 'Menerapkan isolasi ketat "satu skill = satu peran" pada 21 command (/challenge, /commission, /idea, dll.) yang ditopang dokumen taste dan memori.',
    },
    decisions: {
      en: [
        'Separated four distinct editorial registers: Companion, Editorial, Reflection, and Story.',
        'Defined both top-down (editorial brief to draft) and bottom-up (spark to developed piece) pipelines.',
        'Encoded anti-manifesto guardrails and reader pattern specs so outputs stay consistent across sessions.',
      ],
      id: [
        'Memisahkan empat register editorial: Companion, Editorial, Reflection, dan Story.',
        'Mendefinisikan dua jalur kerja: top-down (brief redaksi ke naskah) dan bottom-up (spark ke karya utuh).',
        'Menanamkan aturan anti-manifesto dan reader pattern agar karakter tulisan konsisten lintas sesi.',
      ],
    },
    stack: ['Hermes Agent', 'Prompt Skills', 'Markdown Specs', 'Editorial Memory'],
    links: [
      {
        label: { en: 'GitHub Repository', id: 'Repositori GitHub' },
        url: 'https://github.com/SofyanEkaFebriyanto/otnay-agent',
        kind: 'github',
      },
    ],
    graph: {
      cols: 4,
      rows: 2,
      nodes: [
        { id: 'spark', label: 'Dual Intake', sublabel: 'Top-Down / Bottom-Up', col: 0, row: 0, tone: 'gold' },
        { id: 'router', label: 'Hermes Router', sublabel: '1 Skill = 1 Role', col: 1, row: 0, tone: 'ok' },
        { id: 'skills', label: '21 Core Skills', sublabel: '/challenge /idea /commission', col: 2, row: 0 },
        { id: 'voice', label: 'Brand & Memory', sublabel: '4 Voices + Taste Specs', col: 2, row: 1, tone: 'info' },
        { id: 'out', label: '@catatan.otnay', sublabel: 'Published Literary Output', col: 3, row: 0, tone: 'gold' },
      ],
      edges: [
        { from: 'spark', to: 'router' },
        { from: 'router', to: 'skills' },
        { from: 'voice', to: 'skills' },
        { from: 'skills', to: 'out' },
      ],
    },
  },
  {
    index: '05',
    slug: 'trading-ai',
    name: 'Trading AI: XAUUSD RSI Gatekeeper',
    domain: 'ml-infra',
    status: 'local-rd',
    isLocalOnly: true,
    roleNote: {
      en: 'Author & Quant Researcher (local private prototype)',
      id: 'Penulis & Peneliti Quant (prototipe lokal privat)',
    },
    tagline: {
      en: 'Random Forest signal filter for M5/M1 XAUUSD RSI mean-reversion entries',
      id: 'Filter sinyal Random Forest untuk strategi mean-reversion RSI M5/M1 di XAUUSD',
    },
    summary: {
      en: 'Acts as an ML gatekeeper on top of an explicit M5/M1 RSI 21 (30/70) strategy, using 2024 and 2025 XAUUSD M1 datasets to filter low-probability entries during strong trends.',
      id: 'Berfungsi sebagai gatekeeper ML di atas aturan RSI 21 M5/M1 (30/70) dengan dataset XAUUSD M1 2024 dan 2025 untuk menyaring sinyal palsu saat tren kuat.',
    },
    problem: {
      en: 'Mean-reversion RSI triggers fail repeatedly when gold enters strong directional trends and stays oversold or overbought.',
      id: 'Sinyal mean-reversion RSI sering menghasilkan false signal beruntun saat harga emas berada dalam tren searah yang kuat.',
    },
    solution: {
      en: 'Kept signal timing deterministic via M5/M1 RSI rules and trained a Random Forest classifier (rf_gatekeeper.pkl) to score market context and block weak entries.',
      id: 'Mempertahankan aturan pemicu RSI M5/M1 yang terukur, lalu melatih model Random Forest (rf_gatekeeper.pkl) untuk menilai konteks pasar sebelum eksekusi.',
    },
    decisions: {
      en: [
        'Restricted ML strictly to binary trade gating instead of opaque end-to-end price prediction.',
        'Built modular Python stages: data_fetcher, feature_engineering, strategy_logic, train_model, and retrain_pipeline.',
        'Kept training data and model artifacts private in local R&D without publishing unverified return claims.',
      ],
      id: [
        'Membatasi peran ML hanya sebagai gatekeeper probabilitas, bukan prediksi harga kotak hitam.',
        'Memisahkan pipeline Python secara modular: data_fetcher, feature_engineering, strategy_logic, train_model, dan retrain_pipeline.',
        'Menjaga dataset dan artefak model tetap di repositori lokal privat tanpa klaim profit yang tidak terverifikasi.',
      ],
    },
    stack: ['Python', 'scikit-learn', 'Random Forest', 'XAUUSD M1 Data'],
    links: [],
    graph: {
      cols: 4,
      rows: 2,
      nodes: [
        { id: 'feed', label: 'XAUUSD M1/M5', sublabel: '2024 & 2025 OHLC', col: 0, row: 0 },
        { id: 'rsi', label: 'RSI 21 Rule', sublabel: 'M5 Context + M1 Trigger', col: 1, row: 0, tone: 'gold' },
        { id: 'feat', label: 'Feature Pipeline', sublabel: 'feature_engineering.py', col: 2, row: 0, tone: 'info' },
        { id: 'rf', label: 'RF Gatekeeper', sublabel: 'rf_gatekeeper.pkl', col: 3, row: 0, tone: 'ok' },
        { id: 'retrain', label: 'Retrain Loop', sublabel: 'retrain_pipeline.py', col: 2, row: 1 },
      ],
      edges: [
        { from: 'feed', to: 'rsi' },
        { from: 'rsi', to: 'feat' },
        { from: 'feat', to: 'rf' },
        { from: 'retrain', to: 'rf' },
      ],
    },
  },
  {
    index: '06',
    slug: 'obsidian-vault',
    name: 'Obsidian AI Second-Brain Vault',
    domain: 'agents',
    status: 'active',
    isLocalOnly: false,
    roleNote: {
      en: 'Author & System Maintainer',
      id: 'Penulis & Pengelola Sistem',
    },
    tagline: {
      en: 'Structured knowledge graph and JavaScript/Python automation for AI agent memory',
      id: 'Graf pengetahuan terstruktur dan otomasi JavaScript/Python untuk memori AI agent',
    },
    summary: {
      en: 'Organizes projects, architectural decisions, daily logs, and resources into an agent-readable Obsidian vault backed by custom JavaScript and Python indexing helpers.',
      id: 'Mengelola proyek, catatan keputusan arsitektur, daily log, dan riset dalam vault Obsidian yang terbaca agent melalui helper JavaScript dan Python.',
    },
    problem: {
      en: 'Coding agents lose project context, past trade-offs, and recurring decisions whenever a session resets.',
      id: 'Agent coding kehilangan konteks proyek, alasan keputusan teknis, dan pelajaran sebelumnya setiap kali sesi baru dimulai.',
    },
    solution: {
      en: 'Maintained a disciplined PARA + Decisions + Daily + Agent folder layout paired with scripts for vault indexing, health checks, and session capture.',
      id: 'Menyusun struktur folder PARA + Decisions + Daily + Agent yang dipadukan dengan skrip pengindeksan, pemeriksaan konsistensi, dan log sesi.',
    },
    decisions: {
      en: [
        'Separated immutable decision logs (300 Decisions) from active boards and daily operational context.',
        'Automated vault maintenance and retrieval scripts in JavaScript and Python.',
        'Integrated directly with Noir App and agent workflows for cross-session fact consolidation.',
      ],
      id: [
        'Memisahkan catatan keputusan (300 Decisions) dari board aktif dan konteks harian.',
        'Mengotomatiskan skrip pemeliharaan dan pencarian vault menggunakan JavaScript dan Python.',
        'Terintegrasi dengan Noir App dan alur agent untuk konsolidasi fakta lintas sesi.',
      ],
    },
    stack: ['JavaScript', 'Python', 'Obsidian', 'Markdown Graph'],
    links: [
      {
        label: { en: 'GitHub Repository', id: 'Repositori GitHub' },
        url: 'https://github.com/SofyanEkaFebriyanto/obsidian-vault',
        kind: 'github',
      },
    ],
    graph: {
      cols: 4,
      rows: 2,
      nodes: [
        { id: 'inbox', label: '00 Inbox & Daily', sublabel: 'Session Capture', col: 0, row: 0 },
        { id: 'para', label: '100-300 PARA', sublabel: 'Projects + Decisions', col: 1, row: 0, tone: 'gold' },
        { id: 'scripts', label: 'JS / Py Scripts', sublabel: 'Health & Retrieval', col: 2, row: 0, tone: 'info' },
        { id: 'agent', label: 'Agent Memory', sublabel: 'Cross-Session Context', col: 3, row: 0, tone: 'ok' },
      ],
      edges: [
        { from: 'inbox', to: 'para' },
        { from: 'para', to: 'scripts' },
        { from: 'scripts', to: 'agent' },
      ],
    },
  },
  {
    index: '07',
    slug: 'noirskala',
    name: 'Noirskala',
    domain: 'ml-infra',
    status: 'fork-localization',
    isLocalOnly: false,
    roleNote: {
      en: 'Fork, Brand Adaptation & ID/EN Localization (upstream ARTEX)',
      id: 'Fork, Adaptasi Brand & Lokalisasi ID/EN (upstream ARTEX)',
    },
    tagline: {
      en: 'Autonomous AI penetration testing UI adaptation with Go backend and asset coverage graph',
      id: 'Adaptasi sistem AI penetration testing otonom dengan backend Go dan graf cakupan aset',
    },
    summary: {
      en: 'Full-stack Go + Next.js autonomous security testing platform adapted and rebranded from upstream ARTEX, adding bilingual Indonesian/English UI switching and clean residual refactoring.',
      id: 'Platform pengujian keamanan otonom Go + Next.js yang diadaptasi dari upstream ARTEX dengan penambahan language switcher Bahasa Indonesia/Inggris dan pembersihan rebrand.',
    },
    problem: {
      en: 'Security dashboards are complex for local Indonesian teams when every finding, bucket review, and execution trace exists only in a single upstream language.',
      id: 'Dashboard keamanan sulit dipakai secara optimal oleh tim lokal ketika seluruh string temuan dan eksekusi hanya tersedia dalam satu bahasa upstream.',
    },
    solution: {
      en: 'Maintained the Go backend, PostgreSQL persistence, and force-directed asset coverage graph while engineering complete ID/EN i18n localization and Noirskala brand isolation.',
      id: 'Mempertahankan backend Go, PostgreSQL, dan graf aset force-directed sambil membangun lokalisasi penuh ID/EN serta adaptasi identitas Noirskala.',
    },
    decisions: {
      en: [
        'Explicitly documented upstream ARTEX lineage and verified zero leftover upstream naming.',
        'Translated execution traces, bucket review strings, and findings views into bilingual ID/EN with a runtime switcher.',
        'Preserved force-directed asset coverage visualization and Docker deployment workflows.',
      ],
      id: [
        'Mendokumentasikan asal upstream ARTEX secara terbuka serta memverifikasi kebersihan rebrand.',
        'Menerjemahkan string execution trace, bucket review, dan findings ke ID/EN dengan switcher UI.',
        'Mempertahankan visualisasi graf cakupan aset force-directed dan konfigurasi Docker.',
      ],
    },
    stack: ['Go', 'Next.js', 'TypeScript', 'PostgreSQL', 'Docker'],
    links: [
      {
        label: { en: 'GitHub Repository', id: 'Repositori GitHub' },
        url: 'https://github.com/SofyanEkaFebriyanto/Noirskala',
        kind: 'github',
      },
    ],
    graph: {
      cols: 4,
      rows: 2,
      nodes: [
        { id: 'ui', label: 'Next.js UI', sublabel: 'ID/EN Switcher', col: 0, row: 0, tone: 'info' },
        { id: 'go', label: 'Go Backend', sublabel: 'Agent & Guard', col: 1, row: 0, tone: 'ok' },
        { id: 'pg', label: 'PostgreSQL', sublabel: 'Findings & Evidence', col: 2, row: 0 },
        { id: 'graph', label: 'Asset Graph', sublabel: 'Force-Directed Coverage', col: 3, row: 0, tone: 'gold' },
      ],
      edges: [
        { from: 'ui', to: 'go' },
        { from: 'go', to: 'pg' },
        { from: 'pg', to: 'graph' },
      ],
    },
  },
  {
    index: '08',
    slug: 'collab-ollama',
    name: 'Colab-Ollama Qwen3.8-27B',
    domain: 'ml-infra',
    status: 'local-rd',
    isLocalOnly: true,
    roleNote: {
      en: 'Author & Infra Prototype (local private notebooks)',
      id: 'Penulis & Prototipe Infra (notebook lokal privat)',
    },
    tagline: {
      en: 'Cloud GPU notebook pipeline running Qwen3.8-27B via Ollama and Ngrok tunnel',
      id: 'Pipeline notebook GPU cloud untuk menjalankan model Qwen3.8-27B lewat Ollama dan Ngrok',
    },
    summary: {
      en: 'Reproducible Google Colab notebooks pairing Ollama model serving (Qwen3.8-27B full and Q2 quantized variants) with Ngrok tunneling for remote API prototyping.',
      id: 'Notebook Google Colab untuk menjalankan model Qwen3.8-27B (varian full dan kuantisasi Q2) via Ollama serta mengekspos endpoint lewat Ngrok untuk prototyping.',
    },
    problem: {
      en: 'Local workstation hardware cannot load 27B-parameter open-weights models quickly during early agent experiments.',
      id: 'Perangkat lokal memiliki keterbatasan VRAM untuk memuat model open-weights 27B secara cepat saat eksperimen awal.',
    },
    solution: {
      en: 'Packaged notebook bootstrap flows for both Q2 quantized and standard Qwen3.8-27B builds on Colab GPUs exposed securely via Ngrok.',
      id: 'Menyusun alur bootstrap notebook untuk varian Q2 dan standar Qwen3.8-27B di GPU Colab yang diekspos melalui tunnel Ngrok.',
    },
    decisions: {
      en: [
        'Provided separate notebooks for standard and Q2 quantized builds to match available Colab GPU memory.',
        'Exposed standard Ollama HTTP endpoints over Ngrok so local scripts and agents can query cloud weights.',
        'Kept setup notebooks lightweight and focused strictly on rapid R&D prototyping.',
      ],
      id: [
        'Memisahkan notebook untuk build standar dan kuantisasi Q2 agar sesuai kapasitas VRAM GPU Colab.',
        'Mengekspos endpoint HTTP Ollama lewat Ngrok agar skrip lokal dapat mengakses inferensi cloud.',
        'Menjaga struktur notebook tetap ringkas khusus untuk kebutuhan eksperimen cepat.',
      ],
    },
    stack: ['Jupyter', 'Google Colab', 'Ollama', 'Ngrok', 'Qwen3.8-27B'],
    links: [],
    graph: {
      cols: 4,
      rows: 1,
      nodes: [
        { id: 'nb', label: 'Colab Notebook', sublabel: 'GPU Bootstrap', col: 0, row: 0 },
        { id: 'ollama', label: 'Ollama Runtime', sublabel: 'Qwen3.8-27B Q2/Full', col: 1, row: 0, tone: 'ok' },
        { id: 'ngrok', label: 'Ngrok Tunnel', sublabel: 'HTTPS Endpoint', col: 2, row: 0, tone: 'info' },
        { id: 'client', label: 'Local Client', sublabel: 'Agent Prototyping', col: 3, row: 0, tone: 'gold' },
      ],
      edges: [
        { from: 'nb', to: 'ollama' },
        { from: 'ollama', to: 'ngrok' },
        { from: 'ngrok', to: 'client' },
      ],
    },
  },
];

export const DOMAIN_COUNTS: Record<DomainKey, number> = {
  all: PROJECTS.length,
  agents: PROJECTS.filter((p) => p.domain === 'agents').length,
  'voice-media': PROJECTS.filter((p) => p.domain === 'voice-media').length,
  'ml-infra': PROJECTS.filter((p) => p.domain === 'ml-infra').length,
};

export const CAPABILITY_PILLARS: readonly CapabilityPillar[] = [
  {
    id: 'multi-agent',
    title: {
      en: 'Multi-Agent Orchestration & Memory',
      id: 'Orkestrasi Multi-Agent & Memori',
    },
    description: {
      en: 'Role-isolated agent workflows, natural-language task dispatching, and persistent SQLite or Obsidian vault memory across sessions.',
      id: 'Alur kerja agent terisolasi per peran, dispatcher perintah bahasa natural, serta memori persisten di SQLite maupun vault Obsidian lintas sesi.',
    },
    projectSlugs: ['kantor-ai', 'otnay-agent', 'obsidian-vault'],
  },
  {
    id: 'voice-realtime',
    title: {
      en: 'Voice & Real-Time Companion Runtimes',
      id: 'Runtime Voice & Companion Real-Time',
    },
    description: {
      en: 'Full voice-to-voice interaction loops combining wake-word detection, on-device STT, WebSocket state buses, and Go backends.',
      id: 'Loop interaksi suara penuh yang memadukan deteksi wake word, STT on-device, bus WebSocket real-time, dan backend Go 24/7.',
    },
    projectSlugs: ['noir-app'],
  },
  {
    id: 'code-media',
    title: {
      en: 'Code-First Media & Audio Pipelines',
      id: 'Pipeline Media & Audio Berbasis Kode',
    },
    description: {
      en: 'Deterministic video rendering from typed TypeScript specs using Remotion, automated voiceover alignment, loudness mastering, and multi-platform publishing.',
      id: 'Rendering video deterministik dari spec TypeScript memakai Remotion, sinkronisasi voiceover otomatis, loudness mastering, dan publikasi multi-platform.',
    },
    projectSlugs: ['noirstudio-content-engine'],
  },
  {
    id: 'ml-infra',
    title: {
      en: 'Applied ML & Self-Hosted LLM Infra',
      id: 'Applied ML & Infrastruktur LLM Mandiri',
    },
    description: {
      en: 'Quantitative signal gatekeeping with scikit-learn on XAUUSD data, cloud GPU LLM serving via Ollama, and bilingual full-stack security tooling adaptation.',
      id: 'Penyaringan sinyal trading kuantitatif dengan scikit-learn pada data XAUUSD, serving LLM GPU via Ollama, serta adaptasi sistem keamanan full-stack bilingual.',
    },
    projectSlugs: ['trading-ai', 'collab-ollama', 'noirskala'],
  },
];
```

Create `src/data/i18n.ts`:
```ts
import type { Locale, UiCopy } from './types';

export const UI_COPY: Record<Locale, UiCopy> = {
  en: {
    metaTitle: 'Sofyan Eka Febriyanto | AI Systems Engineering',
    skipToMain: 'Skip to main content',
    navAriaLabel: 'Primary navigation',
    navSystems: 'Systems',
    navCapabilities: 'Capabilities',
    navContact: 'Contact',
    menuLabel: 'Menu',
    closeMenuLabel: 'Close',
    availabilityShort: 'Available',
    availabilityFull: 'Available for AI Engineering & Freelance',
    heroTitle: 'AI systems engineered from prompt spec to production runtime.',
    heroSummary:
      'Built across Go, TypeScript, Python, and Flutter: 3D multi-agent office orchestration, zero-text voice companions, deterministic Remotion video engines, and ML trade filters.',
    heroPrimaryCta: 'Inspect Systems',
    heroSecondaryCta: 'GitHub Profile',
    topologyTitle: 'NOIR ECOSYSTEM // INTERACTIVE TOPOLOGY',
    topologyHint: 'Select any node to inspect its architecture dossier',
    topologyHubLabel: 'NOIR HUB',
    invalidHashTitle: 'Dossier not found',
    invalidHashBodyPrefix: 'No project matches the identifier',
    invalidHashReset: 'View All Systems',
    dismissLabel: 'Dismiss notice',
    spotlightTitle: 'Flagship Systems',
    spotlightSubtitle:
      'Primary architectures shipped across multi-agent visualization, real-time voice runtimes, and automated media generation.',
    openLiveOffice: 'Open Live Office',
    inspectDossier: 'Inspect Dossier',
    ledgerTitle: 'Systems Ledger',
    ledgerSubtitle:
      'Eight verified AI systems and R&D builds curated from public GitHub repositories and local engineering workspaces.',
    domainLabels: {
      all: 'All',
      agents: 'Agents',
      'voice-media': 'Voice & Media',
      'ml-infra': 'ML & Infra',
    },
    searchLabel: 'Filter by name, role, or stack',
    searchPlaceholder: 'e.g. Go, Remotion, XAUUSD, Hermes',
    clearSearchLabel: 'Clear search',
    countPrefix: 'Showing',
    countMiddle: 'of',
    countSuffix: 'systems',
    emptyStatePrefix: 'No systems matched',
    emptyStateMiddle: 'in category',
    resetFiltersLabel: 'Reset Filters',
    statusLabels: {
      live: 'Live',
      active: 'Active',
      'local-rd': 'Local R&D',
      'fork-localization': 'Fork & Localization',
    },
    capabilitiesTitle: 'Engineering Capabilities',
    capabilitiesSubtitle:
      'Each discipline below maps directly to inspected repositories and running prototypes rather than generic service claims.',
    capabilitiesProofLabel: 'Inspect proof:',
    drawerPrev: 'Prev',
    drawerNext: 'Next',
    drawerCopyLink: 'Copy Dossier Link',
    drawerLinkCopied: 'Dossier link copied to clipboard.',
    drawerLinkCopyError: 'Copy the URL directly from your browser address bar.',
    drawerClose: 'Close',
    drawerRoleLabel: 'Verified Role',
    drawerProblemLabel: 'Engineering Problem',
    drawerSolutionLabel: 'Implemented Solution',
    drawerArchitectureLabel: 'System Architecture Flow',
    drawerDecisionsLabel: 'Key Technical Decisions',
    drawerStackLabel: 'Stack & Runtime',
    drawerLinksLabel: 'Repository & Live Links',
    drawerLocalOnlyNotice: 'Local repository (private prototype, not published on GitHub).',
    footerTitle: 'Ready to build or integrate an AI system?',
    footerBody:
      'Open to AI systems engineering roles, technical freelance engagements, and multi-agent tooling collaborations.',
    footerPrimaryCta: 'View GitHub Repositories',
    footerLinks: {
      github: 'GitHub',
      website: 'Personal Site',
      kantor: 'Kantor AI Live',
      instagram: 'Instagram',
    },
    footerHallmark: 'NOIR // AI SYSTEMS DOSSIER // ID',
    footerOwnerNote: 'Sofyan Eka Febriyanto, Indonesia',
  },
  id: {
    metaTitle: 'Sofyan Eka Febriyanto | Portofolio AI Systems Engineering',
    skipToMain: 'Langsung ke konten utama',
    navAriaLabel: 'Navigasi utama',
    navSystems: 'Sistem',
    navCapabilities: 'Kapabilitas',
    navContact: 'Kontak',
    menuLabel: 'Menu',
    closeMenuLabel: 'Tutup',
    availabilityShort: 'Tersedia',
    availabilityFull: 'Available for AI Engineering & Freelance',
    heroTitle: 'Sistem AI yang dirancang dari spesifikasi hingga runtime produksi.',
    heroSummary:
      'Dibangun dengan Go, TypeScript, Python, dan Flutter: orkestrasi kantor multi-agent 3D, asisten suara tanpa teks, engine video Remotion deterministik, dan filter trading ML.',
    heroPrimaryCta: 'Lihat Daftar Sistem',
    heroSecondaryCta: 'Profil GitHub',
    topologyTitle: 'EKOSISTEM NOIR // TOPOLOGI INTERAKTIF',
    topologyHint: 'Pilih node mana saja untuk membuka dossier arsitekturnya',
    topologyHubLabel: 'NOIR HUB',
    invalidHashTitle: 'Dossier tidak ditemukan',
    invalidHashBodyPrefix: 'Tidak ada proyek dengan pengenal',
    invalidHashReset: 'Lihat Semua Sistem',
    dismissLabel: 'Tutup notifikasi',
    spotlightTitle: 'Sistem Unggulan',
    spotlightSubtitle:
      'Arsitektur utama yang dibangun untuk visualisasi multi-agent, runtime suara real-time, dan produksi media otomatis.',
    openLiveOffice: 'Buka Kantor Live',
    inspectDossier: 'Buka Dossier',
    ledgerTitle: 'Katalog Sistem AI',
    ledgerSubtitle:
      'Delapan sistem AI dan prototipe R&D terverifikasi dari repositori GitHub publik maupun workspace lokal.',
    domainLabels: {
      all: 'Semua',
      agents: 'Agent',
      'voice-media': 'Suara & Media',
      'ml-infra': 'ML & Infra',
    },
    searchLabel: 'Cari berdasarkan nama, peran, atau stack',
    searchPlaceholder: 'mis. Go, Remotion, XAUUSD, Hermes',
    clearSearchLabel: 'Hapus pencarian',
    countPrefix: 'Menampilkan',
    countMiddle: 'dari',
    countSuffix: 'sistem',
    emptyStatePrefix: 'Tidak ada sistem yang cocok dengan',
    emptyStateMiddle: 'pada kategori',
    resetFiltersLabel: 'Reset Filter',
    statusLabels: {
      live: 'Live',
      active: 'Aktif',
      'local-rd': 'R&D Lokal',
      'fork-localization': 'Fork & Lokalisasi',
    },
    capabilitiesTitle: 'Kapabilitas Engineering',
    capabilitiesSubtitle:
      'Setiap bidang di bawah terhubung langsung ke repositori nyata dan prototipe yang sudah berjalan, bukan klaim abstrak.',
    capabilitiesProofLabel: 'Lihat bukti:',
    drawerPrev: 'Sebelumnya',
    drawerNext: 'Berikutnya',
    drawerCopyLink: 'Salin Link Dossier',
    drawerLinkCopied: 'Link dossier disalin ke clipboard.',
    drawerLinkCopyError: 'Salin URL langsung dari address bar browser.',
    drawerClose: 'Tutup',
    drawerRoleLabel: 'Peran Terverifikasi',
    drawerProblemLabel: 'Masalah Teknis',
    drawerSolutionLabel: 'Solusi yang Dibangun',
    drawerArchitectureLabel: 'Alur Arsitektur Sistem',
    drawerDecisionsLabel: 'Keputusan Teknis Utama',
    drawerStackLabel: 'Stack & Runtime',
    drawerLinksLabel: 'Tautan Repositori & Live',
    drawerLocalOnlyNotice: 'Repositori lokal (prototipe privat, tidak dipublikasikan di GitHub).',
    footerTitle: 'Ingin membangun atau mengintegrasikan sistem AI?',
    footerBody:
      'Terbuka untuk posisi AI systems engineering, proyek freelance teknis, dan kolaborasi orkestrasi multi-agent.',
    footerPrimaryCta: 'Lihat Repositori GitHub',
    footerLinks: {
      github: 'GitHub',
      website: 'Situs Personal',
      kantor: 'Kantor AI Live',
      instagram: 'Instagram',
    },
    footerHallmark: 'NOIR // AI SYSTEMS DOSSIER // ID',
    footerOwnerNote: 'Sofyan Eka Febriyanto, Indonesia',
  },
};
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run src/__tests__/copy-hygiene.test.ts`
Expected: PASS (5 tests passing).

- [ ] **Step 5: Commit data layer and copy-hygiene tests**

```bash
git add src/data/types.ts src/data/projects.ts src/data/i18n.ts src/__tests__/copy-hygiene.test.ts
git commit -m "feat: add typed bilingual AI portfolio data and copy-hygiene guard"
```

---

### Task 3: Locale Persistence & Deep-Link Dossier Hash Hooks

**Files:**
- Create: `src/hooks/useLocale.ts`
- Create: `src/hooks/useDossierHash.ts`
- Test: `src/__tests__/hooks.test.tsx`

**Interfaces:**
- Consumes: `Locale`, `ProjectDossier` (`src/data/types.ts`), `UI_COPY` (`src/data/i18n.ts`).
- Produces:
  - `useLocale(): { locale: Locale; setLocale: (next: Locale) => void; toggleLocale: () => void; isTransitioning: boolean }`
  - `useDossierHash(projects: readonly ProjectDossier[]): { activeProject: ProjectDossier | null; invalidSlug: string | null; openProject: (slug: string) => void; closeProject: () => void; dismissInvalidSlug: () => void }`

- [ ] **Step 1: Write failing hook tests (`src/__tests__/hooks.test.tsx`)**

```tsx
import { act, renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { PROJECTS } from '../data/projects';
import { UI_COPY } from '../data/i18n';
import { useDossierHash } from '../hooks/useDossierHash';
import { useLocale } from '../hooks/useLocale';

describe('useLocale', () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.lang = 'en';
  });

  it('defaults to English and updates localStorage, html lang, and document title when toggled', () => {
    const { result } = renderHook(() => useLocale());
    expect(result.current.locale).toBe('en');
    expect(document.documentElement.lang).toBe('en');

    act(() => {
      result.current.toggleLocale();
    });

    expect(result.current.locale).toBe('id');
    expect(window.localStorage.getItem('noir-portfolio-lang')).toBe('id');
    expect(document.documentElement.lang).toBe('id');
    expect(document.title).toBe(UI_COPY.id.metaTitle);
  });
});

describe('useDossierHash', () => {
  beforeEach(() => {
    window.location.hash = '';
  });

  it('resolves valid #project/<slug> hash and supports open/close transitions', () => {
    window.location.hash = '#project/kantor-ai';
    const { result } = renderHook(() => useDossierHash(PROJECTS));

    expect(result.current.activeProject?.slug).toBe('kantor-ai');
    expect(result.current.invalidSlug).toBeNull();

    act(() => {
      result.current.openProject('noir-app');
    });
    expect(window.location.hash).toBe('#project/noir-app');
    expect(result.current.activeProject?.slug).toBe('noir-app');

    act(() => {
      result.current.closeProject();
    });
    expect(window.location.hash).toBe('');
    expect(result.current.activeProject).toBeNull();
  });

  it('flags unknown #project/<slug> hashes cleanly and resets on dismiss', () => {
    window.location.hash = '#project/does-not-exist';
    const { result } = renderHook(() => useDossierHash(PROJECTS));

    expect(result.current.activeProject).toBeNull();
    expect(result.current.invalidSlug).toBe('does-not-exist');

    act(() => {
      result.current.dismissInvalidSlug();
    });

    expect(result.current.invalidSlug).toBeNull();
    expect(window.location.hash).toBe('');
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/__tests__/hooks.test.tsx`
Expected: FAIL because `useLocale` and `useDossierHash` do not exist yet.

- [ ] **Step 3: Implement `src/hooks/useLocale.ts` and `src/hooks/useDossierHash.ts`**

Create `src/hooks/useLocale.ts`:
```ts
import { useCallback, useEffect, useRef, useState } from 'react';
import { UI_COPY } from '../data/i18n';
import type { Locale } from '../data/types';

const STORAGE_KEY = 'noir-portfolio-lang';

function readInitialLocale(): Locale {
  if (typeof window === 'undefined') return 'en';
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'id') return saved;
  } catch {
    // Ignore storage access errors in restricted browsers
  }
  return 'en';
}

export function useLocale() {
  const [locale, setLocaleState] = useState<Locale>(readInitialLocale);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = UI_COPY[locale].metaTitle;
    try {
      window.localStorage.setItem(STORAGE_KEY, locale);
    } catch {
      // Ignore storage write errors
    }
  }, [locale]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState((prev) => {
      if (prev === next) return prev;
      setIsTransitioning(true);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => {
        setIsTransitioning(false);
        timerRef.current = null;
      }, 160);
      return next;
    });
  }, []);

  const toggleLocale = useCallback(() => {
    setLocale(locale === 'en' ? 'id' : 'en');
  }, [locale, setLocale]);

  return {
    locale,
    setLocale,
    toggleLocale,
    isTransitioning,
  };
}
```

Create `src/hooks/useDossierHash.ts`:
```ts
import { useCallback, useEffect, useMemo, useState } from 'react';
import type { ProjectDossier } from '../data/types';

const PROJECT_HASH_PREFIX = '#project/';

function parseProjectSlug(hash: string): string | null {
  if (!hash.startsWith(PROJECT_HASH_PREFIX)) return null;
  const slug = decodeURIComponent(hash.slice(PROJECT_HASH_PREFIX.length)).trim();
  return slug.length > 0 ? slug : null;
}

export function useDossierHash(projects: readonly ProjectDossier[]) {
  const [hashSlug, setHashSlug] = useState<string | null>(() =>
    typeof window === 'undefined' ? null : parseProjectSlug(window.location.hash)
  );

  useEffect(() => {
    const syncFromHash = () => {
      setHashSlug(parseProjectSlug(window.location.hash));
    };
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const activeProject = useMemo(() => {
    if (!hashSlug) return null;
    return projects.find((project) => project.slug === hashSlug) ?? null;
  }, [hashSlug, projects]);

  const invalidSlug = useMemo(() => {
    if (!hashSlug || activeProject) return null;
    return hashSlug;
  }, [hashSlug, activeProject]);

  const clearHash = useCallback(() => {
    if (window.location.hash) {
      window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`);
    }
    setHashSlug(null);
  }, []);

  const openProject = useCallback((slug: string) => {
    const targetHash = `${PROJECT_HASH_PREFIX}${encodeURIComponent(slug)}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    setHashSlug(slug);
  }, []);

  const closeProject = useCallback(() => {
    clearHash();
  }, [clearHash]);

  const dismissInvalidSlug = useCallback(() => {
    clearHash();
  }, [clearHash]);

  return {
    activeProject,
    invalidSlug,
    openProject,
    closeProject,
    dismissInvalidSlug,
  };
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run src/__tests__/hooks.test.tsx`
Expected: PASS (3 tests passing).

- [ ] **Step 5: Commit hooks**

```bash
git add src/hooks/useLocale.ts src/hooks/useDossierHash.ts src/__tests__/hooks.test.tsx
git commit -m "feat: add locale persistence and deep-link dossier hash hooks"
```

---

### Task 4: Header, Hero, Interactive Ecosystem Topology & Invalid Hash Notice

**Files:**
- Create: `src/components/Header.tsx`
- Create: `src/components/EcosystemTopology.tsx`
- Create: `src/components/Hero.tsx`
- Create: `src/components/InvalidDossierNotice.tsx`
- Test: `src/__tests__/hero-header.test.tsx`

**Interfaces:**
- Consumes: `Locale`, `ProjectDossier`, `UiCopy` (`src/data/types.ts`).
- Produces:
  - `Header({ locale, copy, onSetLocale }: { locale: Locale; copy: UiCopy; onSetLocale: (next: Locale) => void })`
  - `EcosystemTopology({ projects, activeSlug, copy, onSelectProject }: { projects: readonly ProjectDossier[]; activeSlug: string | null; copy: UiCopy; onSelectProject: (slug: string, trigger: HTMLElement | null) => void })`
  - `Hero({ locale, copy, projects, activeSlug, onSelectProject }: { locale: Locale; copy: UiCopy; projects: readonly ProjectDossier[]; activeSlug: string | null; onSelectProject: (slug: string, trigger: HTMLElement | null) => void })`
  - `InvalidDossierNotice({ invalidSlug, copy, onReset }: { invalidSlug: string; copy: UiCopy; onReset: () => void })`

- [ ] **Step 1: Write failing component tests (`src/__tests__/hero-header.test.tsx`)**

```tsx
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Header } from '../components/Header';
import { Hero } from '../components/Hero';
import { InvalidDossierNotice } from '../components/InvalidDossierNotice';
import { UI_COPY } from '../data/i18n';
import { PROJECTS } from '../data/projects';

describe('Header, Hero, EcosystemTopology & InvalidDossierNotice', () => {
  it('switches language via EN/ID buttons and toggles labeled mobile Menu with Escape support', () => {
    const onSetLocale = vi.fn();
    render(<Header locale="en" copy={UI_COPY.en} onSetLocale={onSetLocale} />);

    fireEvent.click(screen.getByRole('button', { name: 'ID' }));
    expect(onSetLocale).toHaveBeenCalledWith('id');

    const menuBtn = screen.getByRole('button', { name: 'Menu' });
    expect(menuBtn).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(menuBtn);
    expect(menuBtn).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('link', { name: 'Systems' })).toBeInTheDocument();

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(menuBtn).toHaveAttribute('aria-expanded', 'false');
  });

  it('renders single H1 and interactive topology buttons for all 8 projects', () => {
    const onSelectProject = vi.fn();
    render(
      <Hero
        locale="en"
        copy={UI_COPY.en}
        projects={PROJECTS}
        activeSlug={null}
        onSelectProject={onSelectProject}
      />
    );

    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    const kantorNode = screen.getByRole('button', { name: /01.*Kantor AI/i });
    fireEvent.click(kantorNode);
    expect(onSelectProject).toHaveBeenCalledWith('kantor-ai', kantorNode);
  });

  it('renders accessible role="alert" banner for invalid dossier slug and triggers reset', () => {
    const onReset = vi.fn();
    render(<InvalidDossierNotice invalidSlug="ghost-slug" copy={UI_COPY.en} onReset={onReset} />);

    const alert = screen.getByRole('alert');
    expect(alert).toHaveTextContent('ghost-slug');
    fireEvent.click(screen.getByRole('button', { name: UI_COPY.en.invalidHashReset }));
    expect(onReset).toHaveBeenCalledTimes(1);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/__tests__/hero-header.test.tsx`
Expected: FAIL because component files do not exist yet.

- [ ] **Step 3: Implement `Header.tsx`, `EcosystemTopology.tsx`, `Hero.tsx`, and `InvalidDossierNotice.tsx`**

Create `src/components/Header.tsx`:
```tsx
import { useEffect, useState } from 'react';
import type { Locale, UiCopy } from '../data/types';

interface HeaderProps {
  locale: Locale;
  copy: UiCopy;
  onSetLocale: (next: Locale) => void;
}

export function Header({ locale, copy, onSetLocale }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const closeMenu = () => setMobileOpen(false);

  return (
    <header className="site-header" id="top">
      <div className="container header-inner">
        <a href="#top" className="brand-mark">
          SOFYAN <span className="brand-accent">// AI</span>
        </a>

        <nav className="header-desktop-nav" aria-label={copy.navAriaLabel}>
          <a href="#systems" className="nav-link">
            {copy.navSystems}
          </a>
          <a href="#capabilities" className="nav-link">
            {copy.navCapabilities}
          </a>
          <a href="#contact" className="nav-link">
            {copy.navContact}
          </a>
        </nav>

        <div className="header-actions">
          <div className="availability-chip">
            <span className="status-dot status-dot-ok" aria-hidden="true" />
            <span>{copy.availabilityShort}</span>
          </div>

          <div className="lang-toggle" role="group" aria-label="Language switch">
            <button
              type="button"
              className="lang-btn"
              aria-pressed={locale === 'en'}
              onClick={() => onSetLocale('en')}
            >
              EN
            </button>
            <button
              type="button"
              className="lang-btn"
              aria-pressed={locale === 'id'}
              onClick={() => onSetLocale('id')}
            >
              ID
            </button>
          </div>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? copy.closeMenuLabel : copy.menuLabel}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div id="mobile-nav" className="mobile-nav-panel">
          <div className="container">
            <nav aria-label={copy.navAriaLabel}>
              <ul className="mobile-nav-list">
                <li>
                  <a href="#systems" className="mobile-nav-link" onClick={closeMenu}>
                    {copy.navSystems}
                  </a>
                </li>
                <li>
                  <a href="#capabilities" className="mobile-nav-link" onClick={closeMenu}>
                    {copy.navCapabilities}
                  </a>
                </li>
                <li>
                  <a href="#contact" className="mobile-nav-link" onClick={closeMenu}>
                    {copy.navContact}
                  </a>
                </li>
              </ul>
            </nav>
            <div className="mobile-nav-status">
              <span className="status-dot status-dot-ok" aria-hidden="true" />
              <span>{copy.availabilityFull}</span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
```

Create `src/components/EcosystemTopology.tsx`:
```tsx
import { useState } from 'react';
import type { ProjectDossier, UiCopy } from '../data/types';

interface EcosystemTopologyProps {
  projects: readonly ProjectDossier[];
  activeSlug: string | null;
  copy: UiCopy;
  onSelectProject: (slug: string, trigger: HTMLElement | null) => void;
}

const NODE_COORDS: ReadonlyArray<{ x: number; y: number }> = [
  { x: 76, y: 44 },
  { x: 220, y: 34 },
  { x: 364, y: 44 },
  { x: 400, y: 122 },
  { x: 364, y: 200 },
  { x: 220, y: 210 },
  { x: 76, y: 200 },
  { x: 40, y: 122 },
];

export function EcosystemTopology({
  projects,
  activeSlug,
  copy,
  onSelectProject,
}: EcosystemTopologyProps) {
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const focusSlug = hoveredSlug ?? activeSlug;

  return (
    <div className="topology-frame">
      <div className="topology-header">
        <span className="topology-title">{copy.topologyTitle}</span>
        <span className="topology-hint">{copy.topologyHint}</span>
      </div>

      <div className="topology-svg-wrap" aria-hidden="true">
        <svg viewBox="0 0 440 244" className="topology-svg">
          {projects.map((project, idx) => {
            const pt = NODE_COORDS[idx] ?? { x: 220, y: 122 };
            const isHighlighted = focusSlug === project.slug;
            return (
              <g key={project.slug}>
                <line
                  x1={220}
                  y1={122}
                  x2={pt.x}
                  y2={pt.y}
                  stroke={isHighlighted ? '#E8B84B' : '#324052'}
                  strokeWidth={isHighlighted ? 2 : 1.25}
                />
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={isHighlighted ? 8 : 6}
                  fill={isHighlighted ? '#E8B84B' : '#18202B'}
                  stroke={isHighlighted ? '#E8B84B' : '#657589'}
                  strokeWidth={1.5}
                />
                <text
                  x={pt.x}
                  y={pt.y - 12}
                  textAnchor="middle"
                  fill={isHighlighted ? '#E8B84B' : '#919CA8'}
                  fontSize="10"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {project.index}
                </text>
              </g>
            );
          })}

          <rect
            x="164"
            y="102"
            width="112"
            height="40"
            rx="6"
            fill="#121820"
            stroke="#E8B84B"
            strokeWidth="1.5"
          />
          <text
            x="220"
            y="126"
            textAnchor="middle"
            fill="#E6EDF3"
            fontSize="11"
            fontWeight="600"
            fontFamily="JetBrains Mono, monospace"
          >
            {copy.topologyHubLabel}
          </text>
        </svg>
      </div>

      <div className="topology-node-grid">
        {projects.map((project) => {
          const isActive = focusSlug === project.slug;
          return (
            <button
              key={project.slug}
              type="button"
              className="topology-node-btn"
              data-active={isActive}
              onMouseEnter={() => setHoveredSlug(project.slug)}
              onMouseLeave={() => setHoveredSlug(null)}
              onFocus={() => setHoveredSlug(project.slug)}
              onBlur={() => setHoveredSlug(null)}
              onClick={(e) => onSelectProject(project.slug, e.currentTarget)}
            >
              <span>
                <span className="topology-node-index">{project.index}</span>
                {project.name}
              </span>
              <span className="topology-node-domain">{copy.domainLabels[project.domain]}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
```

Create `src/components/Hero.tsx`:
```tsx
import type { Locale, ProjectDossier, UiCopy } from '../data/types';
import { EcosystemTopology } from './EcosystemTopology';

interface HeroProps {
  locale: Locale;
  copy: UiCopy;
  projects: readonly ProjectDossier[];
  activeSlug: string | null;
  onSelectProject: (slug: string, trigger: HTMLElement | null) => void;
}

export function Hero({ copy, projects, activeSlug, onSelectProject }: HeroProps) {
  return (
    <section className="hero-section">
      <div className="container hero-grid">
        <div className="hero-copy">
          <h1 className="hero-title">{copy.heroTitle}</h1>
          <p className="hero-summary">{copy.heroSummary}</p>

          <p className="hero-availability">
            <span className="status-dot status-dot-ok" aria-hidden="true" />
            <span>{copy.availabilityFull}</span>
          </p>

          <div className="hero-cta-row">
            <a href="#systems" className="btn btn-primary">
              {copy.heroPrimaryCta}
            </a>
            <a
              href="https://github.com/SofyanEkaFebriyanto"
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost"
            >
              {copy.heroSecondaryCta}
            </a>
          </div>
        </div>

        <EcosystemTopology
          projects={projects}
          activeSlug={activeSlug}
          copy={copy}
          onSelectProject={onSelectProject}
        />
      </div>
    </section>
  );
}
```

Create `src/components/InvalidDossierNotice.tsx`:
```tsx
import type { UiCopy } from '../data/types';

interface InvalidDossierNoticeProps {
  invalidSlug: string;
  copy: UiCopy;
  onReset: () => void;
}

export function InvalidDossierNotice({ invalidSlug, copy, onReset }: InvalidDossierNoticeProps) {
  return (
    <div className="container">
      <div className="notice-banner" role="alert">
        <div>
          <strong>{copy.invalidHashTitle}:</strong> {copy.invalidHashBodyPrefix}{' '}
          <code className="mono">{invalidSlug}</code>.
        </div>
        <div className="notice-actions">
          <button type="button" className="btn btn-primary" onClick={onReset}>
            {copy.invalidHashReset}
          </button>
        </div>
      </div>
    </div>
  );
}
```

- [ ] **Step 4: Run tests to verify they pass**

Run: `npx vitest run src/__tests__/hero-header.test.tsx`
Expected: PASS (3 tests passing).

- [ ] **Step 5: Commit Header, Hero, EcosystemTopology, and InvalidDossierNotice**

```bash
git add src/components/Header.tsx src/components/EcosystemTopology.tsx src/components/Hero.tsx src/components/InvalidDossierNotice.tsx src/__tests__/hero-header.test.tsx
git commit -m "feat: add Header, Hero, EcosystemTopology, and InvalidDossierNotice"
```

---

### Task 5: Asymmetric Flagship Spotlight & Filterable Systems Ledger

**Files:**
- Create: `src/components/FlagshipSpotlight.tsx`
- Create: `src/components/SystemsLedger.tsx`
- Test: `src/__tests__/ledger-spotlight.test.tsx`

**Interfaces:**
- Consumes: `Locale`, `DomainKey`, `ProjectDossier`, `UiCopy` (`src/data/types.ts`), `DOMAIN_COUNTS` (`src/data/projects.ts`).
- Produces:
  - `FlagshipSpotlight({ locale, copy, projects, onSelectProject }: { locale: Locale; copy: UiCopy; projects: readonly ProjectDossier[]; onSelectProject: (slug: string, trigger: HTMLElement | null) => void })`
  - `SystemsLedger({ locale, copy, projects, domainCounts, onSelectProject }: { locale: Locale; copy: UiCopy; projects: readonly ProjectDossier[]; domainCounts: Record<DomainKey, number>; onSelectProject: (slug: string, trigger: HTMLElement | null) => void })`

- [ ] **Step 1: Write failing spotlight & ledger tests (`src/__tests__/ledger-spotlight.test.tsx`)**

```tsx
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { FlagshipSpotlight } from '../components/FlagshipSpotlight';
import { SystemsLedger } from '../components/SystemsLedger';
import { UI_COPY } from '../data/i18n';
import { DOMAIN_COUNTS, PROJECTS } from '../data/projects';

describe('FlagshipSpotlight & SystemsLedger', () => {
  it('renders Kantor AI lead with live office link and stacked companions', () => {
    const onSelectProject = vi.fn();
    render(
      <FlagshipSpotlight
        locale="en"
        copy={UI_COPY.en}
        projects={PROJECTS}
        onSelectProject={onSelectProject}
      />
    );

    const liveLink = screen.getByRole('link', { name: UI_COPY.en.openLiveOffice });
    expect(liveLink).toHaveAttribute('href', 'https://sefy.my.id/kantorv3/');
    expect(screen.getByText('Noir App')).toBeInTheDocument();
    expect(screen.getByText('Noir Studio Content Engine')).toBeInTheDocument();
  });

  it('filters by ARIA tabs + keyboard arrows, searches by query, and recovers via Reset Filters', () => {
    const onSelectProject = vi.fn();
    render(
      <SystemsLedger
        locale="en"
        copy={UI_COPY.en}
        projects={PROJECTS}
        domainCounts={DOMAIN_COUNTS}
        onSelectProject={onSelectProject}
      />
    );

    const allTab = screen.getByRole('tab', { name: /All \(8\)/i });
    const agentsTab = screen.getByRole('tab', { name: /Agents \(3\)/i });

    allTab.focus();
    fireEvent.keyDown(allTab, { key: 'ArrowRight' });
    expect(agentsTab).toHaveFocus();

    fireEvent.click(agentsTab);
    expect(screen.getByText(/Showing 3 of 8 systems/i)).toBeInTheDocument();

    const search = screen.getByLabelText(UI_COPY.en.searchLabel);
    fireEvent.change(search, { target: { value: 'zzzz-no-match' } });

    expect(screen.getByText(/No systems matched/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: UI_COPY.en.resetFiltersLabel }));

    expect(screen.getByText(/Showing 8 of 8 systems/i)).toBeInTheDocument();
    expect(search).toHaveValue('');
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/__tests__/ledger-spotlight.test.tsx`
Expected: FAIL because `FlagshipSpotlight` and `SystemsLedger` do not exist yet.

- [ ] **Step 3: Implement `src/components/FlagshipSpotlight.tsx` and `src/components/SystemsLedger.tsx`**

Create `src/components/FlagshipSpotlight.tsx`:
```tsx
import type { Locale, ProjectDossier, ProjectStatus, UiCopy } from '../data/types';

interface FlagshipSpotlightProps {
  locale: Locale;
  copy: UiCopy;
  projects: readonly ProjectDossier[];
  onSelectProject: (slug: string, trigger: HTMLElement | null) => void;
}

function statusTone(status: ProjectStatus): 'ok' | 'info' {
  return status === 'live' || status === 'active' ? 'ok' : 'info';
}

export function FlagshipSpotlight({
  locale,
  copy,
  projects,
  onSelectProject,
}: FlagshipSpotlightProps) {
  const lead = projects.find((project) => project.featured === 'lead') ?? projects[0];
  const companions = projects.filter((project) => project.featured === 'companion');

  if (!lead) return null;

  const leadLiveLink = lead.links.find((link) => link.kind === 'live');

  return (
    <section className="spotlight-section" aria-labelledby="spotlight-heading">
      <div className="container">
        <div className="section-header">
          <h2 id="spotlight-heading" className="section-title">
            {copy.spotlightTitle}
          </h2>
          <p className="section-subtitle">{copy.spotlightSubtitle}</p>
        </div>

        <div className="spotlight-grid">
          <article className="spotlight-lead">
            <div className="spotlight-meta">
              <span className="spotlight-index">
                {lead.index} / {copy.domainLabels[lead.domain]}
              </span>
              <span className="status-label" data-tone={statusTone(lead.status)}>
                <span
                  className={`status-dot status-dot-${statusTone(lead.status)}`}
                  aria-hidden="true"
                />
                {copy.statusLabels[lead.status]}
              </span>
            </div>

            <h3 className="spotlight-title">{lead.name}</h3>
            <p className="spotlight-desc">{lead.summary[locale]}</p>

            <div className="spotlight-schematic" aria-hidden="true">
              <svg viewBox="0 0 560 92" className="arch-diagram-svg">
                <rect x="8" y="20" width="118" height="52" rx="5" fill="#121820" stroke="#E8B84B" />
                <text x="67" y="43" textAnchor="middle" fill="#E6EDF3" fontSize="11" fontFamily="JetBrains Mono, monospace">
                  NL Command
                </text>
                <text x="67" y="59" textAnchor="middle" fill="#919CA8" fontSize="9" fontFamily="JetBrains Mono, monospace">
                  /api/commands
                </text>

                <line x1="126" y1="46" x2="152" y2="46" stroke="#657589" strokeWidth="1.5" />
                <rect x="152" y="20" width="128" height="52" rx="5" fill="#121820" stroke="#3FB950" />
                <text x="216" y="43" textAnchor="middle" fill="#E6EDF3" fontSize="11" fontFamily="JetBrains Mono, monospace">
                  Dispatcher
                </text>
                <text x="216" y="59" textAnchor="middle" fill="#919CA8" fontSize="9" fontFamily="JetBrains Mono, monospace">
                  156+ Agents
                </text>

                <line x1="280" y1="46" x2="306" y2="46" stroke="#657589" strokeWidth="1.5" />
                <rect x="306" y="20" width="112" height="52" rx="5" fill="#121820" stroke="#657589" />
                <text x="362" y="43" textAnchor="middle" fill="#E6EDF3" fontSize="11" fontFamily="JetBrains Mono, monospace">
                  State Feed
                </text>
                <text x="362" y="59" textAnchor="middle" fill="#919CA8" fontSize="9" fontFamily="JetBrains Mono, monospace">
                  18 Divisions
                </text>

                <line x1="418" y1="46" x2="444" y2="46" stroke="#657589" strokeWidth="1.5" />
                <rect x="444" y="20" width="108" height="52" rx="5" fill="#121820" stroke="#E8B84B" />
                <text x="498" y="43" textAnchor="middle" fill="#E6EDF3" fontSize="11" fontFamily="JetBrains Mono, monospace">
                  3D / 2D Stage
                </text>
                <text x="498" y="59" textAnchor="middle" fill="#919CA8" fontSize="9" fontFamily="JetBrains Mono, monospace">
                  Three.js / PixiJS
                </text>
              </svg>
            </div>

            <div className="spotlight-actions">
              {leadLiveLink && (
                <a
                  href={leadLiveLink.url}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary"
                >
                  {copy.openLiveOffice}
                </a>
              )}
              <button
                type="button"
                className="btn btn-surface"
                onClick={(e) => onSelectProject(lead.slug, e.currentTarget)}
              >
                {copy.inspectDossier}
              </button>
            </div>
          </article>

          <div className="spotlight-companions">
            {companions.map((project) => {
              const tone = statusTone(project.status);
              return (
                <article key={project.slug} className="spotlight-companion">
                  <div className="spotlight-meta">
                    <span className="spotlight-index">
                      {project.index} / {copy.domainLabels[project.domain]}
                    </span>
                    <span className="status-label" data-tone={tone}>
                      <span className={`status-dot status-dot-${tone}`} aria-hidden="true" />
                      {copy.statusLabels[project.status]}
                    </span>
                  </div>
                  <h3 className="spotlight-title">{project.name}</h3>
                  <p className="spotlight-desc">{project.summary[locale]}</p>
                  <div className="spotlight-actions">
                    <button
                      type="button"
                      className="btn btn-surface"
                      onClick={(e) => onSelectProject(project.slug, e.currentTarget)}
                    >
                      {copy.inspectDossier}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
```

Create `src/components/SystemsLedger.tsx`:
```tsx
import { useMemo, useRef, useState } from 'react';
import type { DomainKey, Locale, ProjectDossier, ProjectStatus, UiCopy } from '../data/types';

interface SystemsLedgerProps {
  locale: Locale;
  copy: UiCopy;
  projects: readonly ProjectDossier[];
  domainCounts: Record<DomainKey, number>;
  onSelectProject: (slug: string, trigger: HTMLElement | null) => void;
}

const DOMAIN_ORDER: readonly DomainKey[] = ['all', 'agents', 'voice-media', 'ml-infra'];

function statusTone(status: ProjectStatus): 'ok' | 'info' {
  return status === 'live' || status === 'active' ? 'ok' : 'info';
}

export function SystemsLedger({
  locale,
  copy,
  projects,
  domainCounts,
  onSelectProject,
}: SystemsLedgerProps) {
  const [activeDomain, setActiveDomain] = useState<DomainKey>('all');
  const [query, setQuery] = useState('');
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const filteredProjects = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return projects.filter((project) => {
      if (activeDomain !== 'all' && project.domain !== activeDomain) {
        return false;
      }
      if (!normalized) return true;
      const haystack = [
        project.name,
        project.tagline[locale],
        project.roleNote[locale],
        ...project.stack,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(normalized);
    });
  }, [activeDomain, locale, projects, query]);

  const handleTabKeyDown = (index: number, event: React.KeyboardEvent<HTMLButtonElement>) => {
    let nextIndex = index;
    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % DOMAIN_ORDER.length;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + DOMAIN_ORDER.length) % DOMAIN_ORDER.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = DOMAIN_ORDER.length - 1;
    } else {
      return;
    }
    event.preventDefault();
    const nextDomain = DOMAIN_ORDER[nextIndex];
    setActiveDomain(nextDomain);
    tabRefs.current[nextIndex]?.focus();
  };

  const resetFilters = () => {
    setActiveDomain('all');
    setQuery('');
  };

  return (
    <section id="systems" className="ledger-section" aria-labelledby="ledger-heading">
      <div className="container">
        <div className="section-header">
          <h2 id="ledger-heading" className="section-title">
            {copy.ledgerTitle}
          </h2>
          <p className="section-subtitle">{copy.ledgerSubtitle}</p>
        </div>

        <div className="ledger-controls">
          <div className="filter-tablist" role="tablist" aria-label={copy.ledgerTitle}>
            {DOMAIN_ORDER.map((domain, index) => {
              const selected = activeDomain === domain;
              return (
                <button
                  key={domain}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  tabIndex={selected ? 0 : -1}
                  className="filter-tab"
                  onClick={() => setActiveDomain(domain)}
                  onKeyDown={(e) => handleTabKeyDown(index, e)}
                >
                  <span className="filter-tab-text">
                    {copy.domainLabels[domain]} ({domainCounts[domain]})
                  </span>
                </button>
              );
            })}
          </div>

          <div className="search-field">
            <label htmlFor="system-search" className="search-label">
              {copy.searchLabel}
            </label>
            <div className="search-input-wrap">
              <input
                id="system-search"
                type="search"
                className="search-input"
                value={query}
                placeholder={copy.searchPlaceholder}
                onChange={(e) => setQuery(e.target.value)}
              />
              {query.length > 0 && (
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => setQuery('')}
                  aria-label={copy.clearSearchLabel}
                >
                  {copy.clearSearchLabel}
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="ledger-status-bar" aria-live="polite" aria-atomic="true">
          <span>
            {copy.countPrefix} {filteredProjects.length} {copy.countMiddle} {projects.length}{' '}
            {copy.countSuffix}
          </span>
        </div>

        {filteredProjects.length === 0 ? (
          <div className="empty-state">
            <p className="empty-state-text">
              {copy.emptyStatePrefix} &ldquo;{query.trim()}&rdquo; {copy.emptyStateMiddle}{' '}
              <strong>{copy.domainLabels[activeDomain]}</strong>.
            </p>
            <button type="button" className="btn btn-primary" onClick={resetFilters}>
              {copy.resetFiltersLabel}
            </button>
          </div>
        ) : (
          <ul className="ledger-list">
            {filteredProjects.map((project) => {
              const tone = statusTone(project.status);
              return (
                <li key={project.slug} className="ledger-row">
                  <div className="ledger-row-main">
                    <span className="ledger-index">{project.index}</span>
                    <div className="ledger-title-group">
                      <span className="ledger-name">{project.name}</span>
                      <span className="ledger-tagline">{project.tagline[locale]}</span>
                      {(project.status === 'fork-localization' || project.isLocalOnly) && (
                        <span className="ledger-role-note">{project.roleNote[locale]}</span>
                      )}
                    </div>
                  </div>

                  <div className="ledger-meta-group">
                    <span className="status-label" data-tone={tone}>
                      <span className={`status-dot status-dot-${tone}`} aria-hidden="true" />
                      {copy.statusLabels[project.status]}
                    </span>
                    {project.stack.slice(0, 3).map((tech) => (
                      <span key={tech} className="stack-tag">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="ledger-action">
                    <button
                      type="button"
                      className="btn btn-surface"
                      aria-label={`${copy.inspectDossier}: ${project.name}`}
                      onClick={(e) => onSelectProject(project.slug, e.currentTarget)}
                    >
                      {copy.inspectDossier}
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}
```

- [ ] **Step 4: Run tests to verify they pass**

Run: `npx vitest run src/__tests__/ledger-spotlight.test.tsx`
Expected: PASS (2 tests passing).

- [ ] **Step 5: Commit FlagshipSpotlight and SystemsLedger**

```bash
git add src/components/FlagshipSpotlight.tsx src/components/SystemsLedger.tsx src/__tests__/ledger-spotlight.test.tsx
git commit -m "feat: add asymmetric FlagshipSpotlight and filterable SystemsLedger"
```

---

### Task 6: ArchitectureDiagram, DossierDrawer, CapabilitiesSection, Footer & Full App Shell

**Files:**
- Create: `src/components/ArchitectureDiagram.tsx`
- Create: `src/components/DossierDrawer.tsx`
- Create: `src/components/CapabilitiesSection.tsx`
- Create: `src/components/Footer.tsx`
- Modify: `src/App.tsx`
- Test: `src/__tests__/app.test.tsx`

**Interfaces:**
- Consumes: `Locale`, `ProjectDossier`, `CapabilityPillar`, `ArchitectureGraph`, `UiCopy` (`src/data/types.ts`), `CAPABILITY_PILLARS`, `DOMAIN_COUNTS`, `PROJECTS` (`src/data/projects.ts`), `UI_COPY` (`src/data/i18n.ts`), `useLocale`, `useDossierHash`.
- Produces:
  - `ArchitectureDiagram({ graph, title }: { graph: ArchitectureGraph; title: string })`
  - `DossierDrawer({ project, allProjects, locale, copy, onClose, onSelectProject }: { project: ProjectDossier | null; allProjects: readonly ProjectDossier[]; locale: Locale; copy: UiCopy; onClose: () => void; onSelectProject: (slug: string) => void })`
  - `CapabilitiesSection({ locale, copy, pillars, projects, onSelectProject }: { locale: Locale; copy: UiCopy; pillars: readonly CapabilityPillar[]; projects: readonly ProjectDossier[]; onSelectProject: (slug: string, trigger: HTMLElement | null) => void })`
  - `Footer({ copy }: { copy: UiCopy })`
  - `App()`

- [ ] **Step 1: Write failing full-app integration tests (`src/__tests__/app.test.tsx`)**

```tsx
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from '../App';

describe('Full AI Portfolio App Integration', () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.location.hash = '';
    document.documentElement.lang = 'en';
  });

  it('opens DossierDrawer from ledger, navigates Prev/Next, copies link, and restores focus on Escape', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    });

    render(<App />);

    const triggerBtn = screen.getByRole('button', { name: 'Inspect Dossier: Kantor AI' });
    triggerBtn.focus();
    fireEvent.click(triggerBtn);

    const dialog = screen.getByRole('dialog');
    expect(dialog).toBeInTheDocument();
    expect(window.location.hash).toBe('#project/kantor-ai');

    fireEvent.click(screen.getByRole('button', { name: 'Next' }));
    expect(window.location.hash).toBe('#project/noir-app');
    expect(dialog).toHaveTextContent('Noir App');

    fireEvent.click(screen.getByRole('button', { name: 'Copy Dossier Link' }));
    await waitFor(() => {
      expect(writeText).toHaveBeenCalledTimes(1);
    });
    expect(dialog).toHaveTextContent('Dossier link copied to clipboard.');

    fireEvent.keyDown(dialog, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(window.location.hash).toBe('');
    expect(triggerBtn).toHaveFocus();
  });

  it('toggles language EN -> ID across headings, capabilities, and local prototype notice', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'ID' }));

    expect(document.documentElement.lang).toBe('id');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Sistem AI yang dirancang dari spesifikasi hingga runtime produksi.'
    );

    fireEvent.click(
      screen.getByRole('button', { name: 'Buka Dossier: Trading AI: XAUUSD RSI Gatekeeper' })
    );
    expect(screen.getByRole('dialog')).toHaveTextContent(
      'Repositori lokal (prototipe privat, tidak dipublikasikan di GitHub).'
    );
  });

  it('shows recovery alert when loaded with an invalid #project/<unknown> hash', () => {
    window.location.hash = '#project/unknown-repo';
    render(<App />);

    expect(screen.getByRole('alert')).toHaveTextContent('unknown-repo');
    fireEvent.click(screen.getByRole('button', { name: 'View All Systems' }));
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    expect(window.location.hash).toBe('');
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/__tests__/app.test.tsx`
Expected: FAIL because `DossierDrawer`, `ArchitectureDiagram`, `CapabilitiesSection`, `Footer`, and updated `App.tsx` do not exist yet.

- [ ] **Step 3: Implement `ArchitectureDiagram.tsx`, `DossierDrawer.tsx`, `CapabilitiesSection.tsx`, `Footer.tsx`, and `App.tsx`**

Create `src/components/ArchitectureDiagram.tsx`:
```tsx
import type { ArchitectureGraph } from '../data/types';

interface ArchitectureDiagramProps {
  graph: ArchitectureGraph;
  title: string;
}

function toneStroke(tone?: 'gold' | 'ok' | 'info' | 'default'): string {
  switch (tone) {
    case 'gold':
      return '#E8B84B';
    case 'ok':
      return '#3FB950';
    case 'info':
      return '#79C0FF';
    default:
      return '#657589';
  }
}

export function ArchitectureDiagram({ graph, title }: ArchitectureDiagramProps) {
  const colWidth = 152;
  const rowHeight = 76;
  const boxW = 132;
  const boxH = 54;
  const padX = 16;
  const padY = 16;

  const svgWidth = Math.max(320, padX * 2 + (graph.cols - 1) * colWidth + boxW);
  const svgHeight = Math.max(88, padY * 2 + (graph.rows - 1) * rowHeight + boxH);

  const nodePos = new Map<string, { x: number; y: number }>();
  for (const node of graph.nodes) {
    nodePos.set(node.id, {
      x: padX + node.col * colWidth,
      y: padY + node.row * rowHeight,
    });
  }

  return (
    <div className="arch-diagram-box">
      <svg
        viewBox={`0 0 ${svgWidth} ${svgHeight}`}
        className="arch-diagram-svg"
        role="img"
        aria-label={`${title} architecture diagram`}
      >
        <defs>
          <marker
            id="arch-arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#657589" />
          </marker>
        </defs>

        {graph.edges.map((edge) => {
          const from = nodePos.get(edge.from);
          const to = nodePos.get(edge.to);
          if (!from || !to) return null;

          const sameRow = from.y === to.y;
          const x1 = sameRow ? from.x + boxW : from.x + boxW / 2;
          const y1 = sameRow ? from.y + boxH / 2 : from.y + boxH;
          const x2 = sameRow ? to.x : to.x + boxW / 2;
          const y2 = sameRow ? to.y + boxH / 2 : to.y;

          return (
            <line
              key={`${edge.from}->${edge.to}`}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="#657589"
              strokeWidth="1.5"
              markerEnd="url(#arch-arrow)"
            />
          );
        })}

        {graph.nodes.map((node) => {
          const pos = nodePos.get(node.id);
          if (!pos) return null;
          return (
            <g key={node.id}>
              <rect
                x={pos.x}
                y={pos.y}
                width={boxW}
                height={boxH}
                rx="5"
                fill="#121820"
                stroke={toneStroke(node.tone)}
                strokeWidth="1.5"
              />
              <text
                x={pos.x + boxW / 2}
                y={pos.y + 23}
                textAnchor="middle"
                fill="#E6EDF3"
                fontSize="10.5"
                fontWeight="600"
                fontFamily="JetBrains Mono, monospace"
              >
                {node.label}
              </text>
              {node.sublabel && (
                <text
                  x={pos.x + boxW / 2}
                  y={pos.y + 39}
                  textAnchor="middle"
                  fill="#919CA8"
                  fontSize="8.5"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {node.sublabel}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
```

Create `src/components/DossierDrawer.tsx`:
```tsx
import { useEffect, useRef, useState } from 'react';
import type { Locale, ProjectDossier, ProjectStatus, UiCopy } from '../data/types';
import { ArchitectureDiagram } from './ArchitectureDiagram';

interface DossierDrawerProps {
  project: ProjectDossier | null;
  allProjects: readonly ProjectDossier[];
  locale: Locale;
  copy: UiCopy;
  onClose: () => void;
  onSelectProject: (slug: string) => void;
}

function statusTone(status: ProjectStatus): 'ok' | 'info' {
  return status === 'live' || status === 'active' ? 'ok' : 'info';
}

export function DossierDrawer({
  project,
  allProjects,
  locale,
  copy,
  onClose,
  onSelectProject,
}: DossierDrawerProps) {
  const panelRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle');

  useEffect(() => {
    setCopyStatus('idle');
  }, [project?.slug]);

  useEffect(() => {
    if (!project) return;
    closeBtnRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== 'Tab' || !panelRef.current) return;

      const focusable = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const panelEl = panelRef.current;
    panelEl?.addEventListener('keydown', handleKeyDown);
    return () => {
      panelEl?.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const currentIdx = allProjects.findIndex((item) => item.slug === project.slug);
  const prevProject =
    allProjects[(currentIdx - 1 + allProjects.length) % allProjects.length];
  const nextProject = allProjects[(currentIdx + 1) % allProjects.length];
  const tone = statusTone(project.status);

  const handleCopyLink = async () => {
    const shareUrl = `${window.location.origin}${window.location.pathname}#project/${project.slug}`;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(shareUrl);
        setCopyStatus('copied');
        return;
      }
      setCopyStatus('error');
    } catch {
      setCopyStatus('error');
    }
  };

  return (
    <div
      className="drawer-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        ref={panelRef}
        className="drawer-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="dossier-title"
      >
        <div className="drawer-header">
          <div className="drawer-nav-group">
            <button
              type="button"
              className="btn btn-surface"
              onClick={() => onSelectProject(prevProject.slug)}
            >
              {copy.drawerPrev}
            </button>
            <button
              type="button"
              className="btn btn-surface"
              onClick={() => onSelectProject(nextProject.slug)}
            >
              {copy.drawerNext}
            </button>
            <button type="button" className="btn btn-ghost" onClick={handleCopyLink}>
              {copy.drawerCopyLink}
            </button>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            className="btn btn-primary"
            onClick={onClose}
          >
            {copy.drawerClose}
          </button>
        </div>

        <div className="drawer-body">
          <div aria-live="polite" aria-atomic="true">
            {copyStatus === 'copied' && (
              <p className="copy-feedback">{copy.drawerLinkCopied}</p>
            )}
            {copyStatus === 'error' && (
              <p className="copy-feedback">{copy.drawerLinkCopyError}</p>
            )}
          </div>

          <div>
            <div className="spotlight-meta" style={{ marginBottom: '12px' }}>
              <span className="spotlight-index">
                {project.index} / {copy.domainLabels[project.domain]}
              </span>
              <span className="status-label" data-tone={tone}>
                <span className={`status-dot status-dot-${tone}`} aria-hidden="true" />
                {copy.statusLabels[project.status]}
              </span>
            </div>
            <h2 id="dossier-title" className="drawer-title">
              {project.name}
            </h2>
            <p className="spotlight-desc" style={{ marginTop: '8px' }}>
              {project.summary[locale]}
            </p>
          </div>

          <div>
            <h3 className="drawer-section-label">{copy.drawerRoleLabel}</h3>
            <p>{project.roleNote[locale]}</p>
          </div>

          <div>
            <h3 className="drawer-section-label">{copy.drawerArchitectureLabel}</h3>
            <ArchitectureDiagram graph={project.graph} title={project.name} />
          </div>

          <div>
            <h3 className="drawer-section-label">{copy.drawerProblemLabel}</h3>
            <p className="spotlight-desc">{project.problem[locale]}</p>
          </div>

          <div>
            <h3 className="drawer-section-label">{copy.drawerSolutionLabel}</h3>
            <p>{project.solution[locale]}</p>
          </div>

          <div>
            <h3 className="drawer-section-label">{copy.drawerDecisionsLabel}</h3>
            <ul className="drawer-decisions">
              {project.decisions[locale].map((decision) => (
                <li key={decision} className="drawer-decision-item">
                  {decision}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="drawer-section-label">{copy.drawerStackLabel}</h3>
            <div className="ledger-meta-group">
              {project.stack.map((tech) => (
                <span key={tech} className="stack-tag">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h3 className="drawer-section-label">{copy.drawerLinksLabel}</h3>
            {project.isLocalOnly || project.links.length === 0 ? (
              <p className="local-only-note">{copy.drawerLocalOnlyNotice}</p>
            ) : (
              <div className="drawer-links-row">
                {project.links.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    className={link.kind === 'live' ? 'btn btn-primary' : 'btn btn-surface'}
                  >
                    {link.label[locale]}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
```

Create `src/components/CapabilitiesSection.tsx`:
```tsx
import type { CapabilityPillar, Locale, ProjectDossier, UiCopy } from '../data/types';

interface CapabilitiesSectionProps {
  locale: Locale;
  copy: UiCopy;
  pillars: readonly CapabilityPillar[];
  projects: readonly ProjectDossier[];
  onSelectProject: (slug: string, trigger: HTMLElement | null) => void;
}

export function CapabilitiesSection({
  locale,
  copy,
  pillars,
  projects,
  onSelectProject,
}: CapabilitiesSectionProps) {
  return (
    <section
      id="capabilities"
      className="capabilities-section"
      aria-labelledby="capabilities-heading"
    >
      <div className="container">
        <div className="section-header">
          <h2 id="capabilities-heading" className="section-title">
            {copy.capabilitiesTitle}
          </h2>
          <p className="section-subtitle">{copy.capabilitiesSubtitle}</p>
        </div>

        <div className="capabilities-grid">
          {pillars.map((pillar) => (
            <article key={pillar.id} className="capability-card">
              <h3 className="capability-title">{pillar.title[locale]}</h3>
              <p className="capability-desc">{pillar.description[locale]}</p>

              <div className="capability-proof-row" aria-label={copy.capabilitiesProofLabel}>
                {pillar.projectSlugs.map((slug) => {
                  const project = projects.find((item) => item.slug === slug);
                  if (!project) return null;
                  return (
                    <button
                      key={slug}
                      type="button"
                      className="proof-btn"
                      onClick={(e) => onSelectProject(project.slug, e.currentTarget)}
                    >
                      {project.index} {project.name}
                    </button>
                  );
                })}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
```

Create `src/components/Footer.tsx`:
```tsx
import type { UiCopy } from '../data/types';

interface FooterProps {
  copy: UiCopy;
}

export function Footer({ copy }: FooterProps) {
  return (
    <footer id="contact" className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-lead">
            <h2 className="footer-heading">{copy.footerTitle}</h2>
            <p className="section-subtitle">{copy.footerBody}</p>
            <p className="hero-availability">
              <span className="status-dot status-dot-ok" aria-hidden="true" />
              <span>{copy.availabilityFull}</span>
            </p>
            <div className="hero-cta-row">
              <a
                href="https://github.com/SofyanEkaFebriyanto"
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary"
              >
                {copy.footerPrimaryCta}
              </a>
            </div>
          </div>

          <ul className="footer-links-list">
            <li>
              <a
                href="https://github.com/SofyanEkaFebriyanto"
                target="_blank"
                rel="noreferrer"
                className="footer-link"
              >
                <span>{copy.footerLinks.github}</span>
                <span className="footer-link-meta">github.com/SofyanEkaFebriyanto</span>
              </a>
            </li>
            <li>
              <a
                href="https://sefy.my.id"
                target="_blank"
                rel="noreferrer"
                className="footer-link"
              >
                <span>{copy.footerLinks.website}</span>
                <span className="footer-link-meta">sefy.my.id</span>
              </a>
            </li>
            <li>
              <a
                href="https://tim.sefy.my.id"
                target="_blank"
                rel="noreferrer"
                className="footer-link"
              >
                <span>{copy.footerLinks.kantor}</span>
                <span className="footer-link-meta">tim.sefy.my.id</span>
              </a>
            </li>
            <li>
              <a
                href="https://www.instagram.com/fya.n9"
                target="_blank"
                rel="noreferrer"
                className="footer-link"
              >
                <span>{copy.footerLinks.instagram}</span>
                <span className="footer-link-meta">@fya.n9</span>
              </a>
            </li>
          </ul>
        </div>

        <div className="footer-bottom">
          <span>{copy.footerHallmark}</span>
          <span>{copy.footerOwnerNote}</span>
        </div>
      </div>
    </footer>
  );
}
```

Update `src/App.tsx`:
```tsx
import { useCallback, useRef } from 'react';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { DossierDrawer } from './components/DossierDrawer';
import { FlagshipSpotlight } from './components/FlagshipSpotlight';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { InvalidDossierNotice } from './components/InvalidDossierNotice';
import { SystemsLedger } from './components/SystemsLedger';
import { UI_COPY } from './data/i18n';
import { CAPABILITY_PILLARS, DOMAIN_COUNTS, PROJECTS } from './data/projects';
import { useDossierHash } from './hooks/useDossierHash';
import { useLocale } from './hooks/useLocale';

export function App() {
  const { locale, setLocale, isTransitioning } = useLocale();
  const { activeProject, invalidSlug, openProject, closeProject, dismissInvalidSlug } =
    useDossierHash(PROJECTS);
  const lastTriggerRef = useRef<HTMLElement | null>(null);
  const copy = UI_COPY[locale];

  const handleSelectProject = useCallback(
    (slug: string, trigger: HTMLElement | null) => {
      if (trigger) {
        lastTriggerRef.current = trigger;
      }
      openProject(slug);
    },
    [openProject]
  );

  const handleCloseDrawer = useCallback(() => {
    closeProject();
    const opener = lastTriggerRef.current;
    lastTriggerRef.current = null;
    if (opener && opener.isConnected) {
      window.requestAnimationFrame(() => opener.focus());
    }
  }, [closeProject]);

  return (
    <>
      <a href="#main-content" className="skip-link">
        {copy.skipToMain}
      </a>

      <Header locale={locale} copy={copy} onSetLocale={setLocale} />

      <div className="copy-region" data-transitioning={isTransitioning}>
        <main id="main-content" tabIndex={-1}>
          {invalidSlug && (
            <InvalidDossierNotice
              invalidSlug={invalidSlug}
              copy={copy}
              onReset={dismissInvalidSlug}
            />
          )}

          <Hero
            locale={locale}
            copy={copy}
            projects={PROJECTS}
            activeSlug={activeProject?.slug ?? null}
            onSelectProject={handleSelectProject}
          />

          <FlagshipSpotlight
            locale={locale}
            copy={copy}
            projects={PROJECTS}
            onSelectProject={handleSelectProject}
          />

          <SystemsLedger
            locale={locale}
            copy={copy}
            projects={PROJECTS}
            domainCounts={DOMAIN_COUNTS}
            onSelectProject={handleSelectProject}
          />

          <CapabilitiesSection
            locale={locale}
            copy={copy}
            pillars={CAPABILITY_PILLARS}
            projects={PROJECTS}
            onSelectProject={handleSelectProject}
          />
        </main>

        <Footer copy={copy} />
      </div>

      <DossierDrawer
        project={activeProject}
        allProjects={PROJECTS}
        locale={locale}
        copy={copy}
        onClose={handleCloseDrawer}
        onSelectProject={(slug) => openProject(slug)}
      />
    </>
  );
}

export default App;
```

- [ ] **Step 4: Run entire automated test suite, typecheck, and build**

Run: `npm test && npm run build`
Expected: All 5 test files pass (16 tests total: 5 in `copy-hygiene.test.ts`, 3 in `hooks.test.tsx`, 3 in `hero-header.test.tsx`, 2 in `ledger-spotlight.test.tsx`, 3 in `app.test.tsx`), `tsc --noEmit` exits 0, `vite build` succeeds cleanly.

- [ ] **Step 5: Commit remaining components and App integration**

```bash
git add src/components/ArchitectureDiagram.tsx src/components/DossierDrawer.tsx src/components/CapabilitiesSection.tsx src/components/Footer.tsx src/App.tsx src/__tests__/app.test.tsx
git commit -m "feat: complete DossierDrawer, ArchitectureDiagram, Capabilities, Footer, and App integration"
```

---

### Task 7: Production Build, Real Headless Browser QA (Playwright) & Antislop Delivery Gate

**Files:**
- Verify: `dist/index.html`, `dist/assets/*.woff2`
- Scratch QA script (written in brain scratch dir, never inside repo): verifies rendered DOM in real headless Chromium across viewports.

- [ ] **Step 1: Verify static build output and zero external network assets**

Run: `npm test && npm run build && ls -lh dist dist/assets`
Expected: All 16 tests pass, `dist/index.html` uses relative `./assets/` paths (`base: './'`), `.woff2` font files are bundled inside `dist/assets/`, zero external `<script>` or stylesheet links exist in `dist/index.html`.

- [ ] **Step 2: Start local preview server in background (`npx vite preview --port 4173 --strictPort`)**

Launch preview server with `IsDaemon: true`, then verify `http://127.0.0.1:4173/` responds HTTP 200.

- [ ] **Step 3: Run comprehensive Playwright Chromium QA script across Desktop (`1440x900`), Tablet (`768x1024`), Mobile (`375x812`), and 200% zoom**

Run Python Playwright against `http://127.0.0.1:4173/` to verify and print concrete evidence for:
1. Zero `console.error` and zero `pageerror` events across all flows.
2. Zero horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`) at `1440x900`, `768x1024`, `375x812`, and `200%` text scaling.
3. Every mobile interactive button/link meets `>= 44px` touch target height.
4. Click-through of every interactive control:
   - Header links (`#systems`, `#capabilities`, `#contact`) scroll cleanly.
   - `EN | ID` toggle updates `<html lang>` and visible copy, and persists across reload.
   - Mobile `Menu` button opens/closes nav drawer and closes on `Escape`.
   - Topology node button opens `#project/kantor-ai` drawer.
   - Flagship Spotlight `Inspect Dossier` opens drawer and `Open Live Office` points to `https://sefy.my.id/kantorv3/`.
   - Systems Ledger ARIA tabs (`Agents (3)`, `Voice & Media (2)`, `ML & Infra (3)`, `All (8)`) update live count.
   - Search input filters rows, triggers empty state on unmatched input, and `Reset Filters` restores all 8 systems.
   - Dossier Drawer `Prev`, `Next`, `Copy Dossier Link`, `Close`, and `Escape` all work cleanly and restore focus.
   - Navigating to `#project/unknown-slug` renders `role="alert"` notice and `View All Systems` clears it.
   - Capability proof buttons open the linked project dossier.

- [ ] **Step 4: Stop preview server and generate final Antislop Delivery Gate Report**

Stop the background preview task via `manage_task`, confirm `git status` is clean, and compile the full **PASS/FAIL Delivery Gate** report (Hard Gate, Purpose-Gate, Liveliness, Craftsmanship & Quality Locks) backed by exact command outputs and browser click-through results.
