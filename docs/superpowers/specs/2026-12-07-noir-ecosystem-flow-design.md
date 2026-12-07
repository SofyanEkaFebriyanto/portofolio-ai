# Noir Ecosystem Hub-and-Spoke Portfolio Design Specification

**Date:** 2026-12-07
**Owner:** Sofyan Eka Febriyanto (`SofyanEkaFebriyanto`)
**Workspace:** `/home/sofyan/Documents/project/portofolio-ai`
**Status:** Design specification ready for user review

---

## 1. Header, Context & Design Read

- **Project:** Sofyan Eka Febriyanto AI Systems Engineering Portfolio (`portofolio-ai`)
- **Audience:** Recruiters, technical leads, and engineering clients (global and Indonesian) evaluating real multi-system AI architecture and operational trade-offs
- **Scope:** Refactors the portfolio flow from 8 separate repositories to 4 core interconnected systems anchored by **Noir App** running 24/7 on an Armbian STB HG680P homeserver:
  - **01. Noir App** (Control Hub): 3 core components (`Web + Android App` full-voice client, `noir-brain` on Armbian STB HG680P, and `LLM` reasoning core) paired with local **Obsidian Memory** (Hermes-style compounding memory) and home router/LAN device control.
  - **02. Kantor AI** (Controlled Engine): Agency-style orchestration of 180+ specialist agents (engineering, marketing, analyst, and domain roles) backed by an LLM core and 3D/2D runtime visualizers, controllable via Noir App.
  - **03. Noir Studio Content Engine** (Controlled Engine): Creator production pipeline uniting script generation (`naskah`), voiceover alignment, and an LLM brain/architect in TypeScript + Remotion, controllable via Noir App.
  - **04. Noirskala** (Controlled Engine): Penetration testing platform focused on detecting vulnerabilities in vibe-coded websites and supporting bug bounty workflows, built around an LLM security core, controllable via Noir App, with explicit attribution to its upstream ARTEX Go/Next.js/PostgreSQL foundation and ID/EN localization.
- **Languages:** Bilingual English (default) and Bahasa Indonesia (`EN | ID` toggle), persisted in `localStorage` (`noir-portfolio-lang`), synced to `<html lang>` and document `<title>`.
- **Tech Stack:** Vite + React + TypeScript + Semantic CSS Design Tokens (`@fontsource/ibm-plex-sans`, `@fontsource/jetbrains-mono`), static build with `base: './'`.
- **Design Read (`antislop` Part 3):** Reading this as: AI Systems Engineering portfolio for recruiters and technical clients, in a Noir Systems Dossier (dark obsidian `#0B0F14` + gold `#E8B84B`, interactive hub-and-spoke SVG topology + hairline-ruled ledger + candid trade-off analysis) style, dial `ENERGY 2 / RHYTHM 3 / MOTION 2`.
- **Active Skills Stack:** `using-superpowers`, `brainstorming`, `antislop` (mode: `DURING`), `antislop-ui`, `antislop-copywriting`, `antislop-human`, `antislop-layoutmobile`, `emil-design-eng`, `verification-before-completion`.

---

## 2. Visual System, Palette & Antislop R-31 Rationale

### 2.1 Preserved 3-Layer Token Spine (`src/styles/tokens.css`)

All existing WCAG AA verified color, spacing, radius, and motion tokens stay unchanged so zero new palette hues are introduced (R-29):

