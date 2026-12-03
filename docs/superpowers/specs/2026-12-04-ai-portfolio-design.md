# AI Systems Engineering Portfolio Design Specification

**Date:** 2026-12-04
**Owner:** Sofyan Eka Febriyanto (`SofyanEkaFebriyanto`)
**Workspace:** `/home/sofyan/Documents/project/portofolio-ai`
**Status:** Design specification ready for user review

---

## 1. Header & Context

- **Project:** Sofyan Eka Febriyanto AI Systems Engineering Portfolio (`portofolio-ai`)
- **Audience:** Recruiters and technical clients (global and Indonesian) evaluating production AI engineering capability
- **Languages:** Bilingual English (default) and Bahasa Indonesia (`EN | ID` toggle), persisted in `localStorage` (`noir-portfolio-lang`), synced to `<html lang>` and document `<title>`
- **Tech Stack:** Vite + React + TypeScript + Semantic CSS Design Tokens (`@fontsource/ibm-plex-sans`, `@fontsource/jetbrains-mono`, static build with `base: './'` for root domain or GitHub Pages subpath hosting)
- **Design Read (`antislop` Part 3):** Reading this as: AI Systems Engineering portfolio for recruiters and technical clients, in a Noir Systems Dossier (dark obsidian + gold material, ledger + interactive architecture diagrams) style, dial `ENERGY 2 / RHYTHM 3 / MOTION 2`.
- **Active Skills Stack:** `brainstorming`, `antislop` (mode: `DURING`), `antislop-ui`, `antislop-copywriting`, `antislop-human`, `antislop-layoutmobile`, `emil-design-eng`, `design-system`, `performance`, `verification-before-completion`.

---

## 2. Visual System, 3-Layer Tokens & Verified WCAG Contrast

### 2.1 CSS Token Architecture (`src/styles/tokens.css`)

Tokens are organized in three layers: **Primitives** -> **Semantic** -> **Component**, plus explicit motion curves and spacing/radius scales.

#### Core Surface & Text Tokens (WCAG AA Verified via `antislop-human/contrast-check.py`)

| Token | Hex | Contrast Evidence | Usage |
|---|---|---|---|
| `--bg` | `#0B0F14` | Base ground | Page background, primary CTA dark label |
| `--surface` | `#121820` | Surface step +1 | Header, Flagship cards, Dossier Drawer, Capability panels |
| `--surface-2` | `#18202B` | Surface step +2 | Interactive diagram nodes, search input, filter track |
| `--border` | `#26303D` | Structural hairline | Section dividers, ledger row hairlines |
| `--border-strong` | `#5A697B` | `3.42:1` on `--bg` (PASS >=3:1 non-text) | Interactive button/input borders on `--bg` |
| `--border-surface` | `#657589` | `3.79:1` on `--surface` (PASS >=3:1 non-text) | Interactive controls inside `--surface` containers |
| `--text` | `#E6EDF3` | `16.27:1` on `--bg`, `15.10:1` on `--surface`, `13.88:1` on `--surface-2` (PASS) | Primary headings, body copy, ledger titles |
| `--text-muted` | `#919CA8` | `6.89:1` on `--bg`, `6.39:1` on `--surface`, `5.88:1` on `--surface-2` (PASS) | Subtitles, metadata, domain descriptions |
| `--gold` | `#E8B84B` | `10.42:1` on `--bg`, `9.67:1` on `--surface`, `10.42:1` dark text `#0B0F14` on `--gold` (PASS) | Single deliberate accent: primary CTA fill, active ledger marker, topology hub |
| `--gold-dim` | `#B78A1F` | `6.10:1` on `--bg` (PASS) | Accent hover state, active border highlight |
| `--ok` | `#3FB950` | `7.57:1` on `--bg`, `7.02:1` on `--surface` (PASS) | `Live` / `Active` status text & indicator |
| `--info` | `#79C0FF` | `9.88:1` on `--bg`, `9.17:1` on `--surface` (PASS) | `Local R&D` / `Fork & Localization` status indicator |

