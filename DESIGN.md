---
name: "san_ai_harness"
description: "One-Bit Engineering Desktop paired with Swiss Precision SAN Series mechanical verification chrome"
world: "medium-native-one-bit-desktop"
colors:
  accent: "#EA580C"
  accent-text-on-white: "#C2410C"
  accent-dark-surface: "#F97316"
  paper: "#FFFFFF"
  snow: "#FAFAFA"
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
    fontSize: "clamp(2rem, 3.2vw, 2.95rem)"
    fontWeight: 700
    lineHeight: 1.04
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Pixelify Sans, JetBrains Mono, monospace"
    fontSize: "clamp(1.3rem, 2vw, 1.75rem)"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Pixelify Sans, JetBrains Mono, monospace"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Public Sans, system-ui, -apple-system, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "0em"
  label:
    fontFamily: "Pixelify Sans, JetBrains Mono, monospace"
    fontSize: "0.75rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.02em"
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
  3xl: "40px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "11px 18px"
  button-primary-hover:
    backgroundColor: "{colors.accent-text-on-white}"
    textColor: "{colors.paper}"
  button-secondary:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.mono}"
    rounded: "{rounded.none}"
    padding: "7px 12px"
  button-secondary-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  button-dark-eval:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 12px"
  button-dark-eval-hover:
    backgroundColor: "{colors.accent-dark-surface}"
    textColor: "{colors.ink}"
  input-flag-check:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.none}"
    width: "16px"
    height: "16px"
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
    padding: "6px 20px"
    height: "44px"
  chip-preset:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.border-light}"
    typography: "{typography.mono}"
    rounded: "{rounded.none}"
    padding: "4px 8px"
  chip-preset-selected:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
  card-window-chrome:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "28px"
  card-window-inverted:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "26px"
  custom-cli-marquee:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.mono}"
    rounded: "{rounded.none}"
    padding: "12px 14px"
  custom-san-chassis-mark:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    width: "46px"
    height: "46px"
---

# Design System: san_ai_harness

## Overview

**Creative North Star: "The One-Bit Engineering Desktop"**

`san_ai_harness` pairs the classic 1-bit monochrome workstation lineage (`medium-native-one-bit-desktop`) with the Swiss Precision `san_*` modular chassis specification defined in `logos/LOGO.md`. Every architectural claim, CLI command, and deterministic benchmark lives inside crisp square-cornered windows framed with `2px` black ink borders, `4px` pinstripe title bars, ordered pixel-stipple grounds, and zero-blur checkerboard dither shadows—explicitly refusing dark neon SaaS hero tropes, soft gradients, and decorative bento cards.

The system splits surface polarity strictly by operational role: light `#FFFFFF` paper windows carry onboarding commands, architecture inventories, and reproducible benchmark tables, while inverted `#09090B` obsidian windows run the live `PRE_TOOL_GUARD.MJS` regex simulator, the nuanced `TIER2_AB_HONESTY.MD` audit, and dark CLI terminal panels. Across the entire system, Signal Burnt / Signal Orange is never ornamental; it locks the `san_ai_harness` centerpiece bar, the animated `steps(4)` marching-ants CLI command perimeter, active `DENY` traps, and focus outlines. *(Build calibration note: the shipped stylesheet implements `Pixelify Sans` display typography and a `44px` minimum menu bar rather than earlier `Silkscreen` / `40px` drafts; the built site is normative.)*