| Token | Hex | Contrast Evidence | Usage |
|---|---|---|---|
| `--bg` | `#0B0F14` | Base ground | Page ground, primary CTA dark label |
| `--surface` | `#121820` | Surface step +1 | Header, Control Hub Spotlight panels, Dossier Drawer, Capabilities & Trade-offs |
| `--surface-2` | `#18202B` | Surface step +2 | Interactive diagram nodes, command rail rows, search input |
| `--border` | `#26303D` | Structural hairline | Section dividers, ledger row hairlines, trade-off column divider |
| `--border-strong` | `#5A697B` | `3.42:1` on `--bg` (PASS >= 3:1 non-text) | Interactive button/input borders on `--bg` |
| `--border-surface` | `#657589` | `3.79:1` on `--surface` (PASS >= 3:1 non-text) | Interactive controls inside `--surface` containers |
| `--text` | `#E6EDF3` | `16.27:1` on `--bg`, `15.10:1` on `--surface`, `13.88:1` on `--surface-2` (PASS) | Primary headings, prose, ledger names |
| `--text-muted` | `#919CA8` | `6.89:1` on `--bg`, `6.39:1` on `--surface`, `5.88:1` on `--surface-2` (PASS) | Subtitles, metadata, infra labels, trade-off copy |
| `--gold` | `#E8B84B` | `10.42:1` on `--bg`, `9.67:1` on `--surface`, `10.42:1` dark text on `--gold` (PASS) | Single deliberate accent: primary CTAs, active hub borders, `-` limitation markers |
| `--gold-dim` | `#B78A1F` | `6.10:1` on `--bg` (PASS) | Accent border highlights |
| `--ok` | `#3FB950` | `7.57:1` on `--bg`, `7.02:1` on `--surface` (PASS) | `Live`/`Active` indicators, `+` strength markers |
| `--info` | `#79C0FF` | `9.88:1` on `--bg`, `9.17:1` on `--surface` (PASS) | `Active Adaptation` status label, Obsidian/LLM metadata |

### 2.2 Typography & Self-Hosted Assets (R-06, R-40)

- **Sans (`IBM Plex Sans` 400, 500, 600, 700 via `@fontsource/ibm-plex-sans`):** Display headline, section headings, prose descriptions, and trade-off statements.
- **Mono (`JetBrains Mono` 400, 500, 600 via `@fontsource/jetbrains-mono`):** Tabular indices (`01` to `04`), SVG architecture node labels, `+` / `-` markers, stack tags, and `tabular-nums` counters.
- **Bundled Zero-Network Fonts:** Self-hosted `.woff2` assets from Vite build (`dist/assets/`) prevent external render-blocking requests and font-swap layout shifts (R-40).

### 2.3 Design Rationale Table (Antislop R-31)

| Decision | One-Line Reason |
|---|---|
| Preserve Obsidian `#0B0F14` + Gold `#E8B84B` + `--ok` / `--info` palette | Keeps Sofyan's established Noir Systems identity with zero extra colors (R-29) and verified WCAG AA contrast across every surface. |
| Replace `FlagshipSpotlight` duplicate cards with `ControlHubSpotlight` | Eliminates repeating the same 4 systems in two consecutive sections (`C-3`, `R-05`) and centers the narrative on `Noir App` as the voice command hub. |
| Hub-and-spoke SVG topology with `01 Noir App` at center | Reflects the real operational architecture (Armbian STB HG680P + local Obsidian memory + LAN devices + 3 controlled engines) rather than an abstract hub box. |
| Render `Obsidian Memory` and `LAN / Router` in topology as non-clickable context nodes | Ensures every interactive button opens a real dossier while non-project infrastructure stays informational with zero dead controls (`R-26`). |
| Explicit `+` (`--ok`) and `-` (`--gold`) markers paired with text headings | Distinguishes Strengths from Limitations for color-blind and screen-reader users without relying on hue alone or decorative left border stripes (`antislop-human`, `R-01`). |
| Bidirectional arrows (`bidirectional?: boolean`) in orthogonal `ArchitectureDiagram` | Accurately models two-way feedback loops (`Web/Android <-> noir-brain`, `noir-brain <-> Obsidian`, `noir-brain <-> LLM`, `Script <-> Voiceover`, `Go <-> PostgreSQL`). |

---

## 3. Hub-and-Spoke Ecosystem & Data Model

### 3.1 TypeScript Schema Updates (`src/data/types.ts`)

```ts
export type Locale = 'en' | 'id';

export type ProjectDomain = 'hub' | 'controlled';
export type DomainKey = 'all' | ProjectDomain;

export type ProjectStatus = 'live' | 'active' | 'fork-adaptation';

export interface ArchitectureEdge {
  from: string;
  to: string;
  label?: string;
  bidirectional?: boolean;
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

export interface EcosystemTradeoff {
  strengths: LocalizedList;
  limitations: LocalizedList;
}
```