#### Radii & Spacing Scale

- Radii: `--radius-sm: 4px` (tags, chips, badges), `--radius-md: 6px` (buttons, inputs), `--radius-lg: 8px` (spotlight panels, diagram frame), `--radius-drawer: 10px` (mobile sheet top corners). Zero uniform pill-shaping across the UI (R-11).
- Spacing scale: `--space-1: 4px`, `--space-2: 8px`, `--space-3: 12px`, `--space-4: 16px`, `--space-5: 24px`, `--space-6: 32px`, `--space-7: 48px`, `--space-8: 72px`. Section spacing varies intentionally by role (`RHYTHM 3`).

### 2.2 Typography

- **Sans (`IBM Plex Sans` 400, 500, 600, 700 via `@fontsource/ibm-plex-sans`):** Display headings, UI labels, problem/solution prose.
- **Mono (`JetBrains Mono` 400, 500, 600 via `@fontsource/jetbrains-mono`):** Project indices (`01` to `08`), SVG architecture node identifiers, tech stack tags, and `font-variant-numeric: tabular-nums` counters.
- **Self-Hosted Zero External Font Requests:** Bundled in Vite output (`dist/assets/*.woff2`) to prevent FOUT/CLS and external render blocking (R-40).
- **Fluid Scale (`clamp()`):**
  - `--text-display`: `clamp(2.125rem, 1.5rem + 2.6vw, 3.625rem)`
  - `--text-h2`: `clamp(1.5rem, 1.25rem + 1.1vw, 2.125rem)`
  - `--text-h3`: `clamp(1.125rem, 1.05rem + 0.35vw, 1.375rem)`
  - `--text-body`: `clamp(0.95rem, 0.92rem + 0.15vw, 1.05rem)`
  - `--text-meta`: `0.8125rem` (13px minimum for crisp legibility on dark grounds)

### 2.3 Design Rationale Table (Antislop R-31)

| Decision | One-Line Reason |
|---|---|
| Dark Obsidian `#0B0F14` + Gold `#E8B84B` | Continues Sofyan's established `Noir` and `sefy.my.id` (`DESIGN.md`) visual identity while avoiding generic blue/purple AI gradients. |
| Asymmetric `RHYTHM 3` section flow | Separates the asymmetric Hero, weighted Flagship Spotlight, dense Systems Ledger, and 2-column Capabilities Matrix so no two consecutive sections share a layout. |
| `IBM Plex Sans` + `JetBrains Mono` | Matches `sefy.my.id` typography and separates human-readable engineering prose from tabular project indices and system node IDs. |
| Interactive SVG Topology & per-project SVG Diagrams | Connects directly to real multi-component architectures in the repos (`noir-mobile` <-> `noir-brain`, Remotion pipeline) instead of fake terminals or stock illustrations. |
| Hairline-ruled Systems Ledger | Enables rapid recruiter scanning across 8 systems with clear status/stack comparison without card bloat or identical bento boxes. |
| Selective interruptible motion (`140-260ms`) | Gives drawers, tabs, and presses crisp tactile responsiveness via `transform`/`opacity`/`clip-path` while keeping keyboard operations instant and loop-free. |

---

## 3. Page Flow & RHYTHM 3 Composition

### 3.1 Document Landmarks & Semantics

- Skip link: `<a href="#main-content" class="skip-link">Skip to main content</a>` (EN) / `"Langsung ke konten utama"` (ID).
- Landmarks: `<header>`, `<nav aria-label="...">`, `<main id="main-content" tabindex="-1">`, `<footer>`.
- Heading hierarchy: single `<h1>` in Hero, `<h2>` for major sections (`Flagship Systems`, `Systems Ledger`, `Engineering Capabilities`), `<h3>` inside cards/subsections and drawer headings. Zero skipped heading levels.

### 3.2 Section-by-Section Specification