**Key Characteristics:**
- Pure 1-bit `#FFFFFF` paper and `#09090B` carbon ink over an ordered `4px × 4px` pixel-stipple desktop canvas.
- Zero blur and zero CSS gradients as depth—windows elevate strictly via `2px` solid frames and `2px × 2px` checkerboard stipple-dither offset shadows.
- Three-tier Signal Orange contrast discipline separating `#EA580C` graphical borders (`3.56:1`), `#C2410C` white-background text/fills (`5.18:1`), and `#F97316` dark-surface alerts (`7.10:1`).
- Crisp bitmap-inspired `Pixelify Sans` headings paired with `Public Sans` technical prose and `tabular-nums` `JetBrains Mono` CLI/telemetry readouts.
- Authentic `160×160` 8px-grid SAN Series chassis SVG mark with `45°` chamfers, central orange lock bar, and `8×8px` center cutout across favicon, browser chrome, and repository lockups.
- Pure static HTML/CSS/JS execution with zero npm runtime dependencies, full FR/EN parity, keyboard accessibility, and strict `prefers-reduced-motion` support.

## Colors

A binary monochrome paper-and-ink palette disciplined by a single Signal Orange accent family calibrated into three contrast-verified surface roles.

### Primary
- **Signal Burnt Graphic (`accent`)**: Graphical accent reserved for `>= 3:1` UI components on `#FFFFFF` (`3.56:1` contrast): the central lock bar in light-theme SAN chassis SVGs, the animated marching-ants dashed border around the live `npx` builder, `:focus-visible` `2px` outlines, and the `.skip-link` border. Never used for small body text on white.
- **Signal Burnt Deep (`accent-text-on-white`)**: Text-safe orange on `#FFFFFF` paper (`5.18:1` WCAG AA contrast for both foreground text and white-on-orange fills): inline wordmark underscores (`.accent-us`), `v3.0.1` menu bar chip, `11/11` hero stat, `.text-action-link`, `PASS · VERT` / `PASS · GREEN` doctor status labels, `pill-mech` solid badges, and `.btn-primary-1bit` / `.inline-copy-btn` hover backgrounds.
- **Signal Orange (`accent-dark-surface`)**: Dark-surface primary signal (`7.10:1` on `#09090B`, `6.67:1` on `#121216`): `PRE_TOOL_GUARD.MJS` `DENIED` border and verdict heading, `.trap-input` caret and focus border, `.pill-deny`, `.ro-badge`, `.doctor-badge`, `.tier2-intro` inline code, `.honesty-callout` headings, active `.folder-tab` inner `2px` dashed outline, centered `6×6px` checked box indicator, `favicon.svg` / `san_harness_logo_dark.svg` lock bar, and the `SAN_INIT` desktop icon prompt line.

### Neutral
- **1-Bit Paper (`paper`)**: Desktop background canvas, light window fills, inverted text inside `#09090B` / `#C2410C` fills, and the `8×8px` cutout inside light SAN chassis marks.
- **Pure Snow (`snow`)**: High-brightness monochrome S-spine and wordmark ink used in dark-surface vector assets (`site/favicon.svg` and `logos/san_harness_logo_dark.svg`, `18.13:1` on `#0D1117`).
- **Carbon Ink (`ink`)**: Primary text (`19.90:1` on `#FFFFFF`), `2px` window chrome borders, checkerboard dither shadows, inverted dark window fills, primary action buttons, active segmented tabs, table headers, and light SAN chassis S-spine paths.
- **Zinc Ink (`ink-muted`)**: Secondary lead and description copy (`7.73:1` on `#FFFFFF`), status bar captions, read/write layer badges, dark preset chip/input/table borders (`#52525B`), and dark SAN chassis secondary rails.
- **Brushed Aluminum (`aluminum`)**: Ordered `4px` desktop background stipple dots, inline `code` background stipple dots, light SAN chassis secondary rails, dark window resize hashes, and dark README logo subtitles (`2.56:1` on white—restricted strictly to non-text patterns and light-mode chassis secondary rails).
- **Hairline Silver (`border-light`)**: Internal `1px` table cell and list dividers on light windows, `4px` zebra-row / callout stipple dots, and muted monospace metadata on dark inverted windows (`13.46:1` on `#09090B`).
- **Pinstripe Zinc (`hairline-zinc`)**: Dark window titlebar horizontal pinstripes, dark status bar top rule, and `.data-table th` column separators.
- **Chassis Charcoal (`charcoal`)**: Dark `favicon.svg` inner `rx="88"` hairline border, dark `mini-ab-table` row borders, `.cli-cmd-item` separators, and dark README logo rule.
- **Terminal Well (`well-dark`)**: Recessed `#141418` input and callout surface inside inverted dark windows (`14.48:1` with `#E4E4E7` callout copy). *(Note: `.trap-readout` uses `#121216` and `.mini-ab-table th` uses `#18181B` as minor recessed surface steps; `:root` also declares an unused `--steel: #71717A` variable omitted from normative tokens.)*

