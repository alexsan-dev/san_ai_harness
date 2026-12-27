---
name: "san_ai_harness"
description: "One-Bit Engineering Desktop paired with Swiss Precision SAN Series mechanical verification chrome (v4.0.0 Developer Flow Edition)"
world: "medium-native-one-bit-desktop"
colors:
  accent: "#EA580C"
  accent-text-on-white: "#C2410C"
  accent-dark-surface: "#F97316"
  paper: "#FFFFFF"
  surface-subtle: "#FAFAFA"
  ink: "#09090B"
  ink-muted: "#52525B"
  aluminum: "#A1A1AA"
  border-light: "#D4D4D8"
  hairline-zinc: "#3F3F46"
  charcoal: "#27272A"
  well-dark: "#141418"
typography:
  display:
    fontFamily: "Pixelify Sans, JetBrains Mono, monospace"
    fontSize: "clamp(2rem, 3.1vw, 2.85rem)"
    fontWeight: 700
    lineHeight: 1.04
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Pixelify Sans, JetBrains Mono, monospace"
    fontSize: "clamp(1.3rem, 2vw, 1.7rem)"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Pixelify Sans, JetBrains Mono, monospace"
    fontSize: "1.15rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Public Sans, system-ui, -apple-system, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "0em"
  mono:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.8125rem"
    fontWeight: 700
    lineHeight: 1.45
    letterSpacing: "0em"
    fontFeature: "tnum"
rounded:
  none: "0px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
  2xl: "28px"
  3xl: "32px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.mono}"
    rounded: "{rounded.none}"
    padding: "11px 18px"
  button-primary-hover:
    backgroundColor: "{colors.accent-text-on-white}"
    textColor: "{colors.paper}"
  button-mode:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.mono}"
    rounded: "{rounded.none}"
    padding: "7px 12px"
  button-mode-active:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  button-dark-eval:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.mono}"
    rounded: "{rounded.none}"
    padding: "0 12px"
  button-dark-eval-hover:
    backgroundColor: "{colors.accent-dark-surface}"
    textColor: "{colors.ink}"
  input-trap-command:
    backgroundColor: "{colors.well-dark}"
    textColor: "{colors.paper}"
    typography: "{typography.mono}"
    rounded: "{rounded.none}"
    padding: "8px 10px"
  nav-menubar:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.mono}"
    rounded: "{rounded.none}"
    height: "48px"
    padding: "6px 20px"
  chip-preset:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.border-light}"
    typography: "{typography.mono}"
    rounded: "{rounded.none}"
    padding: "5px 9px"
  chip-preset-selected:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
  tab-flow:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.mono}"
    rounded: "{rounded.none}"
    padding: "12px 13px"
  tab-flow-active:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  card-window-chrome:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
  card-window-inverted:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
  custom-cli-marquee:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.mono}"
    rounded: "{rounded.none}"
    padding: "12px 14px"
---

# Design System: san_ai_harness

## Overview

**Creative North Star: "The One-Bit Engineering Desktop"**

`san_ai_harness` v4.0.0 pairs the classic 1-bit monochrome workstation lineage (`medium-native-one-bit-desktop`) with the Swiss Precision `san_*` modular chassis specification defined in `logos/LOGO.md`. Every architectural claim, workflow stage, CLI command, and deterministic benchmark lives inside square-cornered windows framed with `2px` carbon ink borders, `4px` pinstripe title bars, static `10px` corner pips, ordered pixel-stipple desktop grounds, and zero-blur checkerboard dither offset shadows, refusing dark neon SaaS hero tropes, soft gradients, glassmorphism, and rounded bento cards.

The system splits surface polarity strictly by operational role: light paper windows carry onboarding commands (`SAN_INIT.CLI`), the 5-stage `DEVELOPER_FLOW.SYS` explorer, guardrail inventories (`MECHANICAL_GUARDS.SYS`), the 4-layer explorer (`ARCHITECTURE_LAYERS.SYS`), and `CLI_AND_DOCTOR.SH`, while inverted obsidian windows run the live `PRE_TOOL_GUARD.MJS` simulator, `BENCH_HONESTY.MD`, and dark CLI command panels. Signal Orange is never ornamental: it locks the `san_ai_harness` centerpiece bar, the hover/focus marching-ants CLI perimeter, active `DENY` traps, inset active tab frames, and `:focus-visible` outlines. In v4.0.0, all shipped dynamic containers in `site/index.html` pre-render English HTML before `site/app.js` hydrates EN/FR parity, keeping the single-column centered desktop (`max-width: 1320px`) crisp and free of horizontal overflow.

