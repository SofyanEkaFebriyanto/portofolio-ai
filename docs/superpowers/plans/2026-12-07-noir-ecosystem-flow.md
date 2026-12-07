# Noir Ecosystem Hub-and-Spoke Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Refactor the bilingual AI systems engineering portfolio around a 4-system hub-and-spoke ecosystem controlled by Noir App (Armbian STB HG680P + local Obsidian memory + LAN device control), adding bidirectional architecture diagrams and candid ecosystem plus per-project Strengths & Limitations.

**Architecture:** Replace the 8-project generic hub model with a 4-project data model (`hub` vs `controlled`), refactor `EcosystemTopology` into a real Noir App hub-and-spoke diagram, replace `FlagshipSpotlight` with `ControlHubSpotlight`, update `SystemsLedger` to 4 systems with role tabs and component search, add bidirectional arrows to `ArchitectureDiagram`, and integrate structured `+`/`-` Strengths & Limitations panels into both `CapabilitiesSection` and `DossierDrawer`.

**Tech Stack:** Vite 6, React 19, TypeScript 5.7, Semantic CSS Design Tokens (`@fontsource/ibm-plex-sans`, `@fontsource/jetbrains-mono`), Vitest 3 + React Testing Library + jsdom, Playwright/Chromium for real browser QA.

**Spec:** `docs/superpowers/specs/2026-12-07-noir-ecosystem-flow-design.md`

## Global Constraints

- Exactly 4 active projects (`01 noir-app`, `02 kantor-ai`, `03 noirstudio-content-engine`, `04 noirskala`), `DOMAIN_COUNTS = { all: 4, hub: 1, controlled: 3 }`.
- Preserved 3-layer CSS token spine in `src/styles/tokens.css` (zero new palette hues per R-29; `+` uses `--ok #3FB950`, `-` uses `--gold #E8B84B`, paired with explicit text headings, zero decorative colored left stripes).
- Strict EN/ID key parity in `src/data/i18n.ts` and bilingual fields in `src/data/projects.ts`.
- Hard bans (`antislop` + `antislop-copywriting`): zero em dashes (`U+2014`), zero banned R-16 buzzwords (`ai-powered`, `ai powered`, `revolutionary`, `seamless`, `cutting-edge`, `cutting edge`, `next-generation`, `next generation`, `unlock`, `elevate`, `game-changer`, `game changer`, `intelligent`, `ultimate`, `powerful`, `effortless`, `robust`, `revolusioner`, `terdepan`, `tanpa batas`), zero generic CTAs (`get started`, `learn more`, `try now`, `explore`, `discover`), zero fabricated numbers/testimonials/claims, zero dead controls (R-26).
- Responsive 3 states (`<640px`, `640px-1023px`, `>=1024px`), minimum `44x44px` tap targets with `>=8px` spacing, zero horizontal overflow (`scrollWidth <= innerWidth`), `:focus-visible` ring (`2px solid var(--gold)`), `prefers-reduced-motion` support, global `cursor: pointer` on enabled interactive elements.
- **Vitest sandbox pitfall:** Under sandbox CPU contention, parallel jsdom workers can hit Vitest's default 5000ms timeout. Run Vitest commands with `--fileParallelism=false --testTimeout=20000` (e.g., `npx vitest run --fileParallelism=false --testTimeout=20000`).
- **Incremental typecheck note:** Task 1 updates `ProjectDomain`, `ProjectStatus`, `ProjectDossier`, and `UiCopy` before Tasks 2 through 4 update all consuming components. Run targeted `npx vitest run` during Tasks 1 through 3, then run full `npx tsc --noEmit`, full `npx vitest run --fileParallelism=false --testTimeout=20000`, and `npm run build` starting in Task 4 and Task 5.

---

## File Structure

- `index.html` (modify): Update meta description to reflect the 4-system Noir ecosystem (Noir App voice hub, Armbian STB HG680P, Obsidian local memory, Kantor AI, Noir Studio Content Engine, Noirskala).
- `src/data/types.ts` (modify): Define `'hub' | 'controlled'` domains, `'live' | 'active' | 'fork-adaptation'` status, `ArchitectureEdge.bidirectional?`, `ProjectDossier` fields (`coreComponents`, `controlledByNoirApp`, `strengths`, `limitations`), `EcosystemTradeoff`, and extended `UiCopy`.
- `src/data/projects.ts` (modify): Curate the 4 core systems (`01 noir-app`, `02 kantor-ai`, `03 noirstudio-content-engine`, `04 noirskala`), orthogonal 4x2 architecture graphs, `DOMAIN_COUNTS`, 4 aligned `CAPABILITY_PILLARS`, and `ECOSYSTEM_TRADEOFFS`.
- `src/data/i18n.ts` (modify): Complete bilingual EN/ID UI strings matching `UiCopy` with strict key parity.
- `src/components/EcosystemTopology.tsx` (modify): Hub-and-spoke SVG (`01 Noir App` center hub, dashed `Obsidian Memory` and `LAN / Router` infra nodes, 3 controlled engine satellites) + 4 accessible buttons + non-interactive infra context chips.
- `src/components/ControlHubSpotlight.tsx` (create) / `src/components/FlagshipSpotlight.tsx` (delete): Asymmetric Noir App hub blueprint + command routing rail to the 3 controlled engines and static LAN devices specification row.
- `src/components/SystemsLedger.tsx` (modify): Filter tabs (`All (4)`, `Control Hub (1)`, `Controlled Engines (3)`), component/stack search, `Controlled via Noir App` badge, upstream `ARTEX` note on Noirskala, empty state recovery.
- `src/components/ArchitectureDiagram.tsx` (modify): Support `bidirectional` double-ended SVG arrows via `markerStart` + `data-bidirectional` attribute.
- `src/components/DossierDrawer.tsx` (modify): Add `Controlled via Noir App` indicator, `Core Components` list, and 2-column `Strengths & Limitations` grid.
- `src/components/CapabilitiesSection.tsx` (modify): Render 4 capability pillars plus the `Ecosystem Strengths & Limitations` 2-column hairline ledger panel.
- `src/App.tsx` (modify): Wire `ControlHubSpotlight` and pass `tradeoffs={ECOSYSTEM_TRADEOFFS}` to `CapabilitiesSection`.
- `src/styles/layout.css` (modify): Responsive 3-state styling for hub-and-spoke topology, `ControlHubSpotlight`, controlled tags, and `+`/`-` trade-off panels.
- `src/__tests__/copy-hygiene.test.ts` (modify): 7 tests validating 4 projects, domain totals, orthogonal graphs, ARTEX honesty, ecosystem tradeoffs, EN/ID parity, and zero em dashes / buzzwords / generic CTAs.
- `src/__tests__/hooks.test.tsx` (modify): 6 tests validating `useLocale` and `useDossierHash` (including valid `#project/noirskala` and retired `#project/otnay-agent` recovery).
- `src/__tests__/hero-header.test.tsx` (modify): 4 tests validating `Header`, `Hero`, 4-node hub-and-spoke `EcosystemTopology` + non-interactive infra labels, and `InvalidDossierNotice`.
- `src/__tests__/ledger-spotlight.test.tsx` (modify): 3 tests validating `ControlHubSpotlight` and 4-system `SystemsLedger`.
- `src/__tests__/app.test.tsx` (modify): 6 end-to-end integration tests covering `DossierDrawer`, bidirectional edges, EN/ID toggle, retired slug hash recovery, focus trap, and navigation from Spotlight & Capabilities.

---

### Task 1: Typed 4-System Data Model, Bilingual Copy & Hygiene Guard

**Files:**
- Modify: `src/data/types.ts`
- Modify: `src/data/projects.ts`
- Modify: `src/data/i18n.ts`
- Modify: `index.html`
- Test: `src/__tests__/copy-hygiene.test.ts`
- Test: `src/__tests__/hooks.test.tsx`

**Interfaces:**
- Consumes: `src/styles/tokens.css` CSS token meanings (`gold`, `ok`, `info`, `default`).
- Produces:
  - `ProjectDomain = 'hub' | 'controlled'`, `DomainKey = 'all' | ProjectDomain`, `ProjectStatus = 'live' | 'active' | 'fork-adaptation'`
  - `ArchitectureEdge` with `bidirectional?: boolean`
  - `ProjectDossier` with `coreComponents: LocalizedList`, `controlledByNoirApp: boolean`, `strengths: LocalizedList`, `limitations: LocalizedList`, `featured?: 'lead'`
  - `EcosystemTradeoff` (`strengths: LocalizedList`, `limitations: LocalizedList`)
  - `UiCopy` with keys `topologyHubSublabel`, `topologyObsidianLabel`, `topologyLanLabel`, `controlledBadgeLabel`, `spotlightComponentsLabel`, `spotlightRoutingLabel`, `spotlightLanLabel`, `spotlightLanDetail`, `spotlightInfraTag`, `ecosystemTradeoffsTitle`, `ecosystemTradeoffsSubtitle`, `strengthsLabel`, `limitationsLabel`, `drawerComponentsLabel`, `drawerTradeoffsLabel`
  - `PROJECTS` (4 items), `DOMAIN_COUNTS` (`{ all: 4, hub: 1, controlled: 3 }`), `CAPABILITY_PILLARS` (4 items), `ECOSYSTEM_TRADEOFFS`, `UI_COPY`.

- [ ] **Step 1: Write failing tests in `src/__tests__/copy-hygiene.test.ts` and `src/__tests__/hooks.test.tsx`**

Replace `src/__tests__/copy-hygiene.test.ts`:
```ts
import { describe, expect, it } from 'vitest';
import {
  CAPABILITY_PILLARS,
  DOMAIN_COUNTS,
  ECOSYSTEM_TRADEOFFS,
  PROJECTS,
} from '../data/projects';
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
  'intelligent',
  'ultimate',
  'powerful',
  'effortless',
  'robust',
  'revolusioner',
  'terdepan',
  'tanpa batas',
];

const BANNED_GENERIC_CTAS = [
  'get started',
  'learn more',
  'try now',
  'explore',
  'discover',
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
  it('contains exactly 4 core systems matching hub and controlled domain totals', () => {
    expect(PROJECTS).toHaveLength(4);
    expect(PROJECTS.map((p) => p.slug)).toEqual([
      'noir-app',
      'kantor-ai',
      'noirstudio-content-engine',
      'noirskala',
    ]);
    expect(DOMAIN_COUNTS.all).toBe(4);
    expect(DOMAIN_COUNTS.hub).toBe(1);
    expect(DOMAIN_COUNTS.controlled).toBe(3);
    expect(DOMAIN_COUNTS.hub + DOMAIN_COUNTS.controlled).toBe(4);
  });

  it('has zero em dashes and zero banned R-16 buzzwords across all bilingual strings', () => {
    const entries = [
      ...collectStrings(PROJECTS, 'PROJECTS'),
      ...collectStrings(CAPABILITY_PILLARS, 'CAPABILITY_PILLARS'),
      ...collectStrings(ECOSYSTEM_TRADEOFFS, 'ECOSYSTEM_TRADEOFFS'),
      ...collectStrings(UI_COPY, 'UI_COPY'),
    ];

    for (const { path, text } of entries) {
      expect(text, `Em dash found at ${path}`).not.toContain('\u2014');
      const lower = text.toLowerCase();
      for (const word of BANNED_BUZZWORDS) {
        expect(lower, `Banned buzzword "${word}" found at ${path}`).not.toContain(word);
      }
    }
  });

  it('has valid orthogonal architecture graph references, 3 decisions, core components, and tradeoffs per project', () => {
    for (const project of PROJECTS) {
      const nodeMap = new Map(project.graph.nodes.map((n) => [n.id, n]));
      expect(project.decisions.en).toHaveLength(3);
      expect(project.decisions.id).toHaveLength(3);
      expect(project.coreComponents.en.length).toBeGreaterThanOrEqual(3);
      expect(project.coreComponents.id.length).toBeGreaterThanOrEqual(3);
      expect(project.strengths.en).toHaveLength(3);
      expect(project.strengths.id).toHaveLength(3);
      expect(project.limitations.en).toHaveLength(3);
      expect(project.limitations.id).toHaveLength(3);

      for (const edge of project.graph.edges) {
        const fromNode = nodeMap.get(edge.from);
        const toNode = nodeMap.get(edge.to);
        expect(fromNode, `${project.slug} missing source node ${edge.from}`).toBeDefined();
        expect(toNode, `${project.slug} missing target node ${edge.to}`).toBeDefined();
        if (fromNode && toNode) {
          const isOrthogonal = fromNode.row === toNode.row || fromNode.col === toNode.col;
          expect(
            isOrthogonal,
            `${project.slug} non-orthogonal edge ${edge.from}->${edge.to}`
          ).toBe(true);
        }
      }
    }
  });

  it('frames Noirskala upstream ARTEX adaptation honestly and marks controlled engines accurately', () => {
    const noirApp = PROJECTS.find((p) => p.slug === 'noir-app');
    expect(noirApp?.domain).toBe('hub');
    expect(noirApp?.controlledByNoirApp).toBe(false);

    const controlled = PROJECTS.filter((p) => p.domain === 'controlled');
    expect(controlled).toHaveLength(3);
    for (const engine of controlled) {
      expect(engine.controlledByNoirApp).toBe(true);
    }

    const noirskala = PROJECTS.find((p) => p.slug === 'noirskala');
    expect(noirskala?.status).toBe('fork-adaptation');
    expect(noirskala?.roleNote.en).toContain('ARTEX');
    expect(noirskala?.roleNote.id).toContain('ARTEX');

    for (const project of PROJECTS) {
      expect(project.isLocalOnly).toBe(false);
      expect(project.links.length).toBeGreaterThan(0);
    }
  });

  it('defines complete bilingual ecosystem strengths and limitations', () => {
    expect(ECOSYSTEM_TRADEOFFS.strengths.en).toHaveLength(4);
    expect(ECOSYSTEM_TRADEOFFS.strengths.id).toHaveLength(4);
    expect(ECOSYSTEM_TRADEOFFS.limitations.en).toHaveLength(4);
    expect(ECOSYSTEM_TRADEOFFS.limitations.id).toHaveLength(4);
  });

  it('maintains identical top-level and nested key parity between EN and ID UI copy', () => {
    const enKeys = collectStrings(UI_COPY.en).map((entry) => entry.path).sort();
    const idKeys = collectStrings(UI_COPY.id).map((entry) => entry.path).sort();
    expect(enKeys).toEqual(idKeys);
  });

  it('has zero banned generic CTA labels and valid capability pillar project slugs', () => {
    const ctaEntries = [
      ...collectStrings(UI_COPY, 'UI_COPY'),
      ...PROJECTS.flatMap((project) =>
        collectStrings(
          project.links.map((link) => link.label),
          `PROJECTS.${project.slug}.links`
        )
      ),
    ];

    for (const { path, text } of ctaEntries) {
      const normalized = text.trim().toLowerCase();
      expect(
        BANNED_GENERIC_CTAS.includes(normalized),
        `Banned generic CTA "${text}" found at ${path}`
      ).toBe(false);
    }

    const validSlugs = new Set(PROJECTS.map((project) => project.slug));
    for (const pillar of CAPABILITY_PILLARS) {
      expect(pillar.projectSlugs.length).toBeGreaterThan(0);
      for (const slug of pillar.projectSlugs) {
        expect(
          validSlugs.has(slug),
          `Capability pillar "${pillar.id}" references unknown project slug "${slug}"`
        ).toBe(true);
      }
    }
  });
});
```