### Named Rules
**The Three-Orange Contrast Rule.** Never place `#EA580C` as small text on `#FFFFFF` (`3.56:1`). Use `#EA580C` strictly for graphical locks, borders, and focus rings; use `#C2410C` (`5.18:1`) for all orange text and button backgrounds on white; use `#F97316` (`7.10:1`) exclusively on `#09090B` / `#141418` dark surfaces.
**The Binary Polarity Rule.** Keep static structural architecture on `#FFFFFF` paper windows and switch to inverted `#09090B` obsidian windows only for live verification simulators, terminal CLI code panels, and raw honesty audits.

## Typography

**Display Font:** Pixelify Sans (with `'JetBrains Mono', monospace` fallback; weights `500`, `600`, `700` loaded)
**Body Font:** Public Sans (with `system-ui, -apple-system, sans-serif` fallback; weights `400`, `500`, `600`, `700` loaded)
**Label/Mono Font:** JetBrains Mono (with `ui-monospace, monospace` fallback; weights `400`, `500`, `700` loaded)

**Character:** Bitmap-grid `Pixelify Sans` titles anchor the 1-bit desktop chrome without sacrificing legibility, while humanist grotesque `Public Sans` sustains technical explanations and `JetBrains Mono` enforces strict tabular telemetry across CLI flags, hook regexes, and millisecond latencies.

### Hierarchy
- **Display** (`700`, `clamp(2rem, 3.2vw, 2.95rem)` desktop / `clamp(1.45rem, 6.2vw, 1.95rem)` `<= 760px`, line-height `1.04`, letter-spacing `-0.025em`): Primary `h1` headline inside `SAN_INIT.CLI` (`max-width: 19ch`, `text-wrap: balance`).
- **Headline** (`700`, `clamp(1.3rem, 2vw, 1.75rem)`, line-height `1.15`, letter-spacing `-0.02em`): Section window `h2` headings and hero benchmark stat values (`.stat-val` `clamp(1.35rem, 2vw, 1.85rem)`, line-height `1.05`, `tabular-nums`).
- **Title** (`700`, `1.5rem` hero lockup / `1.25rem` mobile / `1.125rem` layer summary `h3`, letter-spacing `-0.02em`): Brand lockups (`san_ai_harness`), layer explorer subheadings, and `1.05rem` `PRE_TOOL_GUARD.MJS` verdict badges.
- **Body** (`400`, `1rem` hero lead / `0.9375rem` section descriptions & Tier 2 intro / `0.875rem` callouts & doctor rows, line-height `1.55` base, `60ch–65ch` max measure): Engineering explanations, architectural summaries, and honest benchmark commentary.
- **Label** (`700`, `0.75rem`–`0.875rem`, line-height `1.2`, letter-spacing `0.02em` on pills): Window title pills (`.win-title-pill`), primary CTA (`.btn-primary-1bit`), language switcher (`.lang-btn`), dark probe button (`.trap-eval-btn`), folder explorer tabs (`.folder-tab`), and `PASS 6/6` badge in `Pixelify Sans`.
- **Mono** (`700` / `400`, `0.6875rem`–`0.9375rem`, line-height `1.45`, `font-variant-numeric: tabular-nums`): Menu bar links, desktop/mobile dock labels, CLI command output (`.cmd-output`), trap inputs, status bars, data tables (`.data-table` `0.84rem`, `.data-table th` uppercase `0.75rem`), and inline `code` badges.