1. **Header (`Header.tsx`):**
   - Sticky top bar (`--surface` solid with `1px solid var(--border)` bottom hairline, no glassmorphism stacking).
   - Left: Wordmark `SOFYAN // AI` linking to `#top`.
   - Center/Right Desktop: Real section links (`#systems`, `#capabilities`, `#contact`), EN/ID segmented language button (`aria-pressed`), static availability status text (`Available` with solid non-pulsing `--ok` indicator paired with text label).
   - Mobile (`<640px`): Collapses navigation links into a labeled `<button type="button" aria-expanded={open} aria-controls="mobile-nav">Menu</button>` (min `44x44px`), keeping `SOFYAN // AI` and the `EN | ID` toggle accessible in one clean row. Pressing `Escape` or selecting any nav anchor closes the mobile menu.

2. **Hero (`Hero.tsx` + `EcosystemTopology.tsx`):**
   - Desktop (`>=1024px`): Asymmetric 2-column grid (`1.15fr` copy left, `0.85fr` topology right). Tablet/Mobile: stacked single column (`copy` above `topology`).
   - Left column: Concrete `<h1>` headline (e.g., EN: `"AI systems engineered from prompt spec to production runtime."`, ID: `"Sistem AI yang dirancang dari spesifikasi hingga runtime produksi."`), 2 concise positioning sentences naming actual domains (multi-agent orchestration, voice-to-voice companions, typed video pipelines, and ML trade filters), primary anchor CTA (`Inspect Systems` -> `#systems`), secondary external link (`GitHub Profile`), and real availability text (`Available for AI Engineering & Freelance`). Zero eyebrow pill badge above `<h1>` (R-09).
   - Right column (`EcosystemTopology.tsx`): Interactive SVG diagram with center node `NOIR ECOSYSTEM` connected to all 8 project nodes arranged in domain clusters. Each node is rendered as a keyboard-focusable `<button>` overlay or accessible SVG trigger with visible label, hover/focus state, and direct click action opening `#project/<slug>` in the Dossier Drawer.

3. **Flagship Spotlight (`FlagshipSpotlight.tsx`):**
   - Asymmetric 2-track layout (NOT 3 identical cards, obeying R-05 & R-14):
     - **Primary Wide Lead (left/top span):** **01. Kantor AI** with embedded mini-schematic of the 3D/2D multi-agent office flow, summary of 156+ active agents across 18 divisions, and direct actions (`Open Live Office` -> `https://sefy.my.id/kantorv3/`, `Inspect Dossier`).
     - **Two Stacked Companions (right column on desktop):** **02. Noir App** and **03. Noir Studio Content Engine**, each with concise architecture focus and `Inspect Dossier` button.

4. **Systems Ledger (`SystemsLedger.tsx`):**
   - Section header with title and `aria-live="polite"` result counter (`Showing 8 of 8 systems`).
   - Controls row:
     - ARIA `role="tablist"` domain filter (`All (8)`, `Agents (3)`, `Voice & Media (2)`, `ML & Infra (3)`) supporting `ArrowLeft`/`ArrowRight`/`Home`/`End` keyboard navigation and an animated `clip-path` active tab highlight (`--ease-out`, `180ms`, zero `transition: all`).
     - Search filter with explicit visible `<label for="system-search">` (`Search systems or stack`), clear button when non-empty, and `min-height: 44px`.
   - Ranked ledger list (`01` through `08`):
     - Each row is structured cleanly with index (`01`), project name + one-line engineering summary, domain tag, honest status indicator (icon/dot paired with text label, never color alone), primary stack tags (max 3), and a real `<button type="button">` (`Inspect Dossier`) with `min-height: 44px` and explicit accessible label (`Inspect dossier for Kantor AI`).
     - **Empty State (R-27):** When search + domain filter returns 0 projects, display an explicit message naming the active query/filter (`No systems matched "<query>" in <domain>.`) and a `"Reset Filters"` button that clears search and switches to `All`.

