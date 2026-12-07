# Design System: Swiss Industrial / Hardware Spec

Committed visual world for Sofyan Eka Febriyanto's portfolio (`https://www.sofyan.bond`), replacing generic dark-mode card templates with an exposed-grid architectural manual aesthetic.

## Mode & Dials

- **Mode:** Experience / Showcase
- **Craft Read:** AI systems engineering portfolio for technical hiring managers and freelance clients, experience/showcase language, Swiss Industrial Hardware Spec (matte stone `#F3F2EE` + ink `#141413` + Signal Vermilion `#C4390D`), variance 8, signature bet: real live product viewports (`Noir App` and `Kantor AI v3`) recessed directly on an exposed 1px hairline grid with zero nested dark cards.
- **Dials:** `ENERGY 2 / RHYTHM 3 / MOTION 1`

## Color Palette (WCAG AA/AAA Verified)

- Ground `--bg`: `#F3F2EE` (matte warm stone-aluminum)
- Recessed Schematic Bay `--bay`: `#E8E6DF`
- Crisp Surface `--surface`: `#FFFFFF`
- Inspection Sheet `--sheet`: `#F8F7F4`
- Hardware Viewport Bezel `--bezel`: `#141413`
- Grid Hairline `--rule`: `#D4D1C8`
- Control Border `--border-control`: `#78756C` (4.11:1 on `#F3F2EE`)
- Primary Ink `--text`: `#141413` (16.46:1 on `#F3F2EE`, 18.43:1 on `#FFFFFF`)
- Muted Ink `--text-muted`: `#52504A` (7.20:1 on `#F3F2EE`, 6.45:1 on `#E8E6DF`)
- Single Accent `--accent`: `#C4390D` Signal Vermilion (`#A62F0A` hover, `5.33:1` / `6.93:1` with `#FFFFFF`)
- Accent Text `--accent-ink`: `#B8330A` (5.33:1 on `#F3F2EE`)
- Semantic Status `--ok`: `#136F3A` (5.58:1 on `#F3F2EE`), `--info`: `#1D4ED8` (5.98:1 on `#F3F2EE`)

## Typography (5-Step Ladder)

- **UI & Display:** `Archivo` (`@fontsource/archivo`, weights 400, 500, 600, 700, `font-synthesis: none`)
- **Index & Specs:** `Chivo Mono` (`@fontsource/chivo-mono`, weights 400, 500, 600, `font-variant-numeric: tabular-nums`)
- **Scale:**
  - Display `H1`: `clamp(2.75rem, 1.4rem + 4.2vw, 5.25rem)`, weight 500, line-height 0.98, letter-spacing `-0.04em`
  - Section Head `H2`: `clamp(1.75rem, 1.35rem + 1.3vw, 2.5rem)`, weight 500, letter-spacing `-0.03em`
  - Lead Copy: `clamp(1.125rem, 1.02rem + 0.4vw, 1.375rem)`, weight 400, line-height 1.45
  - Body: `1rem` (`16px`), line-height 1.6
  - Technical Meta / Labels: `0.8125rem` (`13px`) Chivo Mono

## Layout Grammar & Structural Rules

1. Exposed 1px `--rule` grid lines organize bands, definition rows, and side-by-side panels instead of boxed dark cards (`box-in-box` prohibited).
2. Zero one-sided decorative colored borders (`border-left` / `border-top` > 1px prohibited).
3. Distinct band compositions:
   - Header bar with wordmark, 3 section links, and tactile segmented `EN | ID` switch.
   - Hero band: top metadata strip, unboxed large display `<h1>`, asymmetric split with lead + dual CTAs on the left and a 4-row hairline `<dl>` Hardware Spec Index on the right.
   - Selected Work (`#systems`): alternating full-width plates (`01 Noir App`, `02 Kantor AI`) with recessed dark bezels housing real `.webp` app screenshots, followed by a hairline-divided lower pair (`03 Noir Studio Content Engine`, `04 Noirskala`) with clean SVG schematics on `--bay`.
   - System Map & Trade-offs (`#architecture`): full-width interactive hub-and-spoke schematic + 4-column node strip + hairline 2-column Strengths & Limitations + hairline 4-column Engineering Disciplines index.
   - Contact Colophon (`#contact`): 2-column action + hairline link list and bottom bar with `© 2026 Sofyan Eka Febriyanto. All rights reserved.`.
4. Interactive Dossier Drawer slides from the right (`#F8F7F4` inspection sheet positioned below the sticky header so the `EN | ID` toggle stays reachable).

## Motion & Mobile-Native Rules

- Tactile press: `transform: scale(0.98)` over `110ms cubic-bezier(0.23, 1, 0.32, 1)`.
- Hover states wrapped strictly in `@media (hover: hover) and (pointer: fine)`.
- Mobile-native baseline: `viewport-fit=cover`, `safe-area-inset-*` padding, `-webkit-tap-highlight-color: transparent`, `touch-action: manipulation`, `>= 44px` tap targets, and `prefers-reduced-motion: reduce`.