### Named Rules
**The Tabular Telemetry Rule.** Apply `font-variant-numeric: tabular-nums` on every `code` element, `.stat-val`, `.data-table`, `.mini-ab-table`, and `.trap-hook-file` telemetry string so latency readouts and assertion counts align vertically during live state switches.

## Layout

Centered `1440px` maximum workspace width shared by the sticky top `.menubar` (`min-height: 44px`, `padding: 6px 20px`) and the `.desktop-plane` container (`padding: 24px 20px 64px`).

On viewports above `1120px`, `.desktop-plane` forms a 2-column grid (`76px minmax(0, 1fr)`, `gap: 20px`) pairing a sticky `76px` left pixel-icon dock (`.desktop-icons`, `top: 68px`, `gap: 18px`) with a vertical `.workspace-stack` (`gap: 40px`). The above-the-fold `.viewport-stage` arranges a 2-column, 2-row workbench (`minmax(0, 1.18fr) minmax(0, 0.92fr)`, `gap: 24px`): `SAN_INIT.CLI` spans both rows on the left (`grid-row: 1 / 3`), connected via a horizontal `28px` dotted `.pixel-connector` (`left: calc((100% - 24px) * 0.5619 - 2px); top: 28%`) to `PRE_TOOL_GUARD.MJS` (top right) and `BENCH_TIER1.LOG` (bottom right). Below the fold, windows split into a `minmax(0, 1.72fr) minmax(320px, 0.92fr)` benchmark grid (`.bench-split`), a `repeat(4, minmax(0, 1fr))` folder explorer strip (`.folder-strip`, `gap: 12px`), and an equal `1fr / 1fr` install-and-doctor split (`.install-split`, `gap: 24px`).

**Responsive Breakpoints:**
- **`<= 1120px` (Tablet / Narrow Desktop):** `.desktop-plane`, `.viewport-stage`, `.bench-split`, and `.install-split` collapse to single-column `minmax(0, 1fr)` flows; `.desktop-icons`, `.pixel-connector`, and `.win-hero` row spanning (`grid-row: auto`) are cleared; `.folder-strip` shifts to `repeat(2, minmax(0, 1fr))`.
- **`<= 760px` (Mobile Workstation):** `.menubar-nav`, `.version-chip`, and `.menu-ext-link` hide, retaining only the brand mark and `FR | EN` switcher; `.desktop-plane` tightens to `12px 12px 24px`; window bodies tighten to `14px` (`.hero-body`) or `16px`; `.hero-chassis-svg` scales to `40×40px`; `.bench-mini-grid`, `.folder-strip`, `.cmd-inner`, and `.cli-cmd-item` stack vertically; and `.mobile-dock` pins a 5-column fixed bottom bar (`1fr` each) with `body { padding-bottom: 64px; }`.

### Named Rules
**The Three-Window Workbench Rule.** Keep desktop onboarding above the fold as three simultaneous windows—`SAN_INIT.CLI` (left), `PRE_TOOL_GUARD.MJS` (top right), and `BENCH_TIER1.LOG` (bottom right)—before scrolling into deep matrices.

## Elevation & Depth

Zero blur, zero soft ambient drop-shadows, and zero color gradients are permitted on structural surfaces. Physical separation comes strictly from crisp `2px` `#09090B` borders, `6px` stipple-dither offset shadows, ordered background pixel textures, and binary `#FFFFFF` / `#09090B` polarity inversion.