**Key Characteristics:**
- Pure 1-bit `#FFFFFF` paper and `#09090B` carbon ink over an ordered `4px × 4px` `#A1A1AA` pixel-stipple desktop canvas, with clean `#FAFAFA` (`surface-subtle`) behind dense small text, callouts, alternating rows, and active panes.
- Zero blur and zero CSS gradients as depth: windows elevate strictly via `2px` solid frames and `2px × 2px` checkerboard stipple-dither offset shadows, with `box-shadow: inset` reserved for active crisp inner borders so `:focus-visible` is never overridden.
- Three-tier Signal Orange contrast discipline separating `#EA580C` graphical borders and focus outlines (`3.56:1` on white), `#C2410C` white-background text and button fills (`5.18:1`), and `#F97316` dark-surface alerts (`7.10:1` on `#09090B`, `6.55:1` on `#141418`, `6.67:1` on `#121216`).
- Bitmap-inspired `Pixelify Sans` display headings paired with `Public Sans` technical prose and `tabular-nums` `JetBrains Mono` on compact buttons, segmented toggles, tabs, pills, badges, CLI commands, and telemetry tables.
- Authentic `160×160` 8px-grid SAN Series chassis SVG mark with `45°` chamfers, central orange lock bar, and `8×8px` center cutout across `site/favicon.svg`, browser chrome, and `logos/` assets.
- Pure static HTML/CSS/JS inside `site/` with zero npm runtime dependencies, full EN/FR parity (English-first), `>= 44px` mobile touch targets at `<= 760px`, hover/focus-only marching-ants motion, and strict `prefers-reduced-motion: reduce` support.

## Colors

A strict 1-bit monochrome palette of paper, carbon ink, and structural zinc neutrals anchored by a three-tier Signal Orange system calibrated to WCAG contrast limits.

### Primary
- **Signal Burnt Graphic** (`#EA580C`): Graphical locks, light-mode SAN Series lock bars (`logos/LOGO.md`), dashed marching-ants perimeter around the CLI builder frame, `theme-color` meta, skip-link border, and global `:focus-visible` `2px` outlines (`3.56:1` on `#FFFFFF`). Never used for small body text on white.
- **Signal Burnt Deep** (`#C2410C`): All orange text, underscored wordmarks (`san_ai_harness`), action links, `PASS` doctor indicators, hero stat accents, active flow-cell labels, and white-text button hover/copied fills on `#FFFFFF` (`5.18:1` on `#FFFFFF`).
- **Signal Orange** (`#F97316`): High-contrast dark-surface alerts, `DENY` badges, dark-mode SAN Series lock bars (`site/favicon.svg`, `logos/logo_icon.svg`, `logos/logo_dark.svg`), simulator carets, focus borders, inset active tab frames, and highlighted Tier 2 A/B metrics on `#09090B` / `#141418` (`7.10:1` on `#09090B`, `6.55:1` on `#141418`, `6.67:1` on `#121216`).

### Neutral
- **1-Bit Paper** (`#FFFFFF`): Primary light window background, sticky menu bar ground, titlebar pill knockouts, light SAN Series cutout nodes, and primary inverted text on carbon ink.
- **Subtle Surface** (`#FAFAFA`): Clean, stipple-free backing behind dense `13px` text, mode explainers, `DEVELOPER_FLOW.SYS` active panes, `.interop-callout`, alternating guard/table rows, hover states, and `.safe-update-note` callouts; also spine/wordmark ink on dark `logos/` marks (`logos/LOGO.md`).
- **Carbon Ink** (`#09090B`): Primary body ink, `2px` window chrome borders, dither offset shadows, inverted window backgrounds, primary buttons, active tabs, and light SAN Series chassis spine.
- **Zinc Ink** (`#52525B`): Muted descriptions, hero lead copy, status bar metadata, CLI helper notes (`7.73:1` on `#FFFFFF`, `7.41:1` on `#FAFAFA`), dark-surface secondary rails (`logos/LOGO.md`), and subtle dark input/chip borders.
- **Brushed Aluminum** (`#A1A1AA`): Desktop `4px × 4px` stipple dots, light SAN Series secondary anchor blocks (`logos/LOGO.md`), and dark resize-hash strokes (`7.76:1` on `#09090B`). Never used as readable text on `#FFFFFF` (`2.56:1`).
- **Hairline Silver** (`#D4D4D8`): Light table cell rules, guard list dividers, explainer borders, and readable secondary copy on `#09090B` (`13.46:1`).
- **Pinstripe Zinc** (`#3F3F46`): Dark window titlebar pinstripes, dark statusbar top rules, and dark table header column separators.
- **Chassis Charcoal** (`#27272A`): CLI command row dividers inside dark panels, Tier 2 comparison table row borders, and the `2px` outer stroke on `site/favicon.svg` (`rx="88"`).
- **Terminal Well** (`#141418`): Recessed simulator input background and `.honesty-callout` container inside inverted windows. Two local dark-well surfaces in `site/styles.css` sit directly adjacent for subtle tonal stepping: `#121216` on `.trap-readout` and `#18181B` on `.mini-ab-table th`. (`logos/LOGO.md` also notes `#0D1117` for dark SVG cutout nodes and `#E4E4E7` for light SVG dividers.)