Update `src/__tests__/hooks.test.tsx`:
```tsx
import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { PROJECTS } from '../data/projects';
import { UI_COPY } from '../data/i18n';
import { useDossierHash } from '../hooks/useDossierHash';
import { useLocale } from '../hooks/useLocale';

describe('useLocale', () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.lang = 'en';
    document.title = '';
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('defaults to English and updates localStorage, html lang, and document title when toggled', () => {
    const { result } = renderHook(() => useLocale());
    expect(result.current.locale).toBe('en');
    expect(document.documentElement.lang).toBe('en');
    expect(document.title).toBe(UI_COPY.en.metaTitle);

    act(() => {
      result.current.toggleLocale();
    });

    expect(result.current.locale).toBe('id');
    expect(window.localStorage.getItem('noir-portfolio-lang')).toBe('id');
    expect(document.documentElement.lang).toBe('id');
    expect(document.title).toBe(UI_COPY.id.metaTitle);
  });

  it('hydrates persisted locale from localStorage and clears isTransitioning after 160ms', () => {
    vi.useFakeTimers();
    window.localStorage.setItem('noir-portfolio-lang', 'id');

    const { result } = renderHook(() => useLocale());
    expect(result.current.locale).toBe('id');
    expect(document.documentElement.lang).toBe('id');
    expect(document.title).toBe(UI_COPY.id.metaTitle);
    expect(result.current.isTransitioning).toBe(false);

    act(() => {
      result.current.setLocale('en');
    });
    expect(result.current.locale).toBe('en');
    expect(result.current.isTransitioning).toBe(true);

    act(() => {
      vi.advanceTimersByTime(160);
    });
    expect(result.current.isTransitioning).toBe(false);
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

  it('flags unknown or retired #project/<slug> hashes cleanly and resets on dismiss', () => {
    window.location.hash = '#project/otnay-agent';
    const { result } = renderHook(() => useDossierHash(PROJECTS));

    expect(result.current.activeProject).toBeNull();
    expect(result.current.invalidSlug).toBe('otnay-agent');

    act(() => {
      result.current.dismissInvalidSlug();
    });

    expect(result.current.invalidSlug).toBeNull();
    expect(window.location.hash).toBe('');
  });

  it('syncs on hashchange events and ignores non-project section hashes', () => {
    window.location.hash = '#systems';
    const { result } = renderHook(() => useDossierHash(PROJECTS));

    expect(result.current.activeProject).toBeNull();
    expect(result.current.invalidSlug).toBeNull();

    act(() => {
      window.location.hash = '#project/noirskala';
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    });

    expect(result.current.activeProject?.slug).toBe('noirskala');
    expect(result.current.invalidSlug).toBeNull();
  });

  it('does not strip non-project section hashes when closeProject is called', () => {
    window.location.hash = '#systems';
    const { result } = renderHook(() => useDossierHash(PROJECTS));

    act(() => {
      result.current.closeProject();
    });

    expect(window.location.hash).toBe('#systems');
  });
});
```

- [ ] **Step 2: Run targeted tests to verify they fail**

Run: `npx vitest run --fileParallelism=false --testTimeout=20000 src/__tests__/copy-hygiene.test.ts src/__tests__/hooks.test.tsx`
Expected: FAIL (`ECOSYSTEM_TRADEOFFS` is undefined, `PROJECTS` length is 8 instead of 4, `otnay-agent` still exists in `PROJECTS`).

- [ ] **Step 3: Implement `src/data/types.ts`, `src/data/projects.ts`, `src/data/i18n.ts`, and `index.html`**

Replace `src/data/types.ts`:
```ts
export type Locale = 'en' | 'id';

export type ProjectDomain = 'hub' | 'controlled';
export type DomainKey = 'all' | ProjectDomain;

export type ProjectStatus = 'live' | 'active' | 'fork-adaptation';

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
  bidirectional?: boolean;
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
  featured?: 'lead';
  isLocalOnly: boolean;
  controlledByNoirApp: boolean;
  roleNote: LocalizedText;
  tagline: LocalizedText;
  summary: LocalizedText;
  problem: LocalizedText;
  solution: LocalizedText;
  coreComponents: LocalizedList;
  decisions: LocalizedList;
  strengths: LocalizedList;
  limitations: LocalizedList;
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

export interface EcosystemTradeoff {
  strengths: LocalizedList;
  limitations: LocalizedList;
}

export interface UiCopy {
  metaTitle: string;
  skipToMain: string;
  navAriaLabel: string;
  langSwitchAriaLabel: string;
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
  topologyHubSublabel: string;
  topologyObsidianLabel: string;
  topologyLanLabel: string;
  invalidHashTitle: string;
  invalidHashBodyPrefix: string;
  invalidHashReset: string;
  dismissLabel: string;
  spotlightTitle: string;
  spotlightSubtitle: string;
  spotlightComponentsLabel: string;
  spotlightRoutingLabel: string;
  spotlightLanLabel: string;
  spotlightLanDetail: string;
  spotlightInfraTag: string;
  controlledBadgeLabel: string;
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
  ecosystemTradeoffsTitle: string;
  ecosystemTradeoffsSubtitle: string;
  strengthsLabel: string;
  limitationsLabel: string;
  drawerPrev: string;
  drawerNext: string;
  drawerCopyLink: string;
  drawerLinkCopied: string;
  drawerLinkCopyError: string;
  drawerClose: string;
  drawerRoleLabel: string;
  drawerComponentsLabel: string;
  drawerProblemLabel: string;
  drawerSolutionLabel: string;
  drawerArchitectureLabel: string;
  architectureDiagramLabel: string;
  drawerDecisionsLabel: string;
  drawerTradeoffsLabel: string;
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

Replace `src/data/projects.ts`:
```ts
import type {
  CapabilityPillar,
  DomainKey,
  EcosystemTradeoff,
  ProjectDossier,
} from './types';