### Shadow Vocabulary
- **Window Dither Offset (`.win::after`)**: Hard `2px × 2px` CSS `conic-gradient` 50% checkerboard pattern (`var(--ink) 90deg, transparent 90deg 180deg, var(--ink) 180deg 270deg, transparent 270deg`, `background-size: 2px 2px`) positioned at `inset: 6px -8px -8px 6px` (`z-index: -1`, `pointer-events: none`).
- **Checked Box Inset (`box-shadow: inset 0 0 0 2px var(--paper)`)**: Sharp `2px` unblurred inner frame separating the `#09090B` checkbox border from its centered `6×6px` `#F97316` lock square.
- **Ordered Stipple & Pinstripe Textures**: `4px × 4px` `#A1A1AA` `1px` radial dots ground the desktop canvas and inline `code`; `4px × 4px` diagonal `#D4D4D8` pixel-dot SVGs fill even table rows, `.os-callout`, and `.folder-tab:hover`; `4px × 4px` horizontal `1px` pinstripes texture `.win-titlebar` (`#09090B` on paper, `#3F3F46` on dark).

### Named Rules
**The Zero-Blur Dither Rule.** Never add `filter: blur()` or semi-transparent `rgba()` drop shadows to windows or cards; convey stacking solely via `2px` `#09090B` perimeter frames and `2px × 2px` checkerboard stipple-dither offsets.

## Shapes

Every browser container, button, input, pill, table cell, checkbox, and status bar enforces a strict **`0px` square-corner** rule (`border-radius` is absent throughout `site/styles.css`). Visual cadence relies on `1px`, `1.5px`, and `2px` solid `#09090B` borders, `2px` dashed `#F97316` trap/tab accents, `-45deg` diagonal `.resize-hash` corner ticks (`12×12px`), and `4px × 4px` pixel-aligned patterns.

Vector brand assets follow the `logos/LOGO.md` **Swiss Precision 8px Grid**: the `160×160` SAN Series chassis uses `45°` chamfers (`8px` on the outer S-spine and steel rails, `4px` on the `64×56px` central lock bar, and an `8×8px` square center cutout). Rounded corners (`rx="96"` outer / `rx="88"` inner) appear exclusively on the standalone `512×512` `site/favicon.svg` (`logos/san_harness_icon.svg`) app-icon badge.

## Components

### Buttons
- **Primary Action (`.btn-primary-1bit`)**: Square-cornered (`0px`), `#09090B` fill with `#FFFFFF` text, `2px solid #09090B` border plus an inset `1px solid #FFFFFF` outline (`outline-offset: -4px`), `Pixelify Sans` `0.875rem` bold, `padding: 11px 18px` (`10px 14px` mobile). Shifts to `#C2410C` (`--accent-text-on-white`) on `:hover` and `.is-copied` (`1400ms` feedback cycle with `.sr-live` announcement).
- **Secondary Action (`.btn-secondary-1bit`)**: `2px solid #09090B` outline on `#FFFFFF`, `JetBrains Mono` `0.8125rem` bold, `padding: 7px 12px`; inverts cleanly to `#09090B` fill / `#FFFFFF` text on `:hover`.
- **Dark Eval & Copy Actions (`.trap-eval-btn`, `.copy-mini-btn`, `.inline-copy-btn`)**: Inverted `#FFFFFF` / `#09090B` controls (`SONDER` / `PROBE`, `Copier` / `Copy`) that shift to `#F97316` on dark panels or `#C2410C` on light status bars when hovered.

### Chips & Tabs
- **Segmented Filter & CLI Tabs (`.tab-strip` / `.tab-btn`)**: Joined `2px solid #09090B` container with `1px solid #09090B` vertical dividers (`7px 12px` padding, `JetBrains Mono` `0.8125rem` bold); `.is-active` inverts to `#09090B` / `#FFFFFF`.
- **Dark Trap Presets (`.preset-chip`)**: `#09090B` background, `#D4D4D8` monospace `0.75rem`, `1px solid #52525B`, `4px 8px` padding; brightens border/text to `#FFFFFF` on `:hover` and inverts to solid `#FFFFFF` / `#09090B` bold when `.is-selected`.
- **Verdict & Permission Pills (`.pill-1bit`, `.ro-badge`, `.rw-badge`, `.doctor-badge`)**: `1.5px solid #09090B` crisp square badges: `.pill-mech` (`#C2410C` fill / `#FFFFFF` text), `.pill-struct` & `.pill-pass` (`#FFFFFF` / `#09090B`), `.pill-deny`, `.ro-badge`, and `.doctor-badge` (`#09090B` fill / `#F97316` text).