### Named Rules
**The Three-Orange Contrast Rule.** Never place `#EA580C` as small text on `#FFFFFF` (`3.56:1`). Use `#EA580C` strictly for graphical locks, borders, and focus rings; use `#C2410C` (`5.18:1`) for all orange text and white-text button fills on white; use `#F97316` (`>= 6.55:1`) exclusively on `#09090B`, `#121216`, and `#141418` dark surfaces.

**The Binary Polarity Rule.** Keep static structural architecture, workflow docs, and benchmark inventories on `#FFFFFF` paper windows and switch to inverted `#09090B` obsidian windows only for live verification simulators, dark CLI command panels, and raw honesty audits.

## Typography

**Display Font:** `Pixelify Sans` (with `JetBrains Mono, monospace` fallback)
**Body Font:** `Public Sans` (with `system-ui, -apple-system, sans-serif` fallback)
**Mono Font:** `JetBrains Mono` (with `ui-monospace, monospace` fallback)

**Character:** Crisp bitmap-inspired `Pixelify Sans` headings anchor the 1-bit workstation silhouette, while `Public Sans` carries readable technical copy and `JetBrains Mono` handles every compact interactive control, tab, pill, CLI command, and telemetry readout with crisp legibility even at `12px–13px`. Headings apply `text-wrap: balance` (`h1`, `h2`, `.flow-header h3`, `.layer-summary h3`) and dense explanatory paragraphs apply `text-wrap: pretty` (`.mode-explainer`, `.section-desc`, `.honesty-callout p`, `.trap-reason`).

### Hierarchy
- **Display** (`700`, `clamp(2rem, 3.1vw, 2.85rem)`, `1.04`, `-0.025em`): Hero `h1` headline inside `SAN_INIT.CLI` (`max-width: 20ch`, balanced wrap; scales to `clamp(1.5rem, 6.2vw, 2rem)` at `<= 760px`).
- **Headline** (`700`, `clamp(1.3rem, 2vw, 1.7rem)`, `1.15`, `-0.02em`): Section window `h2` titles and `BENCH_TIER1.LOG` hero metric values (`clamp(1.3rem, 1.9vw, 1.75rem)`).
- **Title** (`700`, `1.15rem`, `1.2`, `-0.02em`): Brand lockup wordmarks (`1.5rem` hero / `1.05rem` menu bar / `1rem` footer), `DEVELOPER_FLOW.SYS` and `ARCHITECTURE_LAYERS.SYS` subheadings (`1.15rem`), and `PRE_TOOL_GUARD.MJS` verdict badges (`1rem`).
- **Body** (`400`, `1rem`, `1.55`, `0em`): Engineering descriptions, hero lead (`max-width: 60ch`), section intros (`0.9375rem`, `max-width: 68ch`), guardrail descriptions, and doctor checklists.
- **Mono** (`700`, `0.8125rem`, `1.45`, `tnum`): Sticky menu bar navigation, window titlebar pills (`0.75rem`, `letter-spacing: 0.04em`), primary copy CTA, mode toggles (`0.78rem`), `flow-tab` and `folder-tab` buttons, preset chips (`0.72rem`), CLI commands, status bars (`0.75rem`), badges (`0.6875rem–0.75rem`), and benchmark tables.