5. **Architecture Dossier Drawer (`DossierDrawer.tsx` + `ArchitectureDiagram.tsx`):**
   - Desktop: Slide-in right panel (`max-width: 680px`, `100vw` fallback on narrow screens). Mobile (`<640px`): Bottom/full-height sheet (`max-height: 92dvh`).
   - Transition: `--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1)`, `260ms`, `transform` and `opacity` only. Reduced motion uses `150ms` opacity fade.
   - Accessibility & Deep-Linking:
     - Triggered via button click or URL hash `#project/<slug>`.
     - Focus trapped inside `role="dialog" aria-modal="true" aria-labelledby="dossier-title"` while open; `Escape` or backdrop click closes and restores focus to the exact trigger element.
     - Header actions: Previous/Next project buttons (`Prev` / `Next`), `"Copy Dossier Link"` button (copies full `#project/<slug>` URL via `navigator.clipboard.writeText` with safe fallback & `aria-live` confirmation `"Link copied"`), and labeled `"Close"` button (`44x44px`).
     - Body sections:
       1. Status badge + role honesty note (explicitly highlights fork/adaptation for `Noirskala` and private local prototype for `Trading AI` / `Colab-Ollama`).
       2. Problem & Engineering Solution (bilingual EN/ID).
       3. Custom responsive SVG `ArchitectureDiagram` generated from typed nodes & edges (`viewBox` scaled cleanly on all widths, zero horizontal overflow).
       4. Three verifiable Engineering Decisions derived from actual repository structure.
       5. Tech Stack & Runtime tags.
       6. Contextual Action Links: real Live URL (when deployed), GitHub Repository link (when public), or explicit honest notice `"Local repository (private prototype, not published on GitHub)"`.

6. **Invalid Dossier Hash Notice (`InvalidDossierNotice.tsx`):**
   - If the page loads or hash changes to `#project/<unknown-slug>`, render a dismissible `role="alert"` banner at the top of `<main>` stating the requested project slug was not found and providing a `"View All Systems"` button that clears the hash and scrolls to `#systems` (R-27 error state).

7. **Engineering Capabilities (`CapabilitiesSection.tsx`):**
   - 2-column specification matrix (NOT identical feature cards with generic icons) covering four concrete engineering disciplines:
     1. **Multi-Agent Orchestration & Memory** -> linked to `Kantor AI`, `OTNAY Agent`, `Obsidian Vault`
     2. **Voice & Real-Time Companion Runtimes** -> linked to `Noir App`
     3. **Code-First Media & Audio Pipelines** -> linked to `Noir Studio Content Engine`
     4. **Applied ML & Self-Hosted LLM Infra** -> linked to `Trading AI`, `Colab-Ollama`, `Noirskala`
   - Clicking any linked project chip inside the matrix opens that project's Dossier Drawer directly.

8. **Footer (`Footer.tsx`):**
   - Asymmetric 2-part closing band (NOT a 4-column template footer):
     - Left: Collaboration statement & availability (`Available for AI Engineering & Freelance`), plus direct action links.
     - Right: Verified link list (`GitHub`, `sefy.my.id`, `tim.sefy.my.id`, `Instagram @fya.n9`) and bottom hallmark `NOIR · AI SYSTEMS · ID`.

---

## 4. Verified Curated Project Catalog (8 Projects)

All claims below come strictly from verified GitHub API metadata, READMEs, and local workspace files inspected on 2026-12-04. Zero invented user counts, percentages, or testimonials.