`UiCopy` adds localized strings for:
- Control Hub Spotlight headings (`spotlightTitle`, `spotlightSubtitle`, `spotlightHubComponentsLabel`, `spotlightRoutingLabel`, `spotlightLanLabel`, `spotlightLanDetail`)
- Controlled engine indicator (`controlledBadgeLabel`: `"Controlled via Noir App"` / `"Dikendalikan via Noir App"`)
- Updated domain labels (`all`: `All`/`Semua`, `hub`: `Control Hub`/`Pusat Kendali`, `controlled`: `Controlled Engines`/`Engine Terkendali`)
- Updated status label for `'fork-adaptation'` (`"Active Adaptation"` / `"Adaptasi Aktif"`)
- Trade-off labels at ecosystem and drawer levels (`ecosystemTradeoffsTitle`, `ecosystemTradeoffsSubtitle`, `strengthsLabel`, `limitationsLabel`, `drawerComponentsLabel`, `drawerTradeoffsLabel`)
- Search placeholder updated to reflect the 4 active systems (`"e.g. Go, Armbian, Remotion, Pentest"` / `"mis. Go, Armbian, Remotion, Pentest"`).

### 3.2 Curated 4-System Catalog (`src/data/projects.ts`)

Old standalone entries (`otnay-agent`, `trading-ai`, `collab-ollama`) are removed from the active catalog, and `obsidian-vault` is integrated directly into **Noir App** as its local persistent memory layer. Domain counts resolve cleanly to:
- `DOMAIN_COUNTS`: `{ all: 4, hub: 1, controlled: 3 }` (`hub`: `01 noir-app`; `controlled`: `02 kantor-ai`, `03 noirstudio-content-engine`, `04 noirskala`).

| # | Slug & Name | Domain | Status | Honest Role & Core Components | Verified Links | Orthogonal Architecture Graph (`4 cols x 2 rows`) |
|---|---|---|---|---|---|---|
| `01` | `noir-app` (**Noir App**) | `hub` | `active` | **Author & Systems Architect.** Components: `Web App + Android App (Full Voice)`, `noir-brain (Armbian STB HG680P homeserver)`, `LLM Core`, `Obsidian Local Memory (Hermes-style)`. | GitHub: `https://github.com/SofyanEkaFebriyanto/noir-app` | `voice (0,0)` <-> `brain (1,0)` <-> `obsidian (1,1)`; `brain (1,0)` <-> `llm (2,0)`; `llm (2,0)` -> `lan (3,0)` & `engines (2,1)` |
| `02` | `kantor-ai` (**Kantor AI**) | `controlled` | `live` | **Author & Systems Builder.** Components: `LLM Agency Core`, `180+ Specialist Agents (Engineering, Marketing, Analyst, etc.)`, `Three.js 3D Office & PixiJS Director Mode`, `Noir App Voice Control`. | Live: `https://sefy.my.id/kantorv3/`, `https://tim.sefy.my.id`; GitHub: `https://github.com/SofyanEkaFebriyanto/kantor-ai` | `cmd (0,0)` -> `llm (1,0)` -> `snap (2,0)` -> `office (3,0)` & `pixi (2,1)` |
| `03` | `noirstudio-content-engine` (**Noir Studio Content Engine**) | `controlled` | `active` | **Author & Pipeline Engineer.** Components: `Script Engine (Naskah)`, `Voiceover Pipeline`, `LLM Brain & Architect`, `Noir App Voice Control`. | GitHub: `https://github.com/SofyanEkaFebriyanto/noirstudio-content-engine` | `trigger (0,0)` -> `llm (1,0)` -> `script (2,0)` <-> `vo (2,1)`; `script (2,0)` -> `pub (3,0)` |
| `04` | `noirskala` (**Noirskala**) | `controlled` | `fork-adaptation` | **Active Adaptation & Extension (upstream ARTEX).** Components: `LLM Security Core`, `Vibe-Coded Web & Bug Bounty Scanner (Go)`, `PostgreSQL Evidence & Coverage Graph`, `Noir App Voice Control`. | GitHub: `https://github.com/SofyanEkaFebriyanto/Noirskala` | `trigger (0,0)` -> `llm (1,0)` -> `go (2,0)` <-> `pg (2,1)`; `go (2,0)` -> `graph (3,0)` |

#### Exact Graph Node Coordinates & Edges (Zero Crossings)