### Named Rules
**The Tabular Telemetry Rule.** Apply `font-variant-numeric: tabular-nums` on every `code` element, `.stat-val`, `.data-table`, `.mini-ab-table`, `.trap-hook-file`, and `.doc-pass` telemetry string so latency readouts (`68.56 ms` median, `80.25 ms` p95) and assertion counts align vertically during live updates.

**The Crisp Control Mono Rule.** Use `JetBrains Mono`—never small `12px` `Pixelify Sans`—on window titlebar pills, compact buttons, segmented install toggles, language switches, folder tabs, flow tabs, and badges so dense controls remain razor-sharp at every zoom level.

## Layout

Single-column centered desktop (`max-width: 1320px`, horizontal padding `20px`, vertical stack gap `32px`). In v4.0.0, the redundant left desktop icon dock was removed so wide benchmark matrices—including the 18-scenario Tier 1 disclosure table—sit cleanly inside the main column with zero horizontal overflow. All anchored `section[id]` and `article[id]` targets carry `scroll-margin-top: 64px` to clear the sticky `48px` menu bar, while `IntersectionObserver` updates `aria-current="location"` on `.menubar-nav` and `.mobile-dock` links as the user scrolls.

- **Band 1 — First-Viewport Workbench (`.viewport-stage`):** 2-column CSS grid (`minmax(0, 1.18fr) minmax(0, 0.92fr)`, `24px` gap) placing `SAN_INIT.CLI` across both rows on the left, `PRE_TOOL_GUARD.MJS` top right, and `BENCH_TIER1.LOG` bottom right. A `28px` dotted horizontal `.pixel-connector` bridges the top titlebars on desktop.
- **Band 2 — `DEVELOPER_FLOW.SYS`:** Full-width window housing a 5-column equal tab strip (`san_init`, `san_plan`, `san_build`, `san_verify`, `san_ship`, `10px` gap) above a 3-column metadata panel (`Goal`, `Worker(s)`, `Exit Gate`) and the `.interop-callout` coexistence strip—no decorative section numbers (`01_`/`02_`).
- **Band 3 — Proof Split (`.proof-split`):** Asymmetric 2-column grid (`minmax(0, 1.38fr) minmax(360px, 1fr)`, `24px` gap) pairing `MECHANICAL_GUARDS.SYS` (with the 18-scenario `<details>` drawer) beside the inverted `BENCH_HONESTY.MD` window.
- **Band 4 — `ARCHITECTURE_LAYERS.SYS`:** Full-width window with a 4-column folder tab strip (`Governance`, `Workers (4)`, `Hooks (3)`, `Skills (5)`, `12px` gap) over an `auto-fit` (`minmax(240px, 1fr)`) item grid.
- **Band 5 — `CLI_AND_DOCTOR.SH`:** 2-column grid (`minmax(0, 1.15fr) minmax(0, 0.85fr)`, `28px` gap) placing the essential CLI panel + expandable `+5 COMMANDS` drawer beside the 6-pillar `san-harness doctor` checklist.
- **Spacing Scale:** `xs` (`4px`), `sm` (`8px`), `md` (`12px`), `lg` (`16px`), `xl` (`24px`), `2xl` (`28px`), `3xl` (`32px`).
- **Tablet Breakpoint (`<= 1120px`):** Hides `.pixel-connector`; collapses `.viewport-stage`, `.proof-split`, `.install-grid`, and `.flow-meta-grid` to 1 column; wraps `.flow-strip` and `.folder-strip` to 2 columns.
- **Mobile Breakpoint (`<= 760px`):** Hides `.menubar-nav`, `.version-chip`, and `.menu-ext-npm`; fixes a 5-column `.mobile-dock` at the bottom (`46px` height); stacks `.flow-strip`, `.folder-strip`, `.guard-list li`, `.cmd-inner`, and `.cli-cmd-item` vertically; tightens window padding to `16px`; shrinks `.win::after` offset to `5px`; enforces `min-height: 44px` on `.lang-btn`, `.mode-btn`, `.preset-chip`, `.tab-btn`, `.trap-eval-btn`, `.copy-mini-btn`, `.inline-copy-btn`, `.folder-tab`, `.flow-tab`, and `.btn-primary-1bit`.

### Named Rules
**The Three-Window Workbench Rule.** Keep desktop onboarding above the fold as three simultaneous windows—`SAN_INIT.CLI` (left), `PRE_TOOL_GUARD.MJS` (top right), and `BENCH_TIER1.LOG` (bottom right)—before scrolling into deep flow tabs, guardrail matrices, or install references.