| # | Slug | Name | Domain | Status | Honest Role / Scope | Verified Links | Architecture Flow (`ArchitectureDiagram`) |
|---|---|---|---|---|---|---|---|
| `01` | `kantor-ai` | **Kantor AI** | `Agents` | `Live` | Author & Builder | Live: `https://sefy.my.id/kantorv3/`, `https://tim.sefy.my.id` · GitHub: `https://github.com/SofyanEkaFebriyanto/kantor-ai`, `https://github.com/SofyanEkaFebriyanto/kantor-ai-landing` | `Natural-Language Command` -> `Python Dispatcher (156+ Agents / 18 Divisions)` -> `Snapshot State API` -> `Three.js 3D Office / PixiJS Director Mode` |
| `02` | `noir-app` | **Noir App** | `Voice & Media` | `Active` | Author & Builder | GitHub: `https://github.com/SofyanEkaFebriyanto/noir-app` | `Wake Word + On-Device STT (Flutter)` -> `WebSocket Stream` -> `noir-brain (Go + Gin + Armbian STB)` -> `SQLite Memory + Toolset` -> `Sentence TTS + 4-State Avatar` |
| `03` | `noirstudio-content-engine` | **Noir Studio Content Engine** | `Voice & Media` | `Active` | Author & Builder | GitHub: `https://github.com/SofyanEkaFebriyanto/noirstudio-content-engine` | `episode.ts Spec` -> `Remotion (20 Shots + 126 Motion Recipes)` + `ElevenLabs / AI Studio VO` -> `Loudness Master` -> `Zernio Multi-Platform Publish` |
| `04` | `otnay-agent` | **OTNAY Agent** | `Agents` | `Active` | Author & Builder | GitHub: `https://github.com/SofyanEkaFebriyanto/otnay-agent` | `Top-Down / Bottom-Up Spark` -> `Hermes Editorial Router` -> `21 Role-Isolated Skills` -> `4 Brand Voices + Memory` -> `@catatan.otnay Output` |
| `05` | `trading-ai` | **Trading AI: XAUUSD RSI Gatekeeper** | `ML & Infra` | `Local R&D` | Author & Researcher (local private prototype) | Local repository (`trading-ai`, private prototype) | `XAUUSD M1/M5 Feed` -> `RSI 21 (30/70) Signal Trigger` -> `Feature Engineering` -> `Random Forest Gatekeeper (rf_gatekeeper.pkl)` -> `Execute or Filter` |
| `06` | `obsidian-vault` | **Obsidian AI Second-Brain Vault** | `Agents` | `Active` | Author & Maintainer | GitHub: `https://github.com/SofyanEkaFebriyanto/obsidian-vault` | `Daily & Inbox Notes` -> `JS & Python Vault Automation` -> `PARA Structure + Decision Records` -> `Cross-Session Agent Context` |
| `07` | `noirskala` | **Noirskala** | `ML & Infra` | `Fork & Localization` | Fork, Brand Adaptation & ID/EN Localization (upstream ARTEX) | GitHub: `https://github.com/SofyanEkaFebriyanto/Noirskala` | `Next.js UI (ID/EN i18n)` -> `Go Orchestrator + Guard` -> `PostgreSQL Evidence Store` -> `Force-Directed Asset Coverage Graph` |
| `08` | `collab-ollama` | **Colab-Ollama Qwen3.8-27B** | `ML & Infra` | `Local R&D` | Author & Researcher (local private prototype) | Local repository (`collab-ollama`, private prototype) | `Google Colab GPU Notebook` -> `Ollama Runtime (Qwen3.8-27B Q2/Full)` -> `Ngrok Tunnel` -> `Remote Inference Endpoint` |

### Domain Counts Consistency Check
- `Agents`: `01` Kantor AI, `04` OTNAY Agent, `06` Obsidian AI Second-Brain Vault = **3**
- `Voice & Media`: `02` Noir App, `03` Noir Studio Content Engine = **2**
- `ML & Infra`: `05` Trading AI, `07` Noirskala, `08` Colab-Ollama Qwen3.8-27B = **3**
- Total: `3 + 2 + 3 = 8` (`All (8)`).