1. **`01 noir-app` (`cols: 4, rows: 2`)**
   - `voice` (`col: 0, row: 0`, `gold`): `Web + Android` / `Full Voice Client`
   - `brain` (`col: 1, row: 0`, `ok`): `noir-brain` / `Armbian STB HG680P`
   - `obsidian` (`col: 1, row: 1`, `info`): `Obsidian Memory` / `Local Private Vault`
   - `llm` (`col: 2, row: 0`, `info`): `LLM Core` / `Agent Reasoning`
   - `lan` (`col: 3, row: 0`, `default`): `LAN Devices` / `Home Router Network`
   - `engines` (`col: 2, row: 1`, `gold`): `3 AI Engines` / `Kantor, Studio, Skala`
   - Edges: `voice <-> brain` (`bidirectional: true`), `brain <-> obsidian` (`bidirectional: true`), `brain <-> llm` (`bidirectional: true`), `llm -> lan`, `llm -> engines`.

2. **`02 kantor-ai` (`cols: 4, rows: 2`)**
   - `cmd` (`col: 0, row: 0`, `gold`): `Noir App / Web` / `Voice or NL Command`
   - `llm` (`col: 1, row: 0`, `ok`): `LLM Agency Core` / `180+ Specialists`
   - `snap` (`col: 2, row: 0`, `info`): `State Snapshot` / `Division Telemetry`
   - `office` (`col: 3, row: 0`, `gold`): `3D Office UI` / `Three.js / WebGL`
   - `pixi` (`col: 2, row: 1`, `default`): `Director Mode` / `PixiJS 9:16 Stage`
   - Edges: `cmd -> llm`, `llm -> snap`, `snap -> office`, `snap -> pixi`.

3. **`03 noirstudio-content-engine` (`cols: 4, rows: 2`)**
   - `trigger` (`col: 0, row: 0`, `gold`): `Noir App / Brief` / `Voice or Spec Input`
   - `llm` (`col: 1, row: 0`, `ok`): `LLM Architect` / `Brain & Story Spec`
   - `script` (`col: 2, row: 0`, `default`): `Script & Visuals` / `Naskah + Remotion`
   - `vo` (`col: 2, row: 1`, `info`): `Voiceover Track` / `Narration & Loudness`
   - `pub` (`col: 3, row: 0`, `gold`): `Mastered Output` / `Creator Publish`
   - Edges: `trigger -> llm`, `llm -> script`, `script <-> vo` (`bidirectional: true`), `script -> pub`.

4. **`04 noirskala` (`cols: 4, rows: 2`)**
   - `trigger` (`col: 0, row: 0`, `gold`): `Noir App / Scope` / `Voice or Web Target`
   - `llm` (`col: 1, row: 0`, `ok`): `LLM Security Core` / `Vibe-Code Audit`
   - `go` (`col: 2, row: 0`, `info`): `Go Scan Engine` / `ARTEX Guard & Probes`
   - `graph` (`col: 3, row: 0`, `gold`): `Coverage Graph` / `Next.js ID/EN UI`
   - `pg` (`col: 2, row: 1`, `default`): `PostgreSQL` / `Findings & Evidence`
   - Edges: `trigger -> llm`, `llm -> go`, `go <-> pg` (`bidirectional: true`), `go -> graph`.

---

## 4. Page Flow, Component Specifications & Responsive Contract

The page maintains `RHYTHM 3` across 5 distinct sections with zero template repetition (`C-3`, `R-05`):

1. **Header (`src/components/Header.tsx`):**
   - Sticky solid bar (`--surface` with bottom `1px solid var(--border)` hairline), wordmark `SOFYAN // AI` linking to `#top`, navigation anchors `#systems`, `#capabilities`, `#contact` (every link resolves to a real section per R-24), `EN | ID` segmented switch (`aria-pressed`), static `Available` status text with non-pulsing `--ok` dot, and mobile `Menu` button (`>=44x44px`, `Escape`-closable).