## Elevation & Depth

This system is strictly flat with zero blur and zero soft gradients. Windows never use `filter: blur()` or translucent `rgba()` drop shadows; depth is expressed solely through crisp `2px solid #09090B` borders and a hard-edged `2px × 2px` checkerboard stipple-dither offset shadow behind every `.win` frame.

### Shadow Vocabulary
- **Checkerboard Dither Offset** (`.win::after`, `inset: 6px -8px -8px 6px`, `5px` on `<= 760px`, `conic-gradient(#09090B 90deg, transparent 90deg 180deg, #09090B 180deg 270deg, transparent 270deg)` at `2px 2px`): Hard zero-blur offset shadow beneath every light and inverted window container.
- **Primary Button Inner Rule** (`box-shadow: inset 0 0 0 2px #09090B, inset 0 0 0 3px #FFFFFF`, shifting to `#C2410C` on hover/copied): Crisp double-border detail drawn inside `.btn-primary-1bit` via `box-shadow: inset` so `:focus-visible` (`outline: 2px solid #EA580C; outline-offset: 2px`) stays completely intact.
- **Active Tab & Mode Inset** (`box-shadow: inset 0 0 0 2px #09090B, inset 0 0 0 4px #F97316`): High-contrast Signal Orange inner lock frame on `.mode-btn.is-active`, `.flow-tab.is-active`, and `.folder-tab.is-active`—never using `outline` so keyboard focus rings remain visible outside the border.

### Motion Grammar
- **Hover/Focus Marching Ants (`antsRun 0.9s steps(4) infinite`):** Cycles the `16px × 2px` / `2px × 16px` `#EA580C` dashed border inside `.cmd-inner` strictly when `.cmd-marquee` is hovered (`:hover`) or focused within (`:focus-within`)—static at rest to reduce visual noise.
- **Drawer Caret Rotation (`transform 140ms ease-out`):** Rotates `.drawer-caret` `90deg` when `<details>` is open.
- **Reduced Motion (`@media (prefers-reduced-motion: reduce)`):** Disables smooth scrolling, freezes `antsRun` (`animation: none`), and removes `.drawer-caret` transitions.

### Named Rules
**The Zero-Blur Dither Rule.** Never add blurred `box-shadow`, `filter: blur()`, or semi-transparent `rgba()` shadows to windows or cards; convey stacking solely via `2px` `#09090B` perimeter frames, `box-shadow: inset` inner locks, and `2px × 2px` checkerboard stipple-dither offsets.

## Shapes

Every shipped UI surface uses `0px` square corners (`rounded.none`). There are no rounded cards, pill buttons, or circular avatars inside `site/` (the sole rounded mark in the repository is the standalone app-icon badge container in `site/favicon.svg` / `logos/logo_icon.svg` at `rx="96"` on `512×512`, matching `logos/LOGO.md`).

- **Window Geometry:** `2px solid #09090B` frames, `38px` min-height titlebars filled with horizontal `4px` SVG pinstripe patterns (`#09090B` on `#FFFFFF`, `#3F3F46` on `#09090B`), centered knocked-out monospace title pills, static `10px × 10px` `.win-pip` squares (explicitly non-interactive, replacing earlier misleading `X`/zoom glyphs), `30px` min-height status bars, and `12px × 12px` diagonal `-45deg` `.resize-hash` ticks.
- **SAN Series Mark:** `160×160` 8px-grid invariant chassis with opposing L-bracket spine paths, opposing structural anchor rails, `45°` outer chamfers, central Signal Orange mechanical lock bar (`x: 48..112`, `y: 68..92`), and centered `8×8px` cutout node.

## Components

Every component is square-cornered (`0px`), high-contrast, keyboard-accessible (`:focus-visible` `2px solid #EA580C`, `outline-offset: 2px`), and built on `JetBrains Mono` for compact controls.