export const PROJECTS: readonly ProjectDossier[] = [
  {
    index: '01',
    slug: 'noir-app',
    name: 'Noir App',
    domain: 'hub',
    status: 'active',
    featured: 'lead',
    isLocalOnly: false,
    controlledByNoirApp: false,
    roleNote: {
      en: 'Author & Systems Architect',
      id: 'Penulis & Arsitek Sistem',
    },
    tagline: {
      en: 'Full-voice AI control hub on Armbian STB HG680P with local Obsidian memory and LAN device control',
      id: 'Pusat kendali AI full-voice di Armbian STB HG680P dengan memori lokal Obsidian dan kontrol perangkat LAN',
    },
    summary: {
      en: 'Inspired by Hermes Agent and operated purely by voice across Web and Android without typing. Its Go noir-brain runs 24/7 on an Armbian STB HG680P homeserver, stores compounding local memory in Obsidian, controls same-router LAN devices, and dispatches commands to Kantor AI, Noir Studio Content Engine, and Noirskala.',
      id: 'Terinspirasi dari Hermes Agent dan dijalankan penuh dengan suara lewat Web dan Android tanpa mengetik. Backend noir-brain berjalan 24/7 di homeserver Armbian STB HG680P, menyimpan memori lokal di Obsidian yang makin terlatih seiring pemakaian, mengendalikan perangkat dalam satu router, serta mengontrol Kantor AI, Noir Studio Content Engine, dan Noirskala.',
    },
    problem: {
      en: 'Desktop and mobile AI assistants force users to retype repetitive context across sessions, rely on text chat bubbles, and sit isolated from local home network machines and separate specialized AI tools.',
      id: 'Asisten AI konvensional memaksa pengguna mengetik ulang konteks di setiap obrolan, bergantung pada antarmuka teks, serta terputus dari perangkat jaringan lokal maupun tools AI lain.',
    },
    solution: {
      en: 'Unified three core components (Web + Android full-voice clients, noir-brain in Go on Armbian STB HG680P, and an LLM reasoning core) with a local Obsidian Markdown memory store and direct bridges to same-router devices plus all three connected AI engines.',
      id: 'Menyatukan tiga komponen utama (klien Web + Android full voice, noir-brain di Go pada Armbian STB HG680P, dan inti LLM) bersama memori lokal Obsidian serta jembatan kendali ke perangkat satu jaringan router dan ketiga engine AI.',
    },
    coreComponents: {
      en: [
        'Web App + Android App (Full Voice)',
        'noir-brain Server (Armbian STB HG680P)',
        'LLM Reasoning Core',
        'Obsidian Local Memory (Hermes-style)',
      ],
      id: [
        'Web App + App Android (Full Voice)',
        'Server noir-brain (Armbian STB HG680P)',
        'Inti Penalaran LLM',
        'Memori Lokal Obsidian (Ala Hermes)',
      ],
    },
    decisions: {
      en: [
        'Deployed noir-brain and all server services 24/7 on an Armbian STB HG680P inside the home router subnet so LAN devices can be reached directly without cloud VPS rent.',
        'Persisted long-term memory locally in Obsidian Markdown so every retrieved or written fact stays transparent, private on local disk, and avoids re-explaining context in new conversations.',
        'Exposed structured tool calling so one voice interface operates local machines as well as Kantor AI, Noir Studio Content Engine, and Noirskala.',
      ],
      id: [
        'Men-deploy noir-brain dan seluruh layanan server 24/7 di Armbian STB HG680P dalam subnet router rumah agar perangkat LAN terkendali langsung tanpa biaya sewa VPS.',
        'Menyimpan memori jangka panjang secara lokal di vault Obsidian sehingga seluruh data yang diambil atau disimpan tetap transparan, aman di mesin lokal, dan obrolan baru tidak perlu mengulang konteks.',
        'Menyediakan tool calling terstruktur agar satu antarmuka suara mengendalikan mesin lokal sekaligus Kantor AI, Noir Studio Content Engine, dan Noirskala.',
      ],
    },
    strengths: {
      en: [
        'Pure voice interaction across Web and Android clients removes keyboard friction during daily machine operation.',
        'Local Obsidian memory compounds with continued usage while keeping all stored context transparent, private, and reusable across conversations.',
        '24/7 Armbian STB HG680P hosting bridges home router devices and all three downstream AI engines from one entry point.',
      ],
      id: [
        'Interaksi full voice lewat Web dan Android menghilangkan kebutuhan mengetik saat mengoperasikan sistem harian.',
        'Memori lokal Obsidian membuat respons makin adaptif seiring pemakaian sambil menjaga seluruh data tetap transparan, aman, dan tidak perlu mengulang konteks.',
        'Deployment 24/7 di Armbian STB HG680P menjangkau perangkat satu router sekaligus mengendalikan ketiga engine AI dari satu pintu.',
      ],
    },
    limitations: {
      en: [
        'Speech-to-text accuracy drops in noisy environments, and exact flags or credentials remain more error-prone by voice than typing.',
        'Direct LAN device control is limited to machines on the same home router subnet unless a private tunnel or VPN is configured.',
        'Giving a voice agent direct machine execution requires strict command guards so misheard transcripts do not trigger destructive actions.',
      ],
      id: [
        'Akurasi pengenalan suara menurun di lingkungan bising dan parameter teknis detail tetap lebih rentan salah dengar dibanding mengetik.',
        'Kendali perangkat lokal terbatas pada jaringan router rumah yang sama jika belum terhubung lewat VPN atau tunnel privat.',
        'Akses langsung agen suara ke mesin menuntut validasi perintah yang ketat agar salah transkrip tidak mengeksekusi aksi berisiko.',
      ],
    },
    stack: ['Go', 'Flutter', 'WebSocket', 'Armbian STB HG680P', 'Obsidian Memory', 'LLM'],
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
        { id: 'voice', label: 'Web + Android', sublabel: 'Full Voice Client', col: 0, row: 0, tone: 'gold' },
        { id: 'brain', label: 'noir-brain', sublabel: 'Armbian STB HG680P', col: 1, row: 0, tone: 'ok' },
        { id: 'obsidian', label: 'Obsidian Memory', sublabel: 'Local Private Vault', col: 1, row: 1, tone: 'info' },
        { id: 'llm', label: 'LLM Core', sublabel: 'Agent Reasoning', col: 2, row: 0, tone: 'info' },
        { id: 'lan', label: 'LAN Devices', sublabel: 'Home Router Network', col: 3, row: 0, tone: 'default' },
        { id: 'engines', label: '3 AI Engines', sublabel: 'Kantor, Studio, Skala', col: 2, row: 1, tone: 'gold' },
      ],
      edges: [
        { from: 'voice', to: 'brain', bidirectional: true },
        { from: 'brain', to: 'obsidian', bidirectional: true },
        { from: 'brain', to: 'llm', bidirectional: true },
        { from: 'llm', to: 'lan' },
        { from: 'llm', to: 'engines' },
      ],
    },
  },
  {
    index: '02',
    slug: 'kantor-ai',
    name: 'Kantor AI',
    domain: 'controlled',
    status: 'live',
    isLocalOnly: false,
    controlledByNoirApp: true,
    roleNote: {
      en: 'Author & Systems Builder',
      id: 'Penulis & Arsitek Sistem',
    },
    tagline: {
      en: 'AI agency housing 180+ specialist agents across divisions, controllable via Noir App',
      id: 'Agensi AI berisi 180+ agent spesialis lintas divisi yang dapat dikontrol lewat Noir App',
    },
    summary: {
      en: 'Operates as a virtual multi-specialist agency storing 180+ dedicated agents across engineering, marketing, analyst, and domain roles around an LLM core. Live runtime states render in a 3D Three.js office and 2D PixiJS stage, and tasks can be dispatched directly from Noir App voice commands.',
      id: 'Beroperasi layaknya agensi yang menyimpan 180+ agent spesialis dari engineer, marketing, analyst, hingga peran lain dengan LLM sebagai komponen utama. Status runtime tampil langsung di kantor 3D Three.js dan panggung PixiJS, serta dapat diperintah lewat suara dari Noir App.',
    },
    problem: {
      en: 'Single general-purpose prompts dilute domain specialization, while background multi-agent runs expose only raw logs that hide team delegation and runtime status.',
      id: 'Satu prompt umum mencampur seluruh peran sehingga kualitas spesialis turun, sementara eksekusi multi-agent di background hanya menyisakan log terminal.',
    },
    solution: {
      en: 'Structured 180+ specialist agent definitions around an LLM dispatcher paired with a Three.js 3D isometric office, PixiJS 9:16 Director mode, and a command API reachable from both web and Noir App.',
      id: 'Menyusun 180+ definisi agent spesialis di atas dispatcher LLM yang terhubung ke kantor isometrik Three.js, mode Director 9:16 PixiJS, dan API perintah dari web maupun Noir App.',
    },
    coreComponents: {
      en: [
        'LLM Agency Core',
        '180+ Specialist Agents (Engineering, Marketing, Analyst, etc.)',
        'Three.js 3D Office & PixiJS Director Stage',
        'Noir App Voice Control Bridge',
      ],
      id: [
        'Inti Agensi LLM',
        '180+ Agent Spesialis (Engineer, Marketing, Analyst, dll.)',
        'Kantor 3D Three.js & Stage Director PixiJS',
        'Jembatan Kontrol Suara Noir App',
      ],
    },
    decisions: {
      en: [
        'Cataloged 180+ role-scoped agent personas (engineering, marketing, analyst, and operations) routed by an LLM command dispatcher.',
        'Mapped real runtime tool states directly to 3D and 2D character animations instead of decorative idle loops.',
        'Accepted natural-language and voice commands from both the web panel and Noir App so agency tasks start hands-free.',
      ],
      id: [
        'Mengorganisasi 180+ persona agent spesialis (engineer, marketing, analyst, dan divisi lain) yang diarahkan dispatcher LLM.',
        'Memetakan status tool runtime nyata langsung ke animasi 3D/2D alih-alih gerak dekoratif.',
        'Menerima perintah dari panel web maupun suara via Noir App sehingga delegasi ke agensi berjalan cepat.',
      ],
    },
    strengths: {
      en: [
        'Separates 180+ specialist roles cleanly so engineering, marketing, and analytical tasks avoid prompt interference.',
        'Visualizes live runtime delegation across divisions in Three.js 3D and PixiJS Director views.',
        'Dispatches tasks directly via voice through Noir App alongside the standalone web command panel.',
      ],
      id: [
        'Memisahkan 180+ peran spesialis sehingga tugas engineering, marketing, dan analisis tidak saling tumpang tindih dalam satu prompt.',
        'Memvisualisasikan alur delegasi dan status aktif agent secara real-time di stage 3D Three.js maupun PixiJS.',
        'Dapat diperintah langsung lewat suara via Noir App maupun panel komando web.',
      ],
    },
    limitations: {
      en: [
        'Coordinating multiple specialist personas increases LLM token consumption, latency, and occasional overlapping outputs.',
        'Engineering and marketing outputs from autonomous agents still require human review before production release.',
        'WebGL 3D office rendering consumes noticeable GPU and battery resources on low-end mobile devices.',
      ],
      id: [
        'Orkestrasi banyak persona spesialis menaikkan konsumsi token LLM, latensi respons, dan risiko output antar-agent tumpang tindih.',
        'Hasil kerja agent di bidang teknis maupun marketing tetap memerlukan verifikasi manusia sebelum dipakai.',
        'Rendering kantor 3D WebGL cukup berat bagi GPU dan baterai perangkat mobile kelas bawah.',
      ],
    },
    stack: ['LLM', 'Three.js', 'WebGL', 'Python', 'TypeScript', 'PixiJS'],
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
        { id: 'cmd', label: 'Noir App / Web', sublabel: 'Voice or NL Command', col: 0, row: 0, tone: 'gold' },
        { id: 'llm', label: 'LLM Agency Core', sublabel: '180+ Specialists', col: 1, row: 0, tone: 'ok' },
        { id: 'snap', label: 'State Snapshot', sublabel: 'Division Telemetry', col: 2, row: 0, tone: 'info' },
        { id: 'office', label: '3D Office UI', sublabel: 'Three.js / WebGL', col: 3, row: 0, tone: 'gold' },
        { id: 'pixi', label: 'Director Mode', sublabel: 'PixiJS 9:16 Stage', col: 2, row: 1, tone: 'default' },
      ],
      edges: [
        { from: 'cmd', to: 'llm' },
        { from: 'llm', to: 'snap' },
        { from: 'snap', to: 'office' },
        { from: 'snap', to: 'pixi' },
      ],
    },
  },
  {
    index: '03',
    slug: 'noirstudio-content-engine',
    name: 'Noir Studio Content Engine',
    domain: 'controlled',
    status: 'active',
    isLocalOnly: false,
    controlledByNoirApp: true,
    roleNote: {
      en: 'Author & Pipeline Engineer',
      id: 'Penulis & Engineer Pipeline',
    },
    tagline: {
      en: 'Creator production engine uniting script, voiceover, and an LLM architect under Noir App control',
      id: 'Engine produksi konten kreator yang menyatukan naskah, voiceover, dan arsitek LLM via Noir App',
    },
    summary: {
      en: 'Built for content creators with three core pillars: script structuring (naskah), voiceover alignment, and an LLM acting as both brain and architect. Typed episode.ts specs compile into frame-accurate Remotion motion graphics with loudness mastering and Noir App voice trigger support.',
      id: 'Dirancang untuk content creator dengan komponen utama naskah, voiceover, dan LLM sebagai otak sekaligus arsiteknya. Spec episode.ts dikompilasi menjadi motion graphics Remotion presisi frame lengkap dengan mastering audio serta dapat dikendalikan lewat Noir App.',
    },
    problem: {
      en: 'Manual timeline editing fractures whenever script wording changes, forcing creators to re-align captions, voiceover timing, and motion cues repeatedly.',
      id: 'Editing timeline manual mudah berantakan setiap kali naskah direvisi sehingga subtitle, voiceover, dan cue animasi harus disesuaikan ulang.',
    },
    solution: {
      en: 'Placed an LLM architect ahead of typed TypeScript episode specs so scripts, voiceover audio tracks, 20 studio shots, and 126 motion recipes compile deterministically in Remotion and can be triggered from Noir App.',
      id: 'Menempatkan arsitek LLM di hulu spec TypeScript agar naskah, trek voiceover, 20 studio shot, dan 126 motion recipe dikompilasi secara deterministik di Remotion dan dapat dipicu dari Noir App.',
    },
    coreComponents: {
      en: [
        'Script Engine (Naskah)',
        'Voiceover Pipeline (ElevenLabs + Mastering)',
        'LLM Brain & Architect',
        'Noir App Voice Control Bridge',
      ],
      id: [
        'Engine Naskah & Struktur Cerita',
        'Pipeline Voiceover (ElevenLabs + Mastering)',
        'LLM sebagai Otak & Arsitek',
        'Jembatan Kontrol Suara Noir App',
      ],
    },
    decisions: {
      en: [
        'Paired typed episode.ts specs with an LLM architect so script edits propagate cleanly across motion timing and captions.',
        'Synchronized voiceover alignment, loudness normalization, 20 reusable studio shots, and 126 motion recipes inside Remotion.',
        'Exposed episode production triggers to Noir App so creators can initiate content workflows via voice.',
      ],
      id: [
        'Memadukan spec TypeScript episode.ts dengan arsitek LLM agar revisi naskah otomatis selaras dengan timing visual dan caption.',
        'Menyelaraskan alignment voiceover, normalisasi loudness, 20 studio shot reusable, dan 126 motion recipe di Remotion.',
        'Membuka trigger produksi episode ke Noir App agar kreator dapat memulai alur konten melalui suara.',
      ],
    },
    strengths: {
      en: [
        'Keeps scripts, voiceover tracks, captions, and Remotion shot timing synchronized in one typed source of truth.',
        'LLM brain plus 20 studio shots and 126 motion recipes cuts repetitive timeline assembly for creators.',
        'Accepts voice-triggered briefs and render commands directly from Noir App.',
      ],
      id: [
        'Menjaga naskah, voiceover, subtitle, dan timing Remotion tetap sinkron dalam satu sumber spec TypeScript.',
        'Peran LLM sebagai otak bersama 20 studio shot dan 126 motion recipe memangkas kerja editing timeline berulang.',
        'Dapat menerima brief dan memicu produksi langsung dari perintah suara Noir App.',
      ],
    },
    limitations: {
      en: [
        'Narrative taste, pacing judgment, and final visual review still depend on human creative direction.',
        'Script generation and voiceover output rely on external LLM and TTS service availability and quotas.',
        'Frame-accurate Remotion rendering demands noticeably more CPU resources than lightweight template video tools.',
      ],
      id: [
        'Rasa cerita, tempo penyampaian, dan kurasi akhir video tetap membutuhkan arahan kreator manusia.',
        'Kualitas dan kelancaran produksi bergantung pada kuota serta kestabilan layanan TTS dan LLM eksternal.',
        'Render video Remotion presisi frame memakan CPU lebih besar dibanding editor template instan.',
      ],
    },
    stack: ['TypeScript', 'Remotion', 'LLM', 'Voiceover / ElevenLabs', 'Python', 'Zernio'],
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
        { id: 'trigger', label: 'Noir App / Brief', sublabel: 'Voice or Spec Input', col: 0, row: 0, tone: 'gold' },
        { id: 'llm', label: 'LLM Architect', sublabel: 'Brain & Story Spec', col: 1, row: 0, tone: 'ok' },
        { id: 'script', label: 'Script & Visuals', sublabel: 'Naskah + Remotion', col: 2, row: 0, tone: 'default' },
        { id: 'vo', label: 'Voiceover Track', sublabel: 'Narration & Loudness', col: 2, row: 1, tone: 'info' },
        { id: 'pub', label: 'Mastered Output', sublabel: 'Creator Publish', col: 3, row: 0, tone: 'gold' },
      ],
      edges: [
        { from: 'trigger', to: 'llm' },
        { from: 'llm', to: 'script' },
        { from: 'script', to: 'vo', bidirectional: true },
        { from: 'script', to: 'pub' },
      ],
    },
  },
  {
    index: '04',
    slug: 'noirskala',
    name: 'Noirskala',
    domain: 'controlled',
    status: 'fork-adaptation',
    isLocalOnly: false,
    controlledByNoirApp: true,
    roleNote: {
      en: 'Active Adaptation & Extension (upstream ARTEX)',
      id: 'Adaptasi & Pengembangan Aktif (upstream ARTEX)',
    },
    tagline: {
      en: 'LLM penetration testing platform targeting vibe-coded websites and bug bounty workflows',
      id: 'Tools penetration testing berbasis LLM untuk mencari celah website hasil vibe coding dan bug bounty',
    },
    summary: {
      en: 'Adapted from upstream ARTEX into a security testing tool focused on finding vulnerabilities in vibe-coded web apps and supporting bug bounty hunting. Combines an LLM security core, Go scan execution, PostgreSQL evidence tracking, bilingual ID/EN UI, and Noir App voice control.',
      id: 'Dikembangkan dari basis upstream ARTEX menjadi platform penetration testing yang berfokus mencari kerentanan pada website hasil vibe coding sekaligus menunjang aktivitas bug bounty. Menggabungkan inti LLM, mesin Go, PostgreSQL, UI bilingual ID/EN, dan kontrol suara lewat Noir App.',
    },
    problem: {
      en: 'Rapidly shipped vibe-coded websites frequently expose misconfigured auth, leaked endpoints, and fragile input validation, while manual recon across targets slows down bug bounty triage.',
      id: 'Banyak website hasil vibe coding dirilis cepat dengan celah autentikasi, endpoint terekspos, dan validasi input yang lemah, sementara pemetaan manual memperlambat proses bug bounty.',
    },
    solution: {
      en: 'Maintained the ARTEX Go backend, PostgreSQL findings store, and asset coverage graph while orienting the LLM core toward vibe-coded application vulnerabilities, full ID/EN UI switching, and Noir App remote command triggers.',
      id: 'Mempertahankan backend Go, penyimpanan temuan PostgreSQL, dan graf aset dari ARTEX sambil mengarahkan inti LLM untuk audit kerentanan web hasil vibe coding, antarmuka ID/EN, dan pemicu perintah dari Noir App.',
    },
    coreComponents: {
      en: [
        'LLM Security Core',
        'Vibe-Coded Web & Bug Bounty Scanner (Go)',
        'PostgreSQL Evidence Store & Asset Coverage Graph',
        'Noir App Voice Control Bridge',
      ],
      id: [
        'Inti Keamanan LLM',
        'Scanner Web Vibe Coding & Bug Bounty (Go)',
        'Penyimpanan Bukti PostgreSQL & Graf Cakupan Aset',
        'Jembatan Kontrol Suara Noir App',
      ],
    },
    decisions: {
      en: [
        'Explicitly preserved upstream ARTEX architectural lineage while adapting probes and LLM prompts for common vibe-coded app weaknesses and bug bounty recon.',
        'Kept bilingual Indonesian/English UI coverage across findings, bucket reviews, and execution traces alongside the force-directed asset coverage graph.',
        'Integrated target launch and status inspection hooks so authorized scans can be triggered via Noir App.',
      ],
      id: [
        'Mendokumentasikan asal upstream ARTEX secara terbuka sambil mengarahkan prompt LLM dan probe untuk celah khas aplikasi vibe coding serta bug bounty.',
        'Menjaga cakupan UI bilingual Indonesia/Inggris pada findings, bucket review, dan execution trace bersama graf cakupan aset force-directed.',
        'Menghubungkan pemicu scan dan pengecekan status target agar pengujian berizin bisa dikontrol lewat Noir App.',
      ],
    },
    strengths: {
      en: [
        'Targets recurring misconfigurations common in vibe-coded web apps to speed up early bug bounty triage.',
        'Combines an LLM security core with Go execution speed, PostgreSQL evidence logs, ID/EN localization, and a visual asset coverage graph.',
        'Supports hands-free scan initiation and status checks through Noir App.',
      ],
      id: [
        'Terfokus pada pola salah konfigurasi yang sering muncul di website hasil vibe coding untuk mempercepat triase bug bounty.',
        'Menggabungkan penalaran LLM dengan backend Go, pencatatan bukti PostgreSQL, UI bilingual ID/EN, dan graf cakupan aset.',
        'Memungkinkan inisiasi dan pemantauan scan pada target berizin langsung dari Noir App.',
      ],
    },
    limitations: {
      en: [
        'LLM-guided probes can yield false positives or miss complex business-logic vulnerabilities, so manual pentester verification remains essential.',
        'Operation is strictly restricted to owned assets or explicitly authorized bug bounty scopes.',
        'Running the full Go, Next.js, PostgreSQL, and Docker stack is heavier to deploy than standalone single-binary CLI scanners.',
      ],
      id: [
        'Pemindaian berbantuan LLM tetap dapat menghasilkan false positive atau melewatkan celah business-logic yang halus sehingga verifikasi manual wajib dilakukan.',
        'Penggunaan hanya diperuntukkan bagi aset milik sendiri atau target dengan izin scope bug bounty yang sah.',
        'Stack Go, Next.js, PostgreSQL, dan Docker lebih berat dijalankan dibanding scanner CLI tunggal.',
      ],
    },
    stack: ['LLM', 'Go', 'Next.js', 'TypeScript', 'PostgreSQL', 'Docker'],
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
        { id: 'trigger', label: 'Noir App / Scope', sublabel: 'Voice or Web Target', col: 0, row: 0, tone: 'gold' },
        { id: 'llm', label: 'LLM Security Core', sublabel: 'Vibe-Code Audit', col: 1, row: 0, tone: 'ok' },
        { id: 'go', label: 'Go Scan Engine', sublabel: 'ARTEX Guard & Probes', col: 2, row: 0, tone: 'info' },
        { id: 'graph', label: 'Coverage Graph', sublabel: 'Next.js ID/EN UI', col: 3, row: 0, tone: 'gold' },
        { id: 'pg', label: 'PostgreSQL', sublabel: 'Findings & Evidence', col: 2, row: 1, tone: 'default' },
      ],
      edges: [
        { from: 'trigger', to: 'llm' },
        { from: 'llm', to: 'go' },
        { from: 'go', to: 'pg', bidirectional: true },
        { from: 'go', to: 'graph' },
      ],
    },
  },
];