2. **Hero & Interactive Hub-and-Spoke Topology (`src/components/Hero.tsx` + `src/components/EcosystemTopology.tsx`):**
   - Left column: Concrete `<h1>` explaining a voice-driven AI ecosystem hosted on Armbian STB HG680P and backed by local Obsidian memory, concise summary naming `Noir App`, `Kantor AI`, `Noir Studio Content Engine`, and `Noirskala`, primary CTA (`Inspect Systems` -> `#systems`), secondary external link (`GitHub Profile`), and real availability notice. Zero eyebrow pill badge above `<h1>` (`R-09`).
   - Right column (`EcosystemTopology.tsx`):
     - SVG schematic (`viewBox="0 0 440 280"`, `aria-hidden="true"` because accessible triggers live in the button grid below):
       - Center hub box: `01 NOIR APP` / `Armbian STB HG680P` highlighted in gold/emerald when active or hovered.
       - Top-left & top-right dashed informational context boxes: `OBSIDIAN MEMORY` (Local Persistent Vault) and `LAN / ROUTER` (Same-Network Devices).
       - Bottom arc satellite nodes for the 3 controlled engines: `02 KANTOR AI` (left), `03 NOIR STUDIO` (center bottom), `04 NOIRSKALA` (right), connected by solid lines from the center `01 NOIR APP` hub that highlight in `--gold` on hover/focus/active selection.
     - Interactive button grid below the SVG containing real `<button type="button">` elements (`>=44px` height) strictly for the 4 project dossiers (`01 Noir App`, `02 Kantor AI`, `03 Noir Studio Content Engine`, `04 Noirskala`), plus two static monospace infrastructure context labels below or beside them (`Obsidian Local Memory`, `Home Router LAN Devices`) styled without hover/pointer affordances so there are zero dead controls (`R-26`).

3. **Control Hub Spotlight (`src/components/ControlHubSpotlight.tsx`, replacing `FlagshipSpotlight.tsx`):**
   - Asymmetric 2-column grid (`1.15fr` / `0.85fr` on desktop `>=1024px`, single stacked column below `1024px`).
   - **Left Lead Blueprint (`01. Noir App`):**
     - Displays `01 / Control Hub` metadata + `Active` indicator, title `Noir App`, summary of the voice-first Hermes-inspired agent interacting directly with machines without typing, a structured 4-item breakdown of its core components (`Web + Android App`, `noir-brain (Armbian STB HG680P)`, `LLM Core`, `Obsidian Local Memory`), an embedded 4-stage SVG schematic (`Voice Client` <-> `noir-brain` <-> `LLM + Obsidian` -> `LAN & Engines`), and real action links/buttons (`Inspect Dossier`, `GitHub Repository`).
   - **Right Command Routing Rail:**
     - Lists how `Noir App` routes voice commands outward:
       - 3 interactive rows for `02 Kantor AI` (with `Open Live Office` link + `Inspect Dossier` button), `03 Noir Studio Content Engine` (`Inspect Dossier`), and `04 Noirskala` (`Inspect Dossier`).
       - 1 explicitly static hardware row (`Home Router / LAN Devices`) rendered with plain specification text (no button, no link, no hover cursor) explaining local network device control on the same router as the STB HG680P.

4. **Systems Ledger (`src/components/SystemsLedger.tsx`, `#systems`):**
   - Hairline-ruled tabular list of the 4 systems (`01` through `04`).
   - Controls:
     - ARIA `role="tablist"` domain filter (`All (4)`, `Control Hub (1)`, `Controlled Engines (3)`) with `ArrowLeft`/`ArrowRight`/`Home`/`End` keyboard navigation and `clip-path` animated active background (`180ms` `--ease-out`).
     - Visible `<label for="system-search">` search input matching `name`, `tagline`, `roleNote`, `coreComponents`, and `stack`, with an accessible `Clear search` button.
     - `aria-live="polite"` result counter (`Showing X of 4 systems`).
   - Rows: index, name, tagline, honest role/control sublabel (shows `Controlled via Noir App` for controlled engines plus upstream `ARTEX` attribution for `Noirskala`), status badge (`--ok` or `--info` dot paired with text), up to 3 stack tags, and `Inspect Dossier` button (`>=44px`).
   - Empty state (`R-27`): Names active query + active domain and offers a `Reset Filters` button.

5. **Capabilities & Ecosystem Trade-offs (`src/components/CapabilitiesSection.tsx`, `#capabilities`):**
   - Top block: 2x2 capability specification grid mapping directly to the 4 core systems (`Voice Hub & Local Machine Control` -> `01 Noir App`; `Multi-Agent Agency Orchestration` -> `02 Kantor AI`; `Code-First Creator Media Pipeline` -> `03 Noir Studio Content Engine`; `LLM Security & Bug Bounty Tooling` -> `04 Noirskala`), each with a clickable proof button opening that project's dossier.
   - Bottom block (`<h3>` subsection): **Ecosystem Strengths & Limitations (Kelebihan & Kekurangan Ekosistem)** rendered as a hairline-bordered 2-column ledger panel (`1fr` `<640px`, `1fr 1fr` `>=640px`). Left column lists Strengths prefixed with monospace `+` (`--ok`); right column lists Limitations prefixed with monospace `-` (`--gold`).