### Cards / Containers
- **1-Bit Window Chrome (`.win` & `.win-inverted`)**: Flex column framed by `2px solid #09090B` with `.win::after` dither shadow. Opens with `.win-titlebar` (`min-height: 38px`, pinstripe background, decorative non-interactive `14×14px` `.win-box` close/zoom SVGs with `aria-hidden="true"`, centered `.win-title-pill` in `Pixelify Sans` `0.75rem`), houses `.win-body` (`26px`–`28px` desktop padding, `14px`–`16px` mobile), and closes with `.win-statusbar` (`min-height: 28px`, `1px` top border, `-45deg` `.resize-hash`).
- **Tables & Callouts (`.data-table`, `.mini-ab-table`, `.honesty-callout`, `.os-callout`, `.explorer-pane`)**: Square `2px` (`1.5px` on nested `.layer-row` and `.honesty-callout`) bordered containers using `#09090B` table headers, `#D4D4D8` zebra stipple rows, and `4px` callout textures.

### Inputs / Fields
- **1-Bit Flag Checkbox (`.flag-check` / `.check-box`)**: Visually hidden native `<input type="checkbox">` paired with a `16×16px` `2px solid #09090B` square box. When `:checked`, fills `#09090B` with `inset 0 0 0 2px #FFFFFF` and renders a `6×6px` `#F97316` centered square (`::after`); `:focus-visible` adds a `2px solid #EA580C` outline (`outline-offset: 2px`).
- **Trap Probe Field (`.trap-input`)**: `#141418` dark well, `1.5px solid #52525B`, `#FFFFFF` `JetBrains Mono` `0.875rem`, `#F97316` `caret-color`, shifting border to `#F97316` on `:focus`.

### Navigation
- **Sticky System Menu Bar (`.menubar`)**: `position: sticky; top: 0; z-index: 100`, `#FFFFFF` fill, `2px solid #09090B` bottom rule, `min-height: 44px`, inline SAN brand mark + `Pixelify Sans` wordmark, mono links inverting on `:hover`, `v3.0.1` `.version-chip`, GitHub/npm links, and `2px`-bordered `FR | EN` `.lang-switch`.
- **Desktop Icon Dock (`.desktop-icons`) & Mobile Dock (`.mobile-dock`)**: Left sticky `32×32px` custom inline-SVG desktop shortcuts (`transition: transform 140ms ease-out`, disabled under `prefers-reduced-motion: reduce`) visible `> 1120px`; fixed 5-column bottom `.mobile-dock` active `<= 760px`.