### Buttons
- **Shape:** Square (`0px` radius), `2px` solid border on primary and mode controls.
- **Primary (`button-primary`, `.btn-primary-1bit`):** `#09090B` fill, `#FFFFFF` `JetBrains Mono` `700` text (`0.8125rem`), `11px 18px` padding, `box-shadow: inset` paper inner rule.
- **Primary Hover / Copied (`button-primary-hover`):** Flips fill to `#C2410C` with matching `#C2410C` outer inset band and `#FFFFFF` inner rule (`min-height: 44px` on `<= 760px`).
- **Mode Toggle (`button-mode` / `button-mode-active`, `.mode-btn`):** `#FFFFFF` fill / `#09090B` text (`7px 12px`, `0.78rem` mono); hover `#FAFAFA`; active flips to `#09090B` / `#FFFFFF` with `box-shadow: inset` `#F97316` lock frame.
- **Dark Simulator Action (`button-dark-eval` / `button-dark-eval-hover`, `.trap-eval-btn`):** `#FFFFFF` fill / `#09090B` text (`0 12px`, `2px solid #FFFFFF`) inside dark windows; hover shifts to `#F97316` fill and border with `#09090B` text.
- **Utility Copy Controls (`.copy-mini-btn`, `.inline-copy-btn`):** Crisp compact `JetBrains Mono` copy buttons (`0.75rem`) inverting to `#F97316` (dark panels) or `#C2410C` (light statusbars) on hover/copied.

### Chips & Tabs
- **Dark Preset Chips (`chip-preset` / `chip-preset-selected`, `.preset-chip`):** `#09090B` fill, `#D4D4D8` text, `1px solid #52525B`, `5px 9px`, `0.72rem` mono; hover brightens border/text to `#FFFFFF`; selected inverts to `#FFFFFF` fill with `#09090B` bold text.
- **Developer Flow Tabs (`tab-flow` / `tab-flow-active`, `.flow-tab`):** WAI-ARIA `role="tablist"` buttons (`12px 13px`, `2px solid #09090B`, `#FFFFFF` fill, `0.8125rem` mono title + `Public Sans` subtitle). Hover uses `#FAFAFA`; active inverts to `#09090B` / `#FFFFFF` with `#F97316` `box-shadow: inset` frame and `#D4D4D8` subtitle.
- **Architecture Folder Tabs (`.folder-tab`) & Filter Strip (`.tab-btn`):** Folder tabs share `.flow-tab` active inset treatment with inline `20×17` SVG folder outlines. Filter strip buttons inside the 18-scenario drawer join inside a `2px solid #09090B` perimeter with `1px` dividers.

### Cards / Window Chrome
- **Light Window (`card-window-chrome`, `.win`):** `0px` corners, `#FFFFFF` fill, `#09090B` text, `2px solid #09090B` border, `4px` pinstripe titlebar, static `.win-pip` squares, `.win-statusbar`, and `.win::after` dither offset shadow.
- **Inverted Window (`card-window-inverted`, `.win-inverted`):** `#09090B` fill, `#FFFFFF` text, `#3F3F46` pinstripe titlebar, `#FFFFFF` bottom titlebar rule and corner pips, `#141418` wells (`.honesty-callout`), and `#A1A1AA` resize hash.
- **Padding:** `26px 28px` on `.hero-body` and `.section-body`; `24px` on `.tier2-body`; `18px 20px` on `.trap-body` and `.bench-mini-body`; `16px` across mobile `<= 760px`.

### Inputs / Fields
- **Trap Probe Command Input (`input-trap-command`, `.trap-input`):** Recessed `#141418` well, `#FFFFFF` `JetBrains Mono` text (`0.85rem`), `#F97316` caret, `1.5px solid #52525B` border, `8px 10px` padding, `0px` radius. Focus shifts border to `#F97316` while preserving the global `2px solid #EA580C` `:focus-visible` outline.

### Navigation
- **Sticky System Menu Bar (`nav-menubar`, `.menubar` / `.menubar-inner`):** `min-height: 48px`, `6px 20px` padding, `#FFFFFF` fill, `2px solid #09090B` bottom border, inline `22×22` SAN mark + `san_ai_harness` wordmark, `JetBrains Mono` nav links (`aria-current="location"` scroll-spy highlights invert to `#09090B` / `#FFFFFF`), `v4.0.0` bordered version chip (`#C2410C`), external links, and joined `EN | FR` toggle (English active by default).
- **Mobile Quick Dock (`.mobile-dock`):** Fixed 5-column bottom bar on `<= 760px` (`min-height: 46px`, `border-top: 2px solid #09090B`) mirroring `Init`, `Flow`, `Proof`, `Layers`, and `CLI`.