export const DOMAIN_COUNTS: Record<DomainKey, number> = {
  all: PROJECTS.length,
  hub: PROJECTS.filter((p) => p.domain === 'hub').length,
  controlled: PROJECTS.filter((p) => p.domain === 'controlled').length,
};

export const CAPABILITY_PILLARS: readonly CapabilityPillar[] = [
  {
    id: 'voice-hub',
    title: {
      en: 'Voice Control Hub & Local Obsidian Memory',
      id: 'Pusat Kendali Suara & Memori Lokal Obsidian',
    },
    description: {
      en: 'Full-voice Web and Android clients backed by a 24/7 Armbian STB HG680P Go server, compounding local Obsidian memory, and home router LAN device execution.',
      id: 'Klien suara penuh di Web dan Android dengan server Go 24/7 di Armbian STB HG680P, memori lokal Obsidian yang terus berkembang, serta kendali perangkat LAN satu router.',
    },
    projectSlugs: ['noir-app'],
  },
  {
    id: 'agency-orchestration',
    title: {
      en: 'Multi-Agent Agency Orchestration',
      id: 'Orkestrasi Agensi Multi-Agent',
    },
    description: {
      en: 'Organizing 180+ specialist agents across engineering, marketing, and analytical roles under an LLM dispatcher with live 3D Three.js and PixiJS runtime visualization.',
      id: 'Mengelola 180+ agent spesialis dari engineer, marketing, hingga analyst di bawah dispatcher LLM dengan visualisasi runtime 3D Three.js dan PixiJS.',
    },
    projectSlugs: ['kantor-ai'],
  },
  {
    id: 'creator-pipeline',
    title: {
      en: 'Code-First Creator Media Engine',
      id: 'Engine Media Kreator Berbasis Kode',
    },
    description: {
      en: 'Combining script composition, voiceover alignment, loudness mastering, and an LLM architect inside typed Remotion video specs controllable from Noir App.',
      id: 'Menyatukan penyusunan naskah, sinkronisasi voiceover, loudness mastering, dan arsitek LLM dalam spec video Remotion yang bisa dipicu dari Noir App.',
    },
    projectSlugs: ['noirstudio-content-engine'],
  },
  {
    id: 'security-pentesting',
    title: {
      en: 'LLM Penetration Testing & Bug Bounty Tooling',
      id: 'Penetration Testing LLM & Tooling Bug Bounty',
    },
    description: {
      en: 'Targeting vulnerability patterns common in vibe-coded websites by pairing an LLM reasoning core with ARTEX Go scanning, PostgreSQL evidence logs, and bilingual ID/EN reporting.',
      id: 'Mendeteksi kerentanan umum pada website hasil vibe coding dengan memadukan penalaran LLM, scanner Go berbasis ARTEX, log bukti PostgreSQL, dan UI bilingual ID/EN.',
    },
    projectSlugs: ['noirskala'],
  },
];

export const ECOSYSTEM_TRADEOFFS: EcosystemTradeoff = {
  strengths: {
    en: [
      'Single voice control plane: one spoken command in Noir App reaches home router LAN devices and triggers Kantor AI, Noir Studio Content Engine, or Noirskala without switching interfaces.',
      'Local, inspectable Obsidian memory: conversation context stays on local disk in Markdown, keeping data transparent, private, and reusable across sessions without repeating setup.',
      'Low-cost 24/7 Armbian STB hosting: running noir-brain on an STB HG680P removes recurring cloud VPS fees while keeping direct access to the local router subnet.',
      'Domain-isolated engines: separating voice control, 180+ agency specialists, creator media, and pentesting prevents tool collisions and bloated single prompts.',
    ],
    id: [
      'Satu pusat kendali suara: satu perintah suara lewat Noir App menjangkau perangkat LAN rumah sekaligus memicu Kantor AI, Noir Studio Content Engine, dan Noirskala tanpa pindah aplikasi.',
      'Memori lokal Obsidian yang transparan: seluruh riwayat dan konteks tersimpan di mesin lokal dalam format Markdown sehingga aman, mudah diaudit, dan tidak perlu mengulang konteks.',
      'Self-hosting 24/7 hemat biaya: menjalankan noir-brain di Armbian STB HG680P menghilangkan biaya sewa VPS rutin dan memberi akses langsung ke jaringan router rumah.',
      'Pemisahan domain per engine: memisahkan kontrol suara, agensi 180+ spesialis, pipeline konten, dan pentesting mencegah tabrakan tool maupun prompt yang terlalu gemuk.',
    ],
  },
  limitations: {
    en: [
      'LAN and homeserver uptime dependency: local device control and Obsidian memory require the HG680P STB and home router to stay online; remote access outside the house requires a VPN or tunnel.',
      'ARM STB compute limits: the HG680P runs orchestration and state servers cleanly, not heavy local LLM weights, so reasoning still relies on external LLM endpoints or separate GPU machines.',
      'Token cost, latency, and model reliability: multi-agent agency workflows, long-form script generation, and security probing remain bounded by external LLM quotas and response latency.',
      'Cross-system maintenance overhead: keeping Noir App tool schemas synchronized across three distinct controlled engines adds integration upkeep whenever an API changes.',
    ],
    id: [
      'Ketergantungan jaringan LAN dan uptime STB: kendali perangkat lokal serta akses memori Obsidian mensyaratkan STB HG680P dan router rumah aktif; akses dari luar rumah butuh VPN atau tunnel.',
      'Keterbatasan komputasi ARM STB: HG680P ideal untuk server dan orkestrasi ringan, bukan memuat bobot LLM besar secara lokal, sehingga penalaran tetap bergantung pada endpoint LLM eksternal atau node GPU lain.',
      'Biaya token, latensi, dan kestabilan LLM: koordinasi 180+ agent, pembuatan naskah panjang, dan pemindaian keamanan bergantung pada kuota serta respons model LLM.',
      'Beban sinkronisasi lintas sistem: perubahan skema perintah atau API pada salah satu engine harus ikut diselaraskan dengan tool bridge di Noir App.',
    ],
  },
};
```

Replace `src/data/i18n.ts`:
```ts
import type { Locale, UiCopy } from './types';

export const UI_COPY: Record<Locale, UiCopy> = {
  en: {
    metaTitle: 'Sofyan Eka Febriyanto | Noir AI Systems Ecosystem',
    skipToMain: 'Skip to main content',
    navAriaLabel: 'Primary navigation',
    langSwitchAriaLabel: 'Language switch',
    navSystems: 'Systems',
    navCapabilities: 'Capabilities',
    navContact: 'Contact',
    menuLabel: 'Menu',
    closeMenuLabel: 'Close',
    availabilityShort: 'Available',
    availabilityFull: 'Available for AI Engineering & Freelance',
    heroTitle: 'Voice-controlled AI ecosystem running on a home Armbian server.',
    heroSummary:
      'Anchored by Noir App on an Armbian STB HG680P with local Obsidian memory and LAN device control, orchestrating Kantor AI (180+ specialists), Noir Studio Content Engine, and Noirskala from one spoken interface.',
    heroPrimaryCta: 'Inspect Systems',
    heroSecondaryCta: 'GitHub Profile',
    topologyTitle: 'NOIR ECOSYSTEM // HUB & SPOKE TOPOLOGY',
    topologyHint: 'Select any system node to inspect its architecture dossier',
    topologyHubLabel: '01 NOIR APP',
    topologyHubSublabel: 'Armbian STB HG680P',
    topologyObsidianLabel: 'Obsidian Local Memory',
    topologyLanLabel: 'Home Router LAN Devices',
    invalidHashTitle: 'Dossier not found',
    invalidHashBodyPrefix: 'No project matches the identifier',
    invalidHashReset: 'View All Systems',
    dismissLabel: 'Dismiss notice',
    spotlightTitle: 'Noir App Control Hub',
    spotlightSubtitle:
      'One full-voice hub on Armbian STB HG680P connecting local Obsidian memory, home LAN devices, and three specialized AI engines.',
    spotlightComponentsLabel: 'Core Hub Components',
    spotlightRoutingLabel: 'Outward Voice Control & Targets',
    spotlightLanLabel: 'Home Router / LAN Devices',
    spotlightLanDetail:
      'Devices sharing the Armbian STB HG680P subnet are controlled directly via Noir App voice commands.',
    spotlightInfraTag: 'Local LAN Context',
    controlledBadgeLabel: 'Controlled via Noir App',
    openLiveOffice: 'Open Live Office',
    inspectDossier: 'Inspect Dossier',
    ledgerTitle: 'Systems Ledger',
    ledgerSubtitle:
      'Four interconnected systems spanning the Noir App voice hub, multi-agent agency work, creator production, and security testing.',
    domainLabels: {
      all: 'All',
      hub: 'Control Hub',
      controlled: 'Controlled Engines',
    },
    searchLabel: 'Filter by name, component, or stack',
    searchPlaceholder: 'e.g. Armbian, Obsidian, Remotion, Pentest',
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
      'fork-adaptation': 'Active Adaptation',
    },
    capabilitiesTitle: 'Engineering Capabilities & Trade-offs',
    capabilitiesSubtitle:
      'Four core engineering disciplines backed by public repositories, paired with candid strengths and operational limitations.',
    capabilitiesProofLabel: 'Inspect proof:',
    ecosystemTradeoffsTitle: 'Ecosystem Strengths & Limitations',
    ecosystemTradeoffsSubtitle:
      'Architectural advantages and practical trade-offs of operating a voice-first local homeserver AI stack.',
    strengthsLabel: 'Strengths',
    limitationsLabel: 'Limitations & Trade-offs',
    drawerPrev: 'Prev',
    drawerNext: 'Next',
    drawerCopyLink: 'Copy Dossier Link',
    drawerLinkCopied: 'Dossier link copied to clipboard.',
    drawerLinkCopyError: 'Copy the URL directly from your browser address bar.',
    drawerClose: 'Close',
    drawerRoleLabel: 'Verified Role',
    drawerComponentsLabel: 'Core Components',
    drawerProblemLabel: 'Engineering Problem',
    drawerSolutionLabel: 'Implemented Solution',
    drawerArchitectureLabel: 'System Architecture Flow',
    architectureDiagramLabel: 'architecture diagram',
    drawerDecisionsLabel: 'Key Technical Decisions',
    drawerTradeoffsLabel: 'Strengths & Limitations',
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
    metaTitle: 'Sofyan Eka Febriyanto | Ekosistem Sistem AI Noir',
    skipToMain: 'Langsung ke konten utama',
    navAriaLabel: 'Navigasi utama',
    langSwitchAriaLabel: 'Pilih bahasa',
    navSystems: 'Sistem',
    navCapabilities: 'Kapabilitas',
    navContact: 'Kontak',
    menuLabel: 'Menu',
    closeMenuLabel: 'Tutup',
    availabilityShort: 'Tersedia',
    availabilityFull: 'Available for AI Engineering & Freelance',
    heroTitle: 'Ekosistem AI kendali suara di atas homeserver Armbian.',
    heroSummary:
      'Berpusat pada Noir App di Armbian STB HG680P dengan memori lokal Obsidian dan kontrol perangkat LAN, mengendalikan Kantor AI (180+ spesialis), Noir Studio Content Engine, dan Noirskala lewat satu antarmuka suara.',
    heroPrimaryCta: 'Lihat Daftar Sistem',
    heroSecondaryCta: 'Profil GitHub',
    topologyTitle: 'EKOSISTEM NOIR // TOPOLOGI HUB & SPOKE',
    topologyHint: 'Pilih node sistem untuk membuka dossier arsitekturnya',
    topologyHubLabel: '01 NOIR APP',
    topologyHubSublabel: 'Armbian STB HG680P',
    topologyObsidianLabel: 'Memori Lokal Obsidian',
    topologyLanLabel: 'Perangkat LAN Router Rumah',
    invalidHashTitle: 'Dossier tidak ditemukan',
    invalidHashBodyPrefix: 'Tidak ada proyek dengan pengenal',
    invalidHashReset: 'Lihat Semua Sistem',
    dismissLabel: 'Tutup notifikasi',
    spotlightTitle: 'Pusat Kendali Noir App',
    spotlightSubtitle:
      'Satu hub suara penuh di Armbian STB HG680P yang menghubungkan memori lokal Obsidian, perangkat LAN rumah, dan tiga engine AI spesialis.',
    spotlightComponentsLabel: 'Komponen Inti Hub',
    spotlightRoutingLabel: 'Rute Kendali Suara & Target',
    spotlightLanLabel: 'Router Rumah / Perangkat LAN',
    spotlightLanDetail:
      'Perangkat pada router dan subnet yang sama dengan STB HG680P dikendalikan langsung lewat perintah suara Noir App.',
    spotlightInfraTag: 'Konteks LAN Lokal',
    controlledBadgeLabel: 'Dikendalikan via Noir App',
    openLiveOffice: 'Buka Kantor Live',
    inspectDossier: 'Buka Dossier',
    ledgerTitle: 'Katalog Sistem AI',
    ledgerSubtitle:
      'Empat sistem saling terhubung mencakup hub suara Noir App, agensi multi-agent, engine produksi kreator, dan pengujian keamanan.',
    domainLabels: {
      all: 'Semua',
      hub: 'Pusat Kendali',
      controlled: 'Engine Terkendali',
    },
    searchLabel: 'Cari berdasarkan nama, komponen, atau stack',
    searchPlaceholder: 'mis. Armbian, Obsidian, Remotion, Pentest',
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
      'fork-adaptation': 'Adaptasi Aktif',
    },
    capabilitiesTitle: 'Kapabilitas Engineering & Trade-off',
    capabilitiesSubtitle:
      'Empat disiplin inti yang terhubung langsung ke repositori nyata, lengkap dengan kelebihan dan batasan operasionalnya.',
    capabilitiesProofLabel: 'Lihat bukti:',
    ecosystemTradeoffsTitle: 'Kelebihan & Kekurangan Ekosistem',
    ecosystemTradeoffsSubtitle:
      'Nilai tambah arsitektur sekaligus batasan praktis menjalankan ekosistem AI berbasis suara di homeserver lokal.',
    strengthsLabel: 'Kelebihan',
    limitationsLabel: 'Kekurangan & Batasan',
    drawerPrev: 'Sebelumnya',
    drawerNext: 'Berikutnya',
    drawerCopyLink: 'Salin Link Dossier',
    drawerLinkCopied: 'Link dossier disalin ke clipboard.',
    drawerLinkCopyError: 'Salin URL langsung dari address bar browser.',
    drawerClose: 'Tutup',
    drawerRoleLabel: 'Peran Terverifikasi',
    drawerComponentsLabel: 'Komponen Utama',
    drawerProblemLabel: 'Masalah Teknis',
    drawerSolutionLabel: 'Solusi yang Dibangun',
    drawerArchitectureLabel: 'Alur Arsitektur Sistem',
    architectureDiagramLabel: 'diagram arsitektur',
    drawerDecisionsLabel: 'Keputusan Teknis Utama',
    drawerTradeoffsLabel: 'Kelebihan & Kekurangan',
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