6. **Architecture Dossier Drawer (`src/components/DossierDrawer.tsx` + `src/components/ArchitectureDiagram.tsx`):**
   - Preserves `role="dialog" aria-modal="true"`, focus trap (`Tab` / `Shift+Tab`), `Escape` close, focus restoration to exact opener, persistent focus on `Prev`/`Next` navigation, and `Copy Dossier Link` with `aria-live` status feedback.
   - Displays:
     - Header metadata (`index / domain`, status badge, optional `Controlled via Noir App` badge when `controlledByNoirApp` is true).
     - Title, summary, and verified role.
     - `Core Components` tag/spec group listing `project.coreComponents[locale]`.
     - Orthogonal `ArchitectureDiagram` SVG updated to render `<marker>` arrows at both `markerEnd` and (when `edge.bidirectional` is true) `markerStart` via `useId()` markers.
     - `Engineering Problem` and `Implemented Solution`.
     - `Key Technical Decisions` (3 verifiable decisions per project).
     - **New:** `Strengths & Limitations` (`Kelebihan & Kekurangan`) 2-column responsive grid showing project-specific `+` strengths and `-` limitations.
     - `Stack & Runtime` tags and `Repository & Live Links` (retaining `isLocalOnly` fallback block if a future private system is added).

7. **Footer (`src/components/Footer.tsx`, `#contact`):**
   - Preserves the asymmetric 2-part closing band with verified links (`GitHub`, `sefy.my.id`, `tim.sefy.my.id`, `Instagram @fya.n9`).

### 4.1 Responsive 3-State & Interaction Contract (`R-03`, `R-32`, `R-39`, `emil-design-eng`)

- **Mobile (`< 640px`):** Single-column stacking across Hero, Control Hub Spotlight, Capabilities, Ecosystem Trade-offs, and Drawer Strengths/Limitations; compact header with labeled `Menu` button; bottom-sheet Dossier Drawer (`max-height: 92dvh`); minimum `44x44px` tap targets with >= `8px` spacing; zero horizontal scroll (`scrollWidth <= innerWidth`).
- **Tablet (`640px - 1023px`):** 2-column topology node buttons, 2-column capability grid, 2-column Strengths & Limitations comparison panels, inline ledger filter/search bar, right slide-in Dossier Drawer (`max-width: 560px`).
- **Desktop (`>= 1024px`):** Asymmetric Hero (`1.12fr / 0.88fr`), asymmetric Control Hub Spotlight (`1.15fr / 0.85fr`), multi-column Ledger rows, slide-in Dossier Drawer (`680px`), asymmetric Footer.
- **Motion & Accessibility:** Interactive press `scale(0.97)` (`120ms` `--ease-out`), `clip-path` tab fill (`180ms`), drawer transition (`260ms` `--ease-drawer`), hover states scoped inside `@media (hover: hover) and (pointer: fine)`, full `prefers-reduced-motion` opacity fallback, global `cursor: pointer` on enabled controls, `:focus-visible` `2px solid var(--gold)` ring.

---

## 5. Bilingual Copy & Strengths/Limitations Matrix

All UI strings and dossier prose follow `antislop-copywriting`: strict EN/ID key parity, zero em dashes (`U+2014`), zero banned R-16 marketing buzzwords, zero generic CTAs, and zero invented performance metrics or user counts.

### 5.1 Ecosystem-Level Strengths & Limitations (`ECOSYSTEM_TRADEOFFS`)

- **Strengths (`+`):**
  1. **Single voice control plane:** One voice command through Noir App reaches local LAN devices and triggers Kantor AI, Noir Studio Content Engine, or Noirskala without switching apps or typing long prompts.
  2. **Local, inspectable Obsidian memory:** Conversation history and facts stay on local storage in plain Markdown, keeping data transparent, private, and reusable across sessions without repeating context.
  3. **Low-cost 24/7 Armbian STB hosting:** Deploying `noir-brain` and server components on an Armbian STB HG680P removes recurring VPS rental fees while keeping direct access to the home router subnet.
  4. **Clear domain separation per engine:** Splitting voice control, multi-agent agency work, creator production, and security scanning into dedicated engines prevents prompt bloat and tool collisions.