### Disclosure Drawers & Data Tables
- **Drawers (`.disclosure-drawer`):** Native `<details>` framed in `2px solid #09090B` with animated `90deg` SVG caret (`140ms ease-out`), inverting its `<summary>` to `#09090B` / `#FFFFFF` with a `#F97316` bordered count pill when open.
- **Tables (`.data-table`, `.mini-ab-table`):** Wrapped in `.table-scroll` (`overflow-x: auto`), `tabular-nums` alignment, `#09090B` header row (light tables) or `#18181B` header row (dark Tier 2 table), `#FAFAFA` even-row striping on light tables, and crisp `1.5px` status pills (`.pill-deny`, `.pill-mech`, `.pill-pass`).

### Marching-Ants CLI Builder Frame
- **CLI Marquee (`custom-cli-marquee`, `.cmd-marquee` / `.cmd-inner`):** Outer `2px solid #09090B` frame with `4px` paper gutter wrapping `.cmd-inner` (`12px 14px` padding) ringed by a `16px × 2px` / `2px × 16px` `#EA580C` dashed border. Static at rest; animates `antsRun 0.9s steps(4) infinite` exclusively on `:hover` and `:focus-within`, and halts under `prefers-reduced-motion: reduce`. Pairs the token-wrapped monospace `npx` command with `.btn-primary-1bit`.

### SAN Series Chassis & Wordmark
- **Brand Lockup:** Preserves the exact `160×160` geometry from `logos/LOGO.md` (`46×46` bordered hero badge, `22×22` menu bar icon, `30×30` footer mark, `512×512` `site/favicon.svg`) beside lowercase `san_ai_harness` with `#C2410C` underscores on white.

## Do's and Don'ts

### Do:
- **Do** separate Signal Orange contrast roles strictly: `#EA580C` for graphics, borders, focus rings, and light SAN lock bars (`3.56:1`), `#C2410C` for orange text or white-text button fills on `#FFFFFF` (`5.18:1`), and `#F97316` on `#09090B`, `#121216`, and `#141418` dark surfaces (`>= 6.55:1`).
- **Do** enforce `0px` square corners on every UI component, `2px solid #09090B` window frames, static `10px × 10px` `.win-pip` titlebar squares, clean `#FAFAFA` backing behind small text, and `2px × 2px` checkerboard dither offset shadows (`.win::after`) with zero blur.
- **Do** use `JetBrains Mono` on compact buttons, pills, tabs, badges, and titlebar labels, use `box-shadow: inset` for active inner borders so `:focus-visible` (`2px solid #EA580C`, `outline-offset: 2px`) is never overridden, and enforce `min-height: 44px` on mobile interactive controls (`<= 760px`).
- **Do** trigger `antsRun` marching-ants animation strictly on `:hover`/`:focus-within`, halt all motion and smooth scroll under `@media (prefers-reduced-motion: reduce)`, and preserve pre-rendered English HTML inside every dynamic container in `site/index.html`.
- **Do** keep `site/` pure static HTML/CSS/JS with zero npm runtime dependencies, full EN/FR parity, `max-width: 1320px` single-column layout, and exact measured numbers backed by `benchmarks/results/guardrail-benchmark.json` (`13/13` blocked vs `0/13`, `0/5` FP, `68.56 ms` median, `80.25 ms` p95, Node `v24.16.0`) and `benchmarks/results/workflow-ab.json` (starter `26/100`, Arm A `100/100` `exit 0` `235s` vs Arm B `100/100` `exit 124` `242s` awaiting `san-auditor`).

### Don't:
- **Don't** introduce blurred drop shadows, soft background gradients, glassmorphism, or rounded `border-radius` corners onto browser windows, buttons, inputs, tabs, or chips.
- **Don't** place `#EA580C` (`3.56:1`) or `#A1A1AA` (`2.56:1`) as readable text on `#FFFFFF` backgrounds, or use stipple dot patterns behind dense `13px` body copy.
- **Don't** replace static `.win-pip` squares with fake non-interactive `X`/zoom buttons, restore decorative `01_`/`02_` section numbers, or use `outline` for decorative inner button/tab borders where it would clobber `:focus-visible`.
- **Don't** mix non-SAN accent hues into the brand chassis, alter the `san_ai_harness` wordmark casing/underscores, or use small `12px` `Pixelify Sans` on compact interactive controls.
- **Don't** fabricate testimonials, client logos, stars, or unmeasured telemetry, add npm build tooling to `site/`, or leave development-only contract notes in shipping HTML/CSS/JS.