### Explicit Exclusions
- Excluded per curation scope: `opc-ulmt`, `cloudflare-auto-signup`, `hermes-uncensored`, local automation/farming scripts (`ai-farm-kit`, `xyris-farm`, `bot-cf`, `bot-cf-deepseek`, `n33-bulk-9router`), and third-party upstream clones (`freellmapi`, `offsite-agents`, `hermes-agent-pixel`, `autoclawpi`, `opencode-hop`, `dexai9router`, `relayswitch9router`, `bluk-cf`).

---

## 5. Bilingual Copywriting, Motion, Accessibility & Mobile Contract

### 5.1 Copywriting Rules (`antislop-copywriting`)

- **Full EN/ID Parity:** All navigation labels, hero copy, filter tabs, search labels, empty/error states, capability descriptions, footer links, and full 8 project dossiers exist in both English and Bahasa Indonesia inside typed data structures (`src/data/i18n.ts` and `src/data/projects.ts`).
- **Hard Bans:**
  - Zero em dashes (`—`) anywhere in visible UI text, titles, or descriptions (use commas, colons, periods, or parentheses).
  - Zero banned AI buzzwords in EN or ID (`AI-powered`, `revolutionary`, `seamless`, `cutting-edge`, `next-generation`, `unlock`, `elevate`, `game-changer`, `revolusioner`, `terdepan`, `tanpa batas`).
  - Zero generic CTAs (`Get Started`, `Learn More`, `Try Now`, `Explore`, `Discover`). Use specific action labels (`Inspect Systems`, `Inspect Dossier`, `Open Live Office`, `Copy Dossier Link`, `Reset Filters`).
  - Zero fabricated metrics or testimonials (R-17, R-18, R-36).

### 5.2 Motion & Interaction Rules (`emil-design-eng`)

- **Custom Easing Tokens:**
  - `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`
  - `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)`
  - `--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1)`
- **Timing & Properties:**
  - Button press `:active { transform: scale(0.97); }` (`120ms` `--ease-out`).
  - Tab active indicator uses `clip-path` (`180ms` `--ease-out`).
  - Language toggle copy crossfade uses `opacity` + subtle `filter: blur(2px)` (`150ms` `--ease-out`).
  - Dossier Drawer slides in/out (`260ms` enter, `200ms` exit, `--ease-drawer`) using `transform` and `opacity` only.
  - Zero `transition: all`, zero `scale(0)` entrances (enter from `scale(0.96)` + `opacity: 0`), zero `ease-in`, zero endless looping/pulsing animations.
  - Keyboard shortcuts (`Escape`, tab arrow keys) respond immediately without animated lag.
  - Hover transforms are wrapped inside `@media (hover: hover) and (pointer: fine)` to avoid sticky hover on touch devices.
  - `@media (prefers-reduced-motion: reduce)` replaces movement transforms with `150ms` opacity transitions.

### 5.3 Accessibility & Mobile Layout (`antislop-human` & `antislop-layoutmobile`)

- **Pointer Cursor Base Layer (R-39):** Global rule setting `cursor: pointer` on `a[href]`, `button`, `[role="tab"]`, and `cursor: not-allowed` on `:disabled` / `[aria-disabled="true"]`.
- **Keyboard & Focus (R-32):** Visible `2px solid var(--gold)` focus ring with `2px` offset (`--bg` contrast `10.42:1`) on `:focus-visible`. Native `<button>` and `<a href>` elements everywhere; zero clickable `<div>` or `<span>`.
- **Three Responsive States (not two):**
  - **Mobile (`<640px`):** Single-column layout, compact mobile header with labeled `"Menu"` toggle, bottom-sheet Dossier Drawer, stacked ledger metadata, min `44x44px` tap targets with >=`8px` spacing.
  - **Tablet (`640px - 1023px`):** Two-column companion/capability grids where readable, full-width ledger rows, slide-in Dossier Drawer (`max-width: 560px`).
  - **Desktop (`>=1024px`):** Asymmetric 2-column Hero, asymmetric Flagship Spotlight (wide lead + 2 stacked), multi-column ledger table-like alignment, slide-in Dossier Drawer (`680px`).