- **Limitations & Trade-offs (`-`):**
  1. **LAN and homeserver uptime dependency:** Local device control and Obsidian memory access require the HG680P homeserver and home router to stay online; remote access outside the house requires a VPN or tunnel.
  2. **ARM STB compute limits:** The HG680P handles orchestration and API routing well, not heavy local LLM weight inference, so reasoning still relies on external LLM endpoints or separate GPU hosts.
  3. **Token cost, latency, and model reliability:** Running 180+ specialist agents, multi-step scripts, and security scans depends on external LLM quotas, latency, and response stability.
  4. **Cross-system maintenance overhead:** Because Noir App orchestrates three separate engines, schema or command updates in one engine must stay synchronized with Noir App tools.

### 5.2 Per-Project Strengths & Limitations (`ProjectDossier.strengths` / `limitations`)

| Project | Strengths (`+`) | Limitations (`-`) |
|---|---|---|
| **01. Noir App** | 1. Full voice-to-voice flow across Web and Android removes manual typing.<br>2. Local Obsidian memory compounds over time transparently with no repeated session context.<br>3. 24/7 Armbian STB HG680P deployment reaches home LAN devices and all 3 connected AI engines directly. | 1. Voice recognition accuracy degrades in noisy rooms, and complex syntax is harder to dictate than type.<br>2. LAN device control is scoped to the home router subnet unless bridged via VPN or tunnel.<br>3. Direct machine interaction requires strict command guards so misheard transcripts do not trigger unsafe actions. |
| **02. Kantor AI** | 1. Organizes 180+ specialist agents (engineering, marketing, analyst, and domain roles) into an inspectable agency structure.<br>2. Exposes real tool states visually in the Three.js 3D office and PixiJS Director Mode.<br>3. Accepts task delegation from both the web panel and Noir App voice commands. | 1. Multi-agent agency routing increases LLM token usage, response latency, and potential output overlap.<br>2. Generated engineering and marketing artifacts still require human verification.<br>3. Real-time WebGL 3D stage rendering is heavier on low-end mobile GPUs. |
| **03. Noir Studio Content Engine** | 1. Keeps scripts, voiceovers, captions, and Remotion timelines synchronized in typed TypeScript specs.<br>2. Pairs 20 reusable studio shots and 126 motion recipes with an LLM architect to cut repetitive timeline work.<br>3. Triggers episode specs directly from Noir App voice commands. | 1. Pacing taste, narrative framing, and final editorial curation still need human review.<br>2. Voiceover timbre and script generation depend on external TTS and LLM service quotas.<br>3. Frame-accurate Remotion video rendering requires significantly more CPU time than lightweight template editors. |
| **04. Noirskala** | 1. Focuses LLM-assisted scanning on vulnerability patterns common in vibe-coded websites and bug bounty workflows.<br>2. Combines an LLM security core with a Go backend, PostgreSQL persistence, bilingual ID/EN UI, and ARTEX coverage graph.<br>3. Launches and inspects target scans hands-free through Noir App voice integration. | 1. LLM-driven vulnerability detection can produce false positives or miss subtle business-logic flaws, so manual verification remains mandatory.<br>2. Must only be executed against authorized targets or explicit bug bounty scopes.<br>3. Full Go + Next.js + PostgreSQL + Docker stack carries heavier setup overhead than single-binary CLI scanners. |

---

## 6. State/Error Handling, File Map & Verification Plan

### 6.1 State & Error Coverage (`R-27`)

1. **Empty State (`SystemsLedger`):** When search + domain tabs return 0 matches, display active query and category names alongside a working `Reset Filters` button.
2. **Invalid Deep-Link Error State (`InvalidDossierNotice`):** Navigating to `#project/<unknown>` (including retired slugs such as `#project/otnay-agent`, `#project/trading-ai`, `#project/obsidian-vault`, or `#project/collab-ollama`) renders a dismissible `role="alert"` banner with a `View All Systems` recovery action that clears the hash and scrolls to `#systems`.
3. **Clipboard Action Feedback (`DossierDrawer`):** `Copy Dossier Link` handles both `navigator.clipboard.writeText` success and unsupported fallback gracefully via `aria-live="polite"` feedback.
4. **Initial Render:** Dark obsidian `#0B0F14` base and bundled fonts load immediately with zero unstyled flash.