### Signature Components
- **Marching-Ants CLI Frame (`.cmd-marquee` & `.cmd-inner`)**: Nested `2px solid #09090B` frame (`4px` padding) enclosing four `16px × 2px` / `2px × 16px` `50%` `#EA580C` linear-gradient dashed borders animated by `@keyframes antsRun { to { background-position: 16px 0, -16px 100%, 0 -16px, 100% 16px; } }` at `0.9s steps(4) infinite`. Under `@media (prefers-reduced-motion: reduce)`, `.cmd-inner` sets `animation: none` while preserving the crisp static `#EA580C` perimeter. CLI arguments wrap via `.cli-tok` (`white-space: nowrap`) and `.cli-tok-wrap` (`overflow-wrap: anywhere` for long package flags).
- **Live `PreToolUse` Trap Readout (`.trap-readout`)**: `#121216` dark terminal well executing regexes ported from `src/hooks/scripts/pre_tool_guard.mjs` and `pre_invocation.mjs` on input (`aria-live="polite"`). `.is-deny` draws `2px dashed #F97316` with `#F97316` verdict heading; `.is-pass` shifts to `2px solid #FFFFFF` with `#FFFFFF` badge.
- **4-Layer Folder Tabs (`.folder-strip` / `.folder-tab`)**: `2px solid #09090B` clickable folder cards (`12px 14px`, inline folder SVG + `Pixelify Sans` `0.8125rem`). Hover applies the `4px` stipple pattern; `.is-active` inverts to `#09090B` / `#FFFFFF` with `outline: 2px dashed #F97316; outline-offset: -5px`.
- **1-Bit SAN Series Chassis & Wordmark (`logos/LOGO.md` alignment)**: All inline brand marks (`22×22` menubar, `46×46` hero inside `2px` framed `#FFFFFF` box with `3px` padding, `34×34` footer) render the exact `160×160` SVG paths from `logos/LOGO.md` (`#09090B` S-spine, `#A1A1AA` rails, `#EA580C` central lock bar, `#FFFFFF` `8×8px` center cutout), while `site/favicon.svg` matches `logos/san_harness_icon.svg` (`512×512`, `#09090B` badge, `#FAFAFA` spine, `#52525B` rails, `#F97316` lock bar). Web inline wordmarks (`san_ai_harness`) render in `Pixelify Sans` `700` with `<span class="accent-us">_</span>` in `#C2410C` (`logos/san_harness_logo_*.svg` retain `ui-sans-serif` `800` for standalone GitHub README headers).

## Do's and Don'ts

Concrete visual and engineering guardrails grounded in the shipped implementation and `logos/LOGO.md`.

### Do:
- **Do** separate Signal Orange contrast roles strictly: `#EA580C` for graphics/borders/SAN light lock bars, `#C2410C` for orange text or white-text buttons on `#FFFFFF` (`5.18:1`), and `#F97316` on `#09090B` / `#141418` surfaces (`>= 6.67:1`).
- **Do** enforce `0px` square corners on every UI component, `2px solid #09090B` window frames, and `2px × 2px` checkerboard stipple-dither offset shadows (`.win::after`) with zero blur.
- **Do** preserve the `160×160` 8px-grid SAN Series chassis SVG geometry, `8×8px` center cutout, and colored underscores in `san_ai_harness` across `favicon.svg` and web chrome.
- **Do** stop stepped motion (`antsRun` on `.cmd-inner` and `.desk-icon svg` hover lift) under `@media (prefers-reduced-motion: reduce)` and keep `:focus-visible` `2px solid #EA580C` outlines and `.skip-link` active across all interactive controls.
- **Do** keep `site/` pure static HTML/CSS/JS with zero npm runtime dependencies, full bilingual FR/EN parity via `data-i18n`, and strictly measured, verifiable repository numbers (`11/11`, `0/4`, `70.37 ms` median, `99.51 ms` p95, Tier 2 A/B `100/100` in `132s`).

### Don't:
- **Don't** introduce blurred drop shadows (`box-shadow` with blur), soft background gradients, glassmorphism, or rounded `border-radius` corners onto browser windows, buttons, inputs, or chips.
- **Don't** place `#EA580C` or `#A1A1AA` as readable copy on `#FFFFFF` backgrounds (they fail WCAG AA `4.5:1` text contrast).
- **Don't** mix non-SAN accent hues into the brand chassis or rename/alter the `san_ai_harness` wordmark casing and underscored structure.
- **Don't** add fabricated testimonials, client logos, unmeasured telemetry, or npm build tooling into `site/`, or leave development-only direction-contract prose inside shipping HTML/CSS/JS artifacts.
- **Don't** revive deprecated or unused stylesheet artifacts (`Silkscreen` font references, `--steel: #71717A`, or orphan `.hero-identity` rules) on new surfaces.