Update `index.html`:
```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <link
      rel="icon"
      type="image/svg+xml"
      href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='6' fill='%230b0f14'/%3E%3Crect x='5' y='5' width='22' height='22' rx='4' fill='none' stroke='%23e8b84b' stroke-width='2'/%3E%3Cpath d='M11 21V11h3l5 6.5V11h2v10h-3l-5-6.5V21z' fill='%23e8b84b'/%3E%3C/svg%3E"
    />
    <meta
      name="description"
      content="Sofyan Eka Febriyanto: Noir AI ecosystem portfolio covering Noir App voice hub on Armbian STB HG680P with Obsidian local memory, Kantor AI, Noir Studio Content Engine, and Noirskala."
    />
    <title>Sofyan Eka Febriyanto | Noir AI Systems Ecosystem</title>
  </head>
  <body style="background-color: #0b0f14; color: #e6edf3;">
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

- [ ] **Step 4: Run targeted tests to verify they pass**

Run: `npx vitest run --fileParallelism=false --testTimeout=20000 src/__tests__/copy-hygiene.test.ts src/__tests__/hooks.test.tsx`
Expected: PASS (`2 test files`, `13 tests passed`: 7 in `copy-hygiene.test.ts` + 6 in `hooks.test.tsx`).

- [ ] **Step 5: Commit Task 1 changes**

```bash
git add index.html src/data/types.ts src/data/projects.ts src/data/i18n.ts src/__tests__/copy-hygiene.test.ts src/__tests__/hooks.test.tsx
git commit -m "feat: update data model, 4-system Noir ecosystem catalog, and copy hygiene tests"
```

---

### Task 2: Hub-and-Spoke `EcosystemTopology` & `Hero` Verification

**Files:**
- Modify: `src/components/EcosystemTopology.tsx`
- Test: `src/__tests__/hero-header.test.tsx`

**Interfaces:**
- Consumes: `ProjectDossier`, `UiCopy` from `src/data/types.ts`, `Hero.tsx` passing `(projects, activeSlug, copy, onSelectProject)`.
- Produces: `EcosystemTopology({ projects, activeSlug, copy, onSelectProject })` rendering hub-and-spoke SVG (`viewBox="0 0 440 280"`) with `01 NOIR APP` at center, dashed context boxes (`OBSIDIAN MEMORY` & `LAN / ROUTER`), 3 bottom controlled-engine satellites, 4 `<button type="button">` project triggers in `.topology-node-grid`, and static non-interactive infra tags in `.topology-infra-row`.

- [ ] **Step 1: Write failing tests in `src/__tests__/hero-header.test.tsx`**

Replace `src/__tests__/hero-header.test.tsx`:
```tsx
import { fireEvent, render, screen, within } from '@testing-library/react';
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
    expect(document.getElementById('mobile-nav')).not.toBeInTheDocument();
    fireEvent.click(menuBtn);
    expect(menuBtn).toHaveAttribute('aria-expanded', 'true');
    const mobileNav = document.getElementById('mobile-nav');
    expect(mobileNav).toBeInTheDocument();
    expect(within(mobileNav!).getByRole('link', { name: 'Systems' })).toBeInTheDocument();

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(menuBtn).toHaveAttribute('aria-expanded', 'false');
    expect(document.getElementById('mobile-nav')).not.toBeInTheDocument();
    expect(menuBtn).toHaveFocus();
  });

  it('renders single H1 and hub-and-spoke interactive buttons for all 4 projects', () => {
    const onSelectProject = vi.fn();
    render(
      <Hero
        copy={UI_COPY.en}
        projects={PROJECTS}
        activeSlug={null}
        onSelectProject={onSelectProject}
      />
    );

    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    expect(screen.getAllByRole('button')).toHaveLength(4);

    const noirAppNode = screen.getByRole('button', { name: /01.*Noir App/i });
    const noirskalaNode = screen.getByRole('button', { name: /04.*Noirskala/i });
    fireEvent.click(noirAppNode);
    expect(onSelectProject).toHaveBeenCalledWith('noir-app', noirAppNode);
    fireEvent.click(noirskalaNode);
    expect(onSelectProject).toHaveBeenCalledWith('noirskala', noirskalaNode);
  });

  it('renders Obsidian local memory and LAN router context labels as non-interactive topology context', () => {
    render(
      <Hero
        copy={UI_COPY.en}
        projects={PROJECTS}
        activeSlug="noir-app"
        onSelectProject={vi.fn()}
      />
    );

    expect(screen.getByText(UI_COPY.en.topologyObsidianLabel)).toBeInTheDocument();
    expect(screen.getByText(UI_COPY.en.topologyLanLabel)).toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: UI_COPY.en.topologyObsidianLabel })
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: UI_COPY.en.topologyLanLabel })
    ).not.toBeInTheDocument();
  });

  it('renders accessible role="alert" banner for invalid dossier slug and triggers view systems or dismiss', () => {
    const onViewSystems = vi.fn();
    const onDismiss = vi.fn();
    render(
      <InvalidDossierNotice
        invalidSlug="otnay-agent"
        copy={UI_COPY.en}
        onViewSystems={onViewSystems}
        onDismiss={onDismiss}
      />
    );

    const alert = screen.getByRole('alert');
    expect(alert).toHaveTextContent('otnay-agent');
    fireEvent.click(screen.getByRole('button', { name: UI_COPY.en.invalidHashReset }));
    expect(onViewSystems).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole('button', { name: UI_COPY.en.dismissLabel }));
    expect(onDismiss).toHaveBeenCalledTimes(1);
  });
});
```

- [ ] **Step 2: Run `hero-header.test.tsx` to verify it fails**

Run: `npx vitest run --fileParallelism=false --testTimeout=20000 src/__tests__/hero-header.test.tsx`
Expected: FAIL (missing `Obsidian Local Memory` and `Home Router LAN Devices` infra pills in `EcosystemTopology`).

- [ ] **Step 3: Implement hub-and-spoke `src/components/EcosystemTopology.tsx`**

Replace `src/components/EcosystemTopology.tsx`:
```tsx
import { useState } from 'react';
import type { ProjectDossier, UiCopy } from '../data/types';

interface EcosystemTopologyProps {
  projects: readonly ProjectDossier[];
  activeSlug: string | null;
  copy: UiCopy;
  onSelectProject: (slug: string, trigger: HTMLElement | null) => void;
}

const SATELLITE_COORDS: ReadonlyArray<{
  x: number;
  y: number;
  hubX: number;
  hubY: number;
  shortLabel: string;
}> = [
  { x: 76, y: 224, hubX: 176, hubY: 156, shortLabel: 'KANTOR AI' },
  { x: 220, y: 238, hubX: 220, hubY: 156, shortLabel: 'NOIR STUDIO' },
  { x: 364, y: 224, hubX: 264, hubY: 156, shortLabel: 'NOIRSKALA' },
];

export function EcosystemTopology({
  projects,
  activeSlug,
  copy,
  onSelectProject,
}: EcosystemTopologyProps) {
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const [focusedSlug, setFocusedSlug] = useState<string | null>(null);
  const focusSlug = hoveredSlug ?? focusedSlug ?? activeSlug;

  const hubProject = projects.find((project) => project.domain === 'hub') ?? projects[0];
  const satellites = projects.filter((project) => project.domain === 'controlled');
  const isHubActive = hubProject ? focusSlug === hubProject.slug : false;

  return (
    <div className="topology-frame">
      <div className="topology-header">
        <span className="topology-title">{copy.topologyTitle}</span>
        <span className="topology-hint">{copy.topologyHint}</span>
      </div>

      <div className="topology-svg-wrap" aria-hidden="true">
        <svg viewBox="0 0 440 280" className="topology-svg">
          {/* Local Infrastructure Context Nodes (Non-interactive) */}
          <line
            x1={164}
            y1={114}
            x2={94}
            y2={54}
            stroke={isHubActive ? '#79C0FF' : '#324052'}
            strokeWidth={isHubActive ? 1.75 : 1.25}
            strokeDasharray="4 4"
          />
          <rect
            x="18"
            y="14"
            width="152"
            height="40"
            rx="5"
            fill="#121820"
            stroke={isHubActive ? '#79C0FF' : '#5A697B'}
            strokeWidth="1.25"
            strokeDasharray="4 3"
          />
          <text
            x="94"
            y="32"
            textAnchor="middle"
            fill="#E6EDF3"
            fontSize="9.5"
            fontWeight="600"
            fontFamily="JetBrains Mono, monospace"
          >
            OBSIDIAN MEMORY
          </text>
          <text
            x="94"
            y="45"
            textAnchor="middle"
            fill="#919CA8"
            fontSize="8.2"
            fontFamily="JetBrains Mono, monospace"
          >
            Local Private Vault
          </text>

          <line
            x1={276}
            y1={114}
            x2={346}
            y2={54}
            stroke={isHubActive ? '#3FB950' : '#324052'}
            strokeWidth={isHubActive ? 1.75 : 1.25}
            strokeDasharray="4 4"
          />
          <rect
            x="270"
            y="14"
            width="152"
            height="40"
            rx="5"
            fill="#121820"
            stroke={isHubActive ? '#3FB950' : '#5A697B'}
            strokeWidth="1.25"
            strokeDasharray="4 3"
          />
          <text
            x="346"
            y="32"
            textAnchor="middle"
            fill="#E6EDF3"
            fontSize="9.5"
            fontWeight="600"
            fontFamily="JetBrains Mono, monospace"
          >
            LAN / ROUTER
          </text>
          <text
            x="346"
            y="45"
            textAnchor="middle"
            fill="#919CA8"
            fontSize="8.2"
            fontFamily="JetBrains Mono, monospace"
          >
            Same-Subnet Devices
          </text>

          {/* Controlled Satellite Engines */}
          {satellites.map((project, idx) => {
            const pt = SATELLITE_COORDS[idx] ?? {
              x: 220,
              y: 238,
              hubX: 220,
              hubY: 156,
              shortLabel: project.name.toUpperCase(),
            };
            const isHighlighted = focusSlug === project.slug || isHubActive;
            const isDirectFocus = focusSlug === project.slug;
            return (
              <g key={project.slug}>
                <line
                  x1={pt.hubX}
                  y1={pt.hubY}
                  x2={pt.x}
                  y2={pt.y - 10}
                  stroke={isHighlighted ? '#E8B84B' : '#324052'}
                  strokeWidth={isDirectFocus ? 2.25 : isHighlighted ? 1.75 : 1.25}
                />
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={isDirectFocus ? 9 : 7}
                  fill={isDirectFocus ? '#E8B84B' : '#18202B'}
                  stroke={isHighlighted ? '#E8B84B' : '#657589'}
                  strokeWidth={1.5}
                />
                <text
                  x={pt.x}
                  y={pt.y + 22}
                  textAnchor="middle"
                  fill={isDirectFocus ? '#E8B84B' : '#919CA8'}
                  fontSize="9.5"
                  fontWeight={isDirectFocus ? '600' : '500'}
                  fontFamily="JetBrains Mono, monospace"
                >
                  {project.index} {pt.shortLabel}
                </text>
              </g>
            );
          })}

          {/* Center Control Hub: 01 Noir App */}
          <rect
            x="140"
            y="104"
            width="160"
            height="52"
            rx="6"
            fill="#121820"
            stroke={isHubActive ? '#E8B84B' : '#B78A1F'}
            strokeWidth={isHubActive ? '2.25' : '1.5'}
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
          <text
            x="220"
            y="142"
            textAnchor="middle"
            fill="#E8B84B"
            fontSize="8.8"
            fontFamily="JetBrains Mono, monospace"
          >
            {copy.topologyHubSublabel}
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
              onFocus={() => setFocusedSlug(project.slug)}
              onBlur={() => setFocusedSlug(null)}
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

      <div className="topology-infra-row">
        <span className="topology-infra-pill">{copy.topologyObsidianLabel}</span>
        <span className="topology-infra-pill">{copy.topologyLanLabel}</span>
      </div>
    </div>
  );
}
```

- [ ] **Step 4: Run `hero-header.test.tsx` to verify it passes**

Run: `npx vitest run --fileParallelism=false --testTimeout=20000 src/__tests__/hero-header.test.tsx`
Expected: PASS (`1 test file`, `4 tests passed`).

- [ ] **Step 5: Commit Task 2 changes**

```bash
git add src/components/EcosystemTopology.tsx src/__tests__/hero-header.test.tsx
git commit -m "feat: refactor EcosystemTopology to Noir App hub-and-spoke diagram"
```

---

### Task 3: `ControlHubSpotlight` & 4-System `SystemsLedger`

**Files:**
- Create: `src/components/ControlHubSpotlight.tsx`
- Delete: `src/components/FlagshipSpotlight.tsx`
- Modify: `src/components/SystemsLedger.tsx`
- Test: `src/__tests__/ledger-spotlight.test.tsx`

**Interfaces:**
- Consumes: `DomainKey`, `Locale`, `ProjectDossier`, `ProjectStatus`, `UiCopy` from `src/data/types.ts`.
- Produces:
  - `ControlHubSpotlight({ locale, copy, projects, onSelectProject })`
  - `SystemsLedger({ locale, copy, projects, domainCounts, onSelectProject })` with `DOMAIN_ORDER = ['all', 'hub', 'controlled']` and search matching `name`, `tagline[locale]`, `roleNote[locale]`, `coreComponents[locale]`, and `stack`.

- [ ] **Step 1: Write failing tests in `src/__tests__/ledger-spotlight.test.tsx`**

Replace `src/__tests__/ledger-spotlight.test.tsx`:
```tsx
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ControlHubSpotlight } from '../components/ControlHubSpotlight';
import { SystemsLedger } from '../components/SystemsLedger';
import { UI_COPY } from '../data/i18n';
import { DOMAIN_COUNTS, PROJECTS } from '../data/projects';