### 6.2 Implementation File Map

- `src/data/types.ts`: Update `ProjectDomain`, `ProjectStatus`, `ArchitectureEdge`, `ProjectDossier`, `UiCopy`, and add `EcosystemTradeoff`.
- `src/data/projects.ts`: Replace 8-project list with the 4 interconnected systems (`noir-app`, `kantor-ai`, `noirstudio-content-engine`, `noirskala`), updated `DOMAIN_COUNTS`, 4 aligned `CAPABILITY_PILLARS`, and `ECOSYSTEM_TRADEOFFS`.
- `src/data/i18n.ts`: Update bilingual EN/ID UI copy, domain labels, status labels, spotlight copy, and trade-off headings with full key parity.
- `src/components/EcosystemTopology.tsx`: Hub-and-spoke SVG (`01 Noir App` center hub + `Obsidian Memory` / `LAN Devices` infra nodes + 3 satellite engine buttons).
- `src/components/Hero.tsx`: Update hero prop/copy wiring if needed (preserve single `<h1>` and existing CTA targets).
- `src/components/ControlHubSpotlight.tsx` (replaces `FlagshipSpotlight.tsx`): Asymmetric Noir App hub blueprint + command routing rail to the 3 engines and static LAN devices row.
- `src/components/SystemsLedger.tsx`: Filter tabs (`All (4)`, `Control Hub (1)`, `Controlled Engines (3)`), updated search fields (`coreComponents`), `Controlled via Noir App` badge/note.
- `src/components/CapabilitiesSection.tsx`: 4 system-linked capability cards + Ecosystem Strengths & Limitations 2-column panel.
- `src/components/ArchitectureDiagram.tsx`: Add `bidirectional` double-ended arrow markers via `useId()`.
- `src/components/DossierDrawer.tsx`: Add `Controlled via Noir App` indicator, `Core Components` section, and 2-column `Strengths & Limitations` block.
- `src/App.tsx`: Swap `FlagshipSpotlight` for `ControlHubSpotlight` and pass `tradeoffs={ECOSYSTEM_TRADEOFFS}` to `CapabilitiesSection`.
- `src/styles/layout.css`: Styling for hub-and-spoke topology infra notes, `ControlHubSpotlight` layout, `Controlled via Noir App` tags, `+`/`-` trade-off columns across 3 responsive states.
- `src/__tests__/*.test.ts(x)`: Update `copy-hygiene.test.ts`, `hero-header.test.tsx`, `ledger-spotlight.test.tsx`, `app.test.tsx` (and `hooks.test.tsx` if needed) to verify 4 projects, domain counts, strengths/limitations presence, bidirectional SVG edges, legacy hash recovery, and zero em dashes/buzzwords.

### 6.3 Verification Plan

1. **Typecheck & Automated Suite:**
   - `npx tsc --noEmit` exits `0`.
   - `npm test` passes all unit, integration, and `copy-hygiene.test.ts` checks.
   - `npm run build` succeeds cleanly and outputs static assets into `dist/`.
2. **Real Browser QA (Playwright/Chromium against built `dist/`):**
   - Verify `1440x900` (desktop), `768x1024` (tablet), and `375x812` (mobile) viewports for zero console errors, zero uncaught page errors, and zero horizontal overflow (`scrollWidth <= innerWidth`).
   - Record element-by-element click-through across header navigation, mobile `Menu`, `EN | ID` switch, topology SVG node buttons, `ControlHubSpotlight` actions, ledger tabs + keyboard arrows + search + clear + empty state reset, `CapabilitiesSection` proof chips, `DossierDrawer` Prev/Next/Copy/Close/Escape, legacy invalid hash banner (`#project/otnay-agent`), and footer links.
3. **Antislop Delivery Gate (`DURING` Mode):**
   - Produce a full 4-block PASS/FAIL Delivery Gate report (Hard Gate, Purpose-Gate, Liveliness, Craftsmanship & Quality Locks) with concrete verification evidence before declaring implementation complete.