- **Overflow & Zoom Safety:** Zero horizontal scroll (`scrollWidth <= innerWidth`) across `375px`, `768px`, `1440px`, and at `200%` text zoom without clipped labels.

---

## 6. File Structure, Error Handling & Verification Plan

### 6.1 Directory Structure

```text
portofolio-ai/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── vitest.config.ts
├── docs/
│   └── superpowers/
│       └── specs/
│           └── 2026-12-04-ai-portfolio-design.md
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── styles/
    │   ├── tokens.css
    │   ├── base.css
    │   └── layout.css
    ├── data/
    │   ├── types.ts
    │   ├── projects.ts
    │   └── i18n.ts
    ├── hooks/
    │   ├── useLocale.ts
    │   └── useDossierHash.ts
    ├── components/
    │   ├── Header.tsx
    │   ├── Hero.tsx
    │   ├── EcosystemTopology.tsx
    │   ├── FlagshipSpotlight.tsx
    │   ├── SystemsLedger.tsx
    │   ├── ArchitectureDiagram.tsx
    │   ├── DossierDrawer.tsx
    │   ├── CapabilitiesSection.tsx
    │   ├── InvalidDossierNotice.tsx
    │   └── Footer.tsx
    └── __tests__/
        ├── app.test.tsx
        └── copy-hygiene.test.ts
```

### 6.2 State & Error Handling Coverage (R-27)

1. **Empty State:** Systems Ledger displays an informative message naming the active query/filter plus a `"Reset Filters"` action when 0 projects match.
2. **Error State (Invalid Deep-Link Hash):** Navigating to `#project/non-existent` displays `InvalidDossierNotice` (`role="alert"`) with a recovery button (`"View All Systems"`) instead of failing silently.
3. **Clipboard Fallback:** Clicking `"Copy Dossier Link"` handles both `navigator.clipboard.writeText` success and fallback/error gracefully with visible `aria-live` status feedback.
4. **Initial Hydration / Pre-mount:** Root HTML renders a clean dark obsidian ground (`#0B0F14`) immediately with bundled font styles and semantic metadata so there is no white flash or unstyled layout shift.

### 6.3 Verification Plan

1. **Automated Unit, Integration & Copy-Hygiene Suite (`npm test` via Vitest + React Testing Library):**
   - `copy-hygiene.test.ts`: Scans all strings in `src/data/projects.ts` and `src/data/i18n.ts` across both `en` and `id` to guarantee 0 em dashes (`—`), 0 banned buzzwords, 0 broken domain counts, and complete EN/ID key parity.
   - `app.test.tsx`: Verifies EN/ID toggle updates UI and `<html lang>`, domain ARIA tablist filtering + keyboard arrows, search input + empty state + reset, topology node click opening drawer, drawer Escape/Close + focus restoration + Prev/Next navigation + Copy Dossier Link, and `#project/unknown` error state recovery.
2. **Static Typecheck & Production Build:**
   - `npx tsc --noEmit` exits `0`.
   - `npm run build` produces clean static assets in `dist/` with bundled `@fontsource` fonts and zero external blocking scripts.
3. **Real Headless Browser QA (Playwright/Chromium against built `dist/`):**
   - Inspect rendered site across `1440x900` (desktop), `768x1024` (tablet), and `375x812` (mobile).
   - Verify zero console errors, zero uncaught page errors, zero horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`).
   - Click through every interactive element (header links, mobile `"Menu"` button, `EN | ID` toggle, topology SVG nodes, flagship actions, domain tabs, search + reset, ledger rows, Dossier Drawer Prev/Next/Copy/Close + Escape, capability project links, footer links) and record element-by-element evidence.
4. **Antislop Delivery Gate:**
   - Produce a full PASS/FAIL Delivery Gate report covering Hard Gate, Purpose-Gate, Liveliness, and Craftsmanship & Quality Locks before completion.