describe('ControlHubSpotlight & SystemsLedger', () => {
  it('renders ControlHubSpotlight for Noir App with core components, controlled engines, and static LAN row', () => {
    const onSelectProject = vi.fn();
    render(
      <ControlHubSpotlight
        locale="en"
        copy={UI_COPY.en}
        projects={PROJECTS}
        onSelectProject={onSelectProject}
      />
    );

    expect(screen.getByRole('heading', { name: UI_COPY.en.spotlightTitle })).toBeInTheDocument();
    expect(screen.getByText('Web App + Android App (Full Voice)')).toBeInTheDocument();
    expect(screen.getByText('noir-brain Server (Armbian STB HG680P)')).toBeInTheDocument();
    expect(screen.getByText('Obsidian Local Memory (Hermes-style)')).toBeInTheDocument();

    const liveLink = screen.getByRole('link', { name: UI_COPY.en.openLiveOffice });
    expect(liveLink).toHaveAttribute('href', 'https://sefy.my.id/kantorv3/');

    expect(screen.getByText(UI_COPY.en.spotlightLanLabel)).toBeInTheDocument();
    expect(screen.getByText(UI_COPY.en.spotlightLanDetail)).toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: new RegExp(UI_COPY.en.spotlightLanLabel, 'i') })
    ).not.toBeInTheDocument();

    const inspectNoirApp = screen.getByRole('button', {
      name: `${UI_COPY.en.inspectDossier}: Noir App`,
    });
    const inspectKantor = screen.getByRole('button', {
      name: `${UI_COPY.en.inspectDossier}: Kantor AI`,
    });
    const inspectStudio = screen.getByRole('button', {
      name: `${UI_COPY.en.inspectDossier}: Noir Studio Content Engine`,
    });
    const inspectNoirskala = screen.getByRole('button', {
      name: `${UI_COPY.en.inspectDossier}: Noirskala`,
    });

    fireEvent.click(inspectNoirApp);
    expect(onSelectProject).toHaveBeenCalledWith('noir-app', inspectNoirApp);
    fireEvent.click(inspectKantor);
    expect(onSelectProject).toHaveBeenCalledWith('kantor-ai', inspectKantor);
    fireEvent.click(inspectStudio);
    expect(onSelectProject).toHaveBeenCalledWith('noirstudio-content-engine', inspectStudio);
    fireEvent.click(inspectNoirskala);
    expect(onSelectProject).toHaveBeenCalledWith('noirskala', inspectNoirskala);
  });

  it('filters SystemsLedger by ARIA tabs and arrow keys, searches coreComponents and stack, and resets empty state', () => {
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

    const allTab = screen.getByRole('tab', { name: /All \(4\)/i });
    const hubTab = screen.getByRole('tab', { name: /Control Hub \(1\)/i });
    const controlledTab = screen.getByRole('tab', { name: /Controlled Engines \(3\)/i });

    allTab.focus();
    fireEvent.keyDown(allTab, { key: 'ArrowRight' });
    expect(hubTab).toHaveFocus();
    expect(hubTab).toHaveAttribute('aria-selected', 'true');

    fireEvent.keyDown(hubTab, { key: 'End' });
    expect(controlledTab).toHaveFocus();
    fireEvent.keyDown(controlledTab, { key: 'Home' });
    expect(allTab).toHaveFocus();

    fireEvent.click(controlledTab);
    expect(screen.getByText(/Showing 3 of 4 systems/i)).toBeInTheDocument();

    allTab.focus();
    fireEvent.keyDown(allTab, { key: 'ArrowLeft' });
    expect(controlledTab).toHaveFocus();

    fireEvent.click(allTab);
    const search = screen.getByLabelText(UI_COPY.en.searchLabel);
    fireEvent.change(search, { target: { value: 'Armbian' } });
    expect(screen.getByText(/Showing 1 of 4 systems/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: UI_COPY.en.clearSearchLabel }));
    expect(search).toHaveValue('');
    expect(screen.getByText(/Showing 4 of 4 systems/i)).toBeInTheDocument();

    fireEvent.change(search, { target: { value: 'zzzz-no-match' } });
    expect(screen.getByText(/No systems matched/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: UI_COPY.en.resetFiltersLabel }));

    expect(screen.getByText(/Showing 4 of 4 systems/i)).toBeInTheDocument();
    expect(search).toHaveValue('');
  });

  it('displays Controlled via Noir App indicator on controlled engines and upstream ARTEX note on Noirskala', () => {
    render(
      <SystemsLedger
        locale="en"
        copy={UI_COPY.en}
        projects={PROJECTS}
        domainCounts={DOMAIN_COUNTS}
        onSelectProject={vi.fn()}
      />
    );

    expect(screen.getAllByText(UI_COPY.en.controlledBadgeLabel)).toHaveLength(3);
    expect(screen.getByText(/upstream ARTEX/i)).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run `ledger-spotlight.test.tsx` to verify it fails**

Run: `npx vitest run --fileParallelism=false --testTimeout=20000 src/__tests__/ledger-spotlight.test.tsx`
Expected: FAIL (`ControlHubSpotlight` module does not exist yet).

- [ ] **Step 3: Create `src/components/ControlHubSpotlight.tsx`, delete `src/components/FlagshipSpotlight.tsx`, and update `src/components/SystemsLedger.tsx`**

Create `src/components/ControlHubSpotlight.tsx`:
```tsx
import type { Locale, ProjectDossier, ProjectStatus, UiCopy } from '../data/types';

interface ControlHubSpotlightProps {
  locale: Locale;
  copy: UiCopy;
  projects: readonly ProjectDossier[];
  onSelectProject: (slug: string, trigger: HTMLElement | null) => void;
}

function statusTone(status: ProjectStatus): 'ok' | 'info' {
  return status === 'live' || status === 'active' ? 'ok' : 'info';
}

export function ControlHubSpotlight({
  locale,
  copy,
  projects,
  onSelectProject,
}: ControlHubSpotlightProps) {
  const hub = projects.find((project) => project.domain === 'hub') ?? projects[0];
  const controlled = projects.filter((project) => project.domain === 'controlled');

  if (!hub) return null;

  const hubTone = statusTone(hub.status);
  const hubRepoLink = hub.links.find((link) => link.kind === 'github');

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
                {hub.index} / {copy.domainLabels[hub.domain]}
              </span>
              <span className="status-label" data-tone={hubTone}>
                <span className={`status-dot status-dot-${hubTone}`} aria-hidden="true" />
                {copy.statusLabels[hub.status]}
              </span>
            </div>

            <h3 className="spotlight-title">{hub.name}</h3>
            <p className="spotlight-desc">{hub.summary[locale]}</p>

            <div>
              <h4 className="drawer-section-label">{copy.spotlightComponentsLabel}</h4>
              <ul className="hub-components-list">
                {hub.coreComponents[locale].map((component) => (
                  <li key={component} className="hub-component-item">
                    {component}
                  </li>
                ))}
              </ul>
            </div>

            <div className="spotlight-schematic" aria-hidden="true">
              <svg viewBox="0 0 560 92" className="arch-diagram-svg">
                <rect x="8" y="20" width="118" height="52" rx="5" fill="#121820" stroke="#E8B84B" />
                <text
                  x="67"
                  y="43"
                  textAnchor="middle"
                  fill="#E6EDF3"
                  fontSize="10.5"
                  fontFamily="JetBrains Mono, monospace"
                >
                  Voice App
                </text>
                <text
                  x="67"
                  y="59"
                  textAnchor="middle"
                  fill="#919CA8"
                  fontSize="8.8"
                  fontFamily="JetBrains Mono, monospace"
                >
                  Web + Android
                </text>

                <line x1="126" y1="46" x2="152" y2="46" stroke="#657589" strokeWidth="1.5" />
                <rect x="152" y="20" width="128" height="52" rx="5" fill="#121820" stroke="#3FB950" />
                <text
                  x="216"
                  y="43"
                  textAnchor="middle"
                  fill="#E6EDF3"
                  fontSize="10.5"
                  fontFamily="JetBrains Mono, monospace"
                >
                  noir-brain
                </text>
                <text
                  x="216"
                  y="59"
                  textAnchor="middle"
                  fill="#919CA8"
                  fontSize="8.8"
                  fontFamily="JetBrains Mono, monospace"
                >
                  Armbian HG680P
                </text>

                <line x1="280" y1="46" x2="306" y2="46" stroke="#657589" strokeWidth="1.5" />
                <rect x="306" y="20" width="116" height="52" rx="5" fill="#121820" stroke="#79C0FF" />
                <text
                  x="364"
                  y="43"
                  textAnchor="middle"
                  fill="#E6EDF3"
                  fontSize="10.5"
                  fontFamily="JetBrains Mono, monospace"
                >
                  LLM + Obsidian
                </text>
                <text
                  x="364"
                  y="59"
                  textAnchor="middle"
                  fill="#919CA8"
                  fontSize="8.8"
                  fontFamily="JetBrains Mono, monospace"
                >
                  Local Memory
                </text>

                <line x1="422" y1="46" x2="444" y2="46" stroke="#657589" strokeWidth="1.5" />
                <rect x="444" y="20" width="108" height="52" rx="5" fill="#121820" stroke="#E8B84B" />
                <text
                  x="498"
                  y="43"
                  textAnchor="middle"
                  fill="#E6EDF3"
                  fontSize="10.5"
                  fontFamily="JetBrains Mono, monospace"
                >
                  LAN & Engines
                </text>
                <text
                  x="498"
                  y="59"
                  textAnchor="middle"
                  fill="#919CA8"
                  fontSize="8.8"
                  fontFamily="JetBrains Mono, monospace"
                >
                  Devices + 3 AI
                </text>
              </svg>
            </div>

            <div className="spotlight-actions">
              <button
                type="button"
                className="btn btn-primary"
                aria-label={`${copy.inspectDossier}: ${hub.name}`}
                onClick={(e) => onSelectProject(hub.slug, e.currentTarget)}
              >
                {copy.inspectDossier}
              </button>
              {hubRepoLink && (
                <a
                  href={hubRepoLink.url}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-surface"
                >
                  {hubRepoLink.label[locale]}
                </a>
              )}
            </div>
          </article>

          <div className="routing-rail">
            <h3 className="routing-rail-heading">{copy.spotlightRoutingLabel}</h3>

            {controlled.map((engine) => {
              const tone = statusTone(engine.status);
              const liveLink = engine.links.find((link) => link.kind === 'live');
              return (
                <article key={engine.slug} className="routing-row">
                  <div className="spotlight-meta">
                    <span className="spotlight-index">{engine.index}</span>
                    <span className="status-label" data-tone={tone}>
                      <span className={`status-dot status-dot-${tone}`} aria-hidden="true" />
                      {copy.statusLabels[engine.status]}
                    </span>
                  </div>
                  <div className="routing-row-main">
                    <h4 className="routing-row-title">{engine.name}</h4>
                    <p className="routing-row-desc">{engine.tagline[locale]}</p>
                  </div>
                  <div className="routing-row-actions">
                    {liveLink && (
                      <a
                        href={liveLink.url}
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
                      aria-label={`${copy.inspectDossier}: ${engine.name}`}
                      onClick={(e) => onSelectProject(engine.slug, e.currentTarget)}
                    >
                      {copy.inspectDossier}
                    </button>
                  </div>
                </article>
              );
            })}

            <div className="routing-row routing-row-static">
              <div className="spotlight-meta">
                <span className="controlled-tag">{copy.spotlightInfraTag}</span>
              </div>
              <div className="routing-row-main">
                <h4 className="routing-row-title">{copy.spotlightLanLabel}</h4>
                <p className="routing-row-desc">{copy.spotlightLanDetail}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
```

Remove the deprecated `src/components/FlagshipSpotlight.tsx`:
```bash
git rm src/components/FlagshipSpotlight.tsx
```

Replace `src/components/SystemsLedger.tsx`:
```tsx
import { useMemo, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import type { DomainKey, Locale, ProjectDossier, ProjectStatus, UiCopy } from '../data/types';

interface SystemsLedgerProps {
  locale: Locale;
  copy: UiCopy;
  projects: readonly ProjectDossier[];
  domainCounts: Record<DomainKey, number>;
  onSelectProject: (slug: string, trigger: HTMLElement | null) => void;
}

const DOMAIN_ORDER: readonly DomainKey[] = ['all', 'hub', 'controlled'];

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
        ...project.coreComponents[locale],
        ...project.stack,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(normalized);
    });
  }, [activeDomain, locale, projects, query]);

  const handleTabKeyDown = (index: number, event: KeyboardEvent<HTMLButtonElement>) => {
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
                      {(project.controlledByNoirApp || project.status === 'fork-adaptation') && (
                        <div className="ledger-flags-row">
                          {project.controlledByNoirApp && (
                            <span className="controlled-tag">{copy.controlledBadgeLabel}</span>
                          )}
                          {project.status === 'fork-adaptation' && (
                            <span className="ledger-role-note">{project.roleNote[locale]}</span>
                          )}
                        </div>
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

- [ ] **Step 4: Run `ledger-spotlight.test.tsx` to verify it passes**

Run: `npx vitest run --fileParallelism=false --testTimeout=20000 src/__tests__/ledger-spotlight.test.tsx`
Expected: PASS (`1 test file`, `3 tests passed`).

- [ ] **Step 5: Commit Task 3 changes**

```bash
git add -A src/components/ControlHubSpotlight.tsx src/components/FlagshipSpotlight.tsx src/components/SystemsLedger.tsx src/__tests__/ledger-spotlight.test.tsx
git commit -m "feat: replace FlagshipSpotlight with ControlHubSpotlight and update 4-system SystemsLedger"
```

---

### Task 4: Bidirectional `ArchitectureDiagram`, Upgraded `DossierDrawer`, `CapabilitiesSection` Trade-offs & `App` Integration

**Files:**
- Modify: `src/components/ArchitectureDiagram.tsx`
- Modify: `src/components/DossierDrawer.tsx`
- Modify: `src/components/CapabilitiesSection.tsx`
- Modify: `src/App.tsx`
- Test: `src/__tests__/app.test.tsx`

**Interfaces:**
- Consumes: `ECOSYSTEM_TRADEOFFS`, `CAPABILITY_PILLARS`, `DOMAIN_COUNTS`, `PROJECTS` from `src/data/projects.ts`; `ControlHubSpotlight` from `src/components/ControlHubSpotlight.tsx`; `ArchitectureEdge.bidirectional`, `ProjectDossier.coreComponents`, `ProjectDossier.controlledByNoirApp`, `ProjectDossier.strengths`, `ProjectDossier.limitations`, `EcosystemTradeoff` from `src/data/types.ts`.
- Produces: Complete `App` rendering all 5 page bands plus `DossierDrawer` with bidirectional SVG edges, `Core Components`, and per-project `Strengths & Limitations`.

- [ ] **Step 1: Write failing integration tests in `src/__tests__/app.test.tsx`**

Replace `src/__tests__/app.test.tsx`:
```tsx
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from '../App';

describe('Full AI Portfolio App Integration', () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.location.hash = '';
    document.documentElement.lang = 'en';
  });

  it('opens DossierDrawer from ledger, shows core components, tradeoffs, bidirectional SVG edge, Prev/Next, copies link, and restores focus on Escape', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    });

    render(<App />);

    const systemsSection = document.getElementById('systems')!;
    const triggerBtn = within(systemsSection).getByRole('button', {
      name: 'Inspect Dossier: Noir App',
    });
    triggerBtn.focus();
    fireEvent.click(triggerBtn);

    const dialog = screen.getByRole('dialog');
    expect(dialog).toBeInTheDocument();
    expect(window.location.hash).toBe('#project/noir-app');
    expect(dialog).toHaveTextContent('Core Components');
    expect(dialog).toHaveTextContent('Web App + Android App (Full Voice)');
    expect(dialog).toHaveTextContent('Strengths & Limitations');
    expect(dialog.querySelector('line[data-bidirectional="true"]')).toBeInTheDocument();

    const closeBtn = screen.getByRole('button', { name: 'Close' });
    expect(closeBtn).toHaveFocus();

    const nextBtn = screen.getByRole('button', { name: 'Next' });
    nextBtn.focus();
    fireEvent.click(nextBtn);
    expect(window.location.hash).toBe('#project/kantor-ai');
    expect(dialog).toHaveTextContent('Kantor AI');
    expect(dialog).toHaveTextContent('Controlled via Noir App');
    expect(nextBtn).toHaveFocus();
    expect(closeBtn).not.toHaveFocus();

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

  it('toggles language EN -> ID across H1, ecosystem tradeoffs, and Noirskala dossier', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'ID' }));

    expect(document.documentElement.lang).toBe('id');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Ekosistem AI kendali suara di atas homeserver Armbian.'
    );
    expect(
      screen.getByRole('heading', { name: 'Kelebihan & Kekurangan Ekosistem' })
    ).toBeInTheDocument();

    const systemsSection = document.getElementById('systems')!;
    fireEvent.click(
      within(systemsSection).getByRole('button', { name: 'Buka Dossier: Noirskala' })
    );

    const dialog = screen.getByRole('dialog');
    expect(dialog).toHaveTextContent('Dikendalikan via Noir App');
    expect(dialog).toHaveTextContent('upstream ARTEX');
    expect(dialog).toHaveTextContent('Kelebihan & Kekurangan');
    expect(dialog).toHaveTextContent('vibe coding');
  });

  it('shows recovery alert when loaded with a retired or unknown #project/<slug> hash', () => {
    window.location.hash = '#project/otnay-agent';
    render(<App />);

    expect(screen.getByRole('alert')).toHaveTextContent('otnay-agent');
    fireEvent.click(screen.getByRole('button', { name: 'View All Systems' }));
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    expect(window.location.hash).toBe('');
  });

  it('dismisses invalid dossier notice with Dismiss button', () => {
    window.location.hash = '#project/unknown-repo';
    render(<App />);

    expect(screen.getByRole('alert')).toHaveTextContent('unknown-repo');
    fireEvent.click(screen.getByRole('button', { name: 'Dismiss notice' }));
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    expect(window.location.hash).toBe('');
  });

  it('traps Tab and Shift+Tab inside DossierDrawer including when document.body is focused', () => {
    render(<App />);

    const capabilitiesSection = document.getElementById('capabilities')!;
    const proofChip = within(capabilitiesSection).getByRole('button', { name: /02 Kantor AI/i });
    fireEvent.click(proofChip);

    const dialog = screen.getByRole('dialog');
    const prevBtn = within(dialog).getByRole('button', { name: 'Prev' });
    const links = within(dialog).getAllByRole('link');
    const lastFocusable = links[links.length - 1];

    lastFocusable.focus();
    fireEvent.keyDown(document, { key: 'Tab' });
    expect(prevBtn).toHaveFocus();

    prevBtn.focus();
    fireEvent.keyDown(document, { key: 'Tab', shiftKey: true });
    expect(lastFocusable).toHaveFocus();

    (document.activeElement as HTMLElement | null)?.blur();
    expect(document.activeElement).toBe(document.body);
    fireEvent.keyDown(document, { key: 'Tab' });
    expect(prevBtn).toHaveFocus();

    (document.activeElement as HTMLElement | null)?.blur();
    fireEvent.keyDown(document, { key: 'Tab', shiftKey: true });
    expect(lastFocusable).toHaveFocus();
  });

  it('opens dossiers from ControlHubSpotlight routing rows and CapabilitiesSection proof buttons', () => {
    render(<App />);

    const spotlightHeading = screen.getByRole('heading', { name: 'Noir App Control Hub' });
    const spotlightSection = spotlightHeading.closest('section')!;
    fireEvent.click(
      within(spotlightSection).getByRole('button', {
        name: 'Inspect Dossier: Noir Studio Content Engine',
      })
    );
    expect(window.location.hash).toBe('#project/noirstudio-content-engine');
    expect(screen.getByRole('dialog')).toHaveTextContent('Noir Studio Content Engine');

    fireEvent.click(screen.getByRole('button', { name: 'Close' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    const capabilitiesSection = document.getElementById('capabilities')!;
    fireEvent.click(
      within(capabilitiesSection).getByRole('button', { name: /04 Noirskala/i })
    );
    expect(window.location.hash).toBe('#project/noirskala');
    expect(screen.getByRole('dialog')).toHaveTextContent('Noirskala');
  });
});
```

- [ ] **Step 2: Run `app.test.tsx` to verify it fails**

Run: `npx vitest run --fileParallelism=false --testTimeout=20000 src/__tests__/app.test.tsx`
Expected: FAIL (`App.tsx` still imports missing `FlagshipSpotlight`, `CapabilitiesSection` does not render `Ecosystem Strengths & Limitations`, `DossierDrawer` lacks `Core Components` and `Strengths & Limitations`).

- [ ] **Step 3: Update `ArchitectureDiagram.tsx`, `DossierDrawer.tsx`, `CapabilitiesSection.tsx`, and `App.tsx`**

Replace `src/components/ArchitectureDiagram.tsx`:
```tsx
import { useId } from 'react';
import type { ArchitectureGraph } from '../data/types';

interface ArchitectureDiagramProps {
  graph: ArchitectureGraph;
  title: string;
  diagramLabel?: string;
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

export function ArchitectureDiagram({
  graph,
  title,
  diagramLabel = 'architecture diagram',
}: ArchitectureDiagramProps) {
  const markerId = useId();
  const colWidth = 172;
  const rowHeight = 76;
  const boxW = 148;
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
        aria-label={`${title} ${diagramLabel}`}
      >
        <defs>
          <marker
            id={markerId}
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
          let x1: number;
          let y1: number;
          let x2: number;
          let y2: number;

          if (sameRow) {
            if (from.x <= to.x) {
              x1 = from.x + boxW;
              y1 = from.y + boxH / 2;
              x2 = to.x;
              y2 = to.y + boxH / 2;
            } else {
              x1 = from.x;
              y1 = from.y + boxH / 2;
              x2 = to.x + boxW;
              y2 = to.y + boxH / 2;
            }
          } else if (from.y < to.y) {
            x1 = from.x + boxW / 2;
            y1 = from.y + boxH;
            x2 = to.x + boxW / 2;
            y2 = to.y;
          } else {
            x1 = from.x + boxW / 2;
            y1 = from.y;
            x2 = to.x + boxW / 2;
            y2 = to.y + boxH;
          }

          return (
            <line
              key={`${edge.from}->${edge.to}`}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="#657589"
              strokeWidth="1.5"
              data-bidirectional={edge.bidirectional ? 'true' : 'false'}
              markerStart={edge.bidirectional ? `url(#${markerId})` : undefined}
              markerEnd={`url(#${markerId})`}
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

Replace `src/components/DossierDrawer.tsx`:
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
  const wasOpenRef = useRef(false);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle');
  const isOpen = project !== null;

  useEffect(() => {
    setCopyStatus('idle');
  }, [project?.slug]);

  useEffect(() => {
    if (!isOpen) {
      wasOpenRef.current = false;
      return;
    }

    if (!wasOpenRef.current) {
      closeBtnRef.current?.focus();
    }
    wasOpenRef.current = true;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onCloseRef.current();
      }
    };

    const handleTabTrap = (event: KeyboardEvent) => {
      if (event.key !== 'Tab' || !panelRef.current) return;

      const focusable = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;
      if (!panelRef.current.contains(active)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
        return;
      }
      if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleEscape);
    document.addEventListener('keydown', handleTabTrap);
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.removeEventListener('keydown', handleTabTrap);
    };
  }, [isOpen]);

  if (!project) return null;

  const currentIdx = allProjects.findIndex((item) => item.slug === project.slug);
  const hasNav = allProjects.length > 0 && currentIdx !== -1;
  const prevProject = hasNav
    ? allProjects[(currentIdx - 1 + allProjects.length) % allProjects.length]
    : null;
  const nextProject = hasNav ? allProjects[(currentIdx + 1) % allProjects.length] : null;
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
              disabled={!prevProject}
              onClick={() => prevProject && onSelectProject(prevProject.slug)}
            >
              {copy.drawerPrev}
            </button>
            <button
              type="button"
              className="btn btn-surface"
              disabled={!nextProject}
              onClick={() => nextProject && onSelectProject(nextProject.slug)}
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
              <p className="copy-feedback" data-tone="ok">
                {copy.drawerLinkCopied}
              </p>
            )}
            {copyStatus === 'error' && (
              <p className="copy-feedback" data-tone="info">
                {copy.drawerLinkCopyError}
              </p>
            )}
          </div>

          <div>
            <div className="spotlight-meta" style={{ marginBottom: '12px' }}>
              <span className="spotlight-index">
                {project.index} / {copy.domainLabels[project.domain]}
              </span>
              <div className="drawer-status-group">
                {project.controlledByNoirApp && (
                  <span className="controlled-tag">{copy.controlledBadgeLabel}</span>
                )}
                <span className="status-label" data-tone={tone}>
                  <span className={`status-dot status-dot-${tone}`} aria-hidden="true" />
                  {copy.statusLabels[project.status]}
                </span>
              </div>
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
            <h3 className="drawer-section-label">{copy.drawerComponentsLabel}</h3>
            <ul className="drawer-components-list">
              {project.coreComponents[locale].map((component) => (
                <li key={component} className="hub-component-item">
                  {component}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="drawer-section-label">{copy.drawerArchitectureLabel}</h3>
            <ArchitectureDiagram
              graph={project.graph}
              title={project.name}
              diagramLabel={copy.architectureDiagramLabel}
            />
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
            <h3 className="drawer-section-label">{copy.drawerTradeoffsLabel}</h3>
            <div className="drawer-tradeoffs-grid">
              <div className="tradeoffs-col">
                <h4 className="tradeoffs-heading" data-polarity="strength">
                  {copy.strengthsLabel}
                </h4>
                <ul className="tradeoffs-list">
                  {project.strengths[locale].map((item) => (
                    <li key={item} className="tradeoffs-item">
                      <span className="tradeoffs-marker" data-polarity="strength" aria-hidden="true">
                        +
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="tradeoffs-col">
                <h4 className="tradeoffs-heading" data-polarity="limitation">
                  {copy.limitationsLabel}
                </h4>
                <ul className="tradeoffs-list">
                  {project.limitations[locale].map((item) => (
                    <li key={item} className="tradeoffs-item">
                      <span className="tradeoffs-marker" data-polarity="limitation" aria-hidden="true">
                        -
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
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

Replace `src/components/CapabilitiesSection.tsx`:
```tsx
import type {
  CapabilityPillar,
  EcosystemTradeoff,
  Locale,
  ProjectDossier,
  UiCopy,
} from '../data/types';

interface CapabilitiesSectionProps {
  locale: Locale;
  copy: UiCopy;
  pillars: readonly CapabilityPillar[];
  projects: readonly ProjectDossier[];
  tradeoffs: EcosystemTradeoff;
  onSelectProject: (slug: string, trigger: HTMLElement | null) => void;
}

export function CapabilitiesSection({
  locale,
  copy,
  pillars,
  projects,
  tradeoffs,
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

        <div className="tradeoffs-panel">
          <div className="tradeoffs-header">
            <h3 className="tradeoffs-title">{copy.ecosystemTradeoffsTitle}</h3>
            <p className="section-subtitle">{copy.ecosystemTradeoffsSubtitle}</p>
          </div>

          <div className="tradeoffs-grid">
            <div className="tradeoffs-col">
              <h4 className="tradeoffs-heading" data-polarity="strength">
                {copy.strengthsLabel}
              </h4>
              <ul className="tradeoffs-list">
                {tradeoffs.strengths[locale].map((item) => (
                  <li key={item} className="tradeoffs-item">
                    <span className="tradeoffs-marker" data-polarity="strength" aria-hidden="true">
                      +
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="tradeoffs-col">
              <h4 className="tradeoffs-heading" data-polarity="limitation">
                {copy.limitationsLabel}
              </h4>
              <ul className="tradeoffs-list">
                {tradeoffs.limitations[locale].map((item) => (
                  <li key={item} className="tradeoffs-item">
                    <span className="tradeoffs-marker" data-polarity="limitation" aria-hidden="true">
                      -
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
```

Replace `src/App.tsx`:
```tsx
import { useCallback, useRef } from 'react';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { ControlHubSpotlight } from './components/ControlHubSpotlight';
import { DossierDrawer } from './components/DossierDrawer';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { InvalidDossierNotice } from './components/InvalidDossierNotice';
import { SystemsLedger } from './components/SystemsLedger';
import { UI_COPY } from './data/i18n';
import {
  CAPABILITY_PILLARS,
  DOMAIN_COUNTS,
  ECOSYSTEM_TRADEOFFS,
  PROJECTS,
} from './data/projects';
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
      opener.focus();
    }
  }, [closeProject]);

  const handleViewAllSystems = useCallback(() => {
    dismissInvalidSlug();
    document.getElementById('systems')?.scrollIntoView?.({ behavior: 'smooth' });
  }, [dismissInvalidSlug]);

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
              onViewSystems={handleViewAllSystems}
              onDismiss={dismissInvalidSlug}
            />
          )}

          <Hero
            copy={copy}
            projects={PROJECTS}
            activeSlug={activeProject?.slug ?? null}
            onSelectProject={handleSelectProject}
          />

          <ControlHubSpotlight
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
            tradeoffs={ECOSYSTEM_TRADEOFFS}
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

- [ ] **Step 4: Run full typecheck and complete automated test suite**

Run: `npx tsc --noEmit && npx vitest run --fileParallelism=false --testTimeout=20000`
Expected: `tsc --noEmit` exits 0; all 5 test files pass (`26/26` tests: 7 in `copy-hygiene.test.ts`, 6 in `hooks.test.tsx`, 4 in `hero-header.test.tsx`, 3 in `ledger-spotlight.test.tsx`, 6 in `app.test.tsx`).

- [ ] **Step 5: Commit Task 4 changes**

```bash
git add src/components/ArchitectureDiagram.tsx src/components/DossierDrawer.tsx src/components/CapabilitiesSection.tsx src/App.tsx src/__tests__/app.test.tsx
git commit -m "feat: add bidirectional architecture arrows, drawer tradeoffs, and ecosystem strengths/limitations"
```

---

### Task 5: Responsive 3-State CSS (`src/styles/layout.css`) & Production Build

**Files:**
- Modify: `src/styles/layout.css`

**Interfaces:**
- Consumes: CSS tokens in `src/styles/tokens.css`, class hooks rendered by `EcosystemTopology`, `ControlHubSpotlight`, `SystemsLedger`, `CapabilitiesSection`, and `DossierDrawer`.
- Produces: Complete 3-breakpoint responsive styling (`<640px`, `640px-1023px`, `>=1024px`) with zero unused companion rules and zero horizontal overflow.

- [ ] **Step 1: Update `src/styles/layout.css` for topology infra pills, `ControlHubSpotlight`, controlled tags, and `+`/`-` trade-off panels**

In `src/styles/layout.css`:

1. After `.topology-node-domain` (around line 353), add:
```css
.topology-infra-row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  padding-top: var(--space-2);
  border-top: 1px solid var(--border);
}

.topology-infra-pill {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--text-muted);
  padding: 4px 8px;
  border: 1px dashed var(--border-strong);
  border-radius: var(--radius-sm);
  background-color: var(--bg);
}
```

2. Replace `.spotlight-companions` and `.spotlight-companion` (lines 397-411) with:
```css
.hub-components-list,
.drawer-components-list {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--space-2);
}

.hub-component-item {
  font-family: var(--font-mono);
  font-size: 0.8125rem;
  color: var(--text);
  padding: 8px 10px;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  background-color: var(--bg);
}

.routing-rail {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.routing-rail-heading {
  font-family: var(--font-mono);
  font-size: var(--text-meta);
  color: var(--gold);
  font-weight: 600;
}

.routing-row {
  background-color: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: var(--space-4);
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.routing-row-static {
  background-color: var(--bg);
  border-style: dashed;
  border-color: var(--border-strong);
}

.routing-row-main {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
}

.routing-row-title {
  font-size: var(--text-h3);
  line-height: 1.3;
  font-weight: 600;
}

.routing-row-desc {
  color: var(--text-muted);
  font-size: 0.9375rem;
}

.routing-row-actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}

.controlled-tag {
  display: inline-flex;
  align-items: center;
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--info);
  padding: 3px 8px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-surface);
  background-color: var(--bg);
}
```

3. Near `.ledger-role-note` (around line 636), add:
```css
.ledger-flags-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-2);
  margin-top: 2px;
}
```

4. After `.proof-btn:hover` (around line 750), add Ecosystem & Drawer Trade-offs styling:
```css
/* Trade-offs Panel (Capabilities & Drawer) */
.tradeoffs-panel {
  margin-top: var(--space-6);
  background-color: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: var(--space-5);
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.tradeoffs-header {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.tradeoffs-title {
  font-size: var(--text-h3);
  font-weight: 600;
}

.tradeoffs-grid,
.drawer-tradeoffs-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--space-5);
}

.tradeoffs-col {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  padding-top: var(--space-3);
  border-top: 1px solid var(--border);
}

.tradeoffs-heading {
  font-family: var(--font-mono);
  font-size: var(--text-meta);
  font-weight: 600;
}

.tradeoffs-heading[data-polarity='strength'] {
  color: var(--ok);
}

.tradeoffs-heading[data-polarity='limitation'] {
  color: var(--gold);
}

.tradeoffs-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.tradeoffs-item {
  display: flex;
  align-items: flex-start;
  gap: var(--space-2);
  color: var(--text-muted);
  font-size: 0.9375rem;
}

.tradeoffs-marker {
  font-family: var(--font-mono);
  font-weight: 700;
  flex-shrink: 0;
  line-height: 1.5;
}

.tradeoffs-marker[data-polarity='strength'] {
  color: var(--ok);
}

.tradeoffs-marker[data-polarity='limitation'] {
  color: var(--gold);
}
```

5. Near `.drawer-decisions` (around line 818), add:
```css
.drawer-status-group {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-2);
}
```

6. Inside `@media (min-width: 640px)` (around line 999), add multi-column layout rules for components list and trade-off panels:
```css
  .hub-components-list,
  .drawer-components-list,
  .tradeoffs-grid,
  .drawer-tradeoffs-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
```

7. Inside `@media (min-width: 1024px)` (around line 1041), update `.spotlight-grid`:
```css
  .spotlight-grid {
    grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
    align-items: start;
  }
```

- [ ] **Step 2: Run full typecheck, test suite, and production Vite build**

Run: `npx tsc --noEmit && npx vitest run --fileParallelism=false --testTimeout=20000 && npm run build`
Expected:
- `tsc --noEmit` exits 0
- All 5 test files pass (`26/26` tests)
- `npm run build` produces `dist/index.html` and bundled `dist/assets/*.woff2` cleanly with zero warnings or errors.

- [ ] **Step 3: Commit Task 5 changes**

```bash
git add src/styles/layout.css
git commit -m "style: add responsive 3-state CSS for hub topology, ControlHubSpotlight, and tradeoffs"
```

---

### Task 6: Real Headless Browser QA (Playwright/Chromium), WCAG Contrast Check & Antislop Delivery Gate

**Files:**
- Verify: `dist/index.html`, `dist/assets/*`
- Scratch QA script (written in brain scratch dir, never committed inside repo): headless Chromium verification across viewports.

- [ ] **Step 1: Verify WCAG contrast on surface pairings via `antislop-human/contrast-check.py`**

Run:
```bash
python3 /home/sofyan/.agents/skills/antislop-human/contrast-check.py "#3FB950" "#121820"
python3 /home/sofyan/.agents/skills/antislop-human/contrast-check.py "#E8B84B" "#121820"
python3 /home/sofyan/.agents/skills/antislop-human/contrast-check.py "#79C0FF" "#121820"
python3 /home/sofyan/.agents/skills/antislop-human/contrast-check.py "#919CA8" "#121820"
python3 /home/sofyan/.agents/skills/antislop-human/contrast-check.py "#E6EDF3" "#0B0F14"
```
Expected: All 5 pairings print `PASS` (`>= 4.5` normal text and `>= 3.0` large text).

- [ ] **Step 2: Verify built `dist/` contains zero external blocking font/script tags and relative `./assets/` paths**

Run: `cat dist/index.html && ls -lh dist/assets`
Expected: `dist/index.html` references only local `./assets/...` bundles (`base: './'`) and `.woff2` font files are bundled inside `dist/assets/`.

- [ ] **Step 3: Start preview server and run real headless Chromium QA across `1440x900`, `768x1024`, `375x812`, and `200%` text zoom**

Start `npx vite preview --port 4173 --strictPort` with `IsDaemon: true`, then execute a Python Playwright QA script verifying:
1. Zero `console.error` and zero `pageerror` across every state.
2. Zero horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`) on `1440x900`, `768x1024`, `375x812`, and `200%` zoom.
3. All mobile buttons and links meet `>= 44px` height/width target checks with `>= 8px` spacing.
4. Recorded element-by-element click-through:
   - Header links (`#systems`, `#capabilities`, `#contact`) scroll to real destinations.
   - `EN | ID` toggle updates `<html lang>`, hero headline, Control Hub Spotlight, Systems Ledger, Capabilities & Trade-offs, and persists across page reload.
   - Mobile `Menu` button opens/closes mobile navigation and closes on `Escape`.
   - Topology node buttons (`01 Noir App` through `04 Noirskala`) open each dossier; non-interactive `Obsidian Local Memory` and `Home Router LAN Devices` pills are not buttons.
   - `ControlHubSpotlight` `Inspect Dossier` buttons open `01 Noir App`, `02 Kantor AI`, `03 Noir Studio Content Engine`, and `04 Noirskala`; `Open Live Office` points to `https://sefy.my.id/kantorv3/`; static `Home Router / LAN Devices` row has no clickable controls.
   - `SystemsLedger` ARIA tabs (`All (4)`, `Control Hub (1)`, `Controlled Engines (3)`) and `ArrowRight`/`ArrowLeft` update live count; search (`Armbian`, `Pentest`, unmatched query) + empty state `Reset Filters` work.
   - `DossierDrawer` displays `Core Components`, orthogonal `ArchitectureDiagram` with `data-bidirectional="true"` on Noir App, `Strengths & Limitations`, `Prev`, `Next`, `Copy Dossier Link`, `Close`, and `Escape` focus restoration.
   - Loading `#project/otnay-agent` displays `role="alert"` invalid dossier notice and `View All Systems` recovers cleanly.
   - Capabilities proof buttons open matching dossiers and Footer links (`GitHub`, `sefy.my.id`, `tim.sefy.my.id`, `Instagram @fya.n9`) point to valid targets.

- [ ] **Step 4: Stop preview server and produce the mandatory 4-block Antislop Delivery Gate Report**

Stop the daemon preview task cleanly via `manage_task`, confirm `git status -s` is clean, and emit the full PASS/FAIL **Antislop Delivery Gate** report covering Block 1 (Hard Gate), Block 2 (Purpose-Gate), Block 3 (Liveliness), and Block 4 (Craftsmanship & Quality Locks) with concrete recorded evidence.
