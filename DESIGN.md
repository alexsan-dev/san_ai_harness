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

<!-- impeccable:design-map -->
Name: san_ai_harness
World: medium-native-one-bit-desktop
Colors: primary: accent #EA580C; neutral: paper #FFFFFF; primary: accent-text-on-white #C2410C; primary: accent-dark-surface #F97316; neutral: surface-subtle #FAFAFA; neutral: ink #09090B (+6 more in the sidecar)
Fonts: Pixelify Sans (display, headline, title); Public Sans (body); JetBrains Mono (mono)
Spacing: xs 4px, sm 8px, md 12px, lg 16px, xl 24px, 2xl 28px, 3xl 32px
Radius: none 0px
North Star: "The One-Bit Engineering Desktop"
Rules:
- The Three-Orange Contrast Rule. Never place `#EA580C` as small text on `#FFFFFF` (`3.56:1`).
- The Binary Polarity Rule. Keep static structural architecture, workflow docs, and benchmark inventories on `#FFFFFF` paper windows and switch to inverted `#09090B` obsidian windows only for live verification simulators, dark CLI command panels, and raw honesty audits.
- (+4 more)
Elevation:
- Checkerboard Dither Offset: .win::after
- Primary Button Inner Rule: inset 0 0 0 2px #09090B, inset 0 0 0 3px #FFFFFF
- Active Tab & Mode Inset: inset 0 0 0 2px #09090B, inset 0 0 0 4px #F97316
- (+3 more)
Don't:
- Don't introduce blurred drop shadows, soft background gradients, glassmorphism, or rounded `border-radius` corners onto browser windows, buttons, inputs, tabs, or chips.
- Don't place `#EA580C` (`3.56:1`) or `#A1A1AA` (`2.56:1`) as readable text on `#FFFFFF` backgrounds, or use stipple dot patterns behind dense `13px` body copy.
- Don't replace static `.win-pip` squares with fake non-interactive `X`/zoom buttons, restore decorative `01_`/`02_` section numbers, or use `outline` for decorative inner button/tab borders where it would clobber `:focus-visible`.
- Don't mix non-SAN accent hues into the brand chassis, alter the `san_ai_harness` wordmark casing/underscores, or use small `12px` `Pixelify Sans` on compact interactive controls.
- Don't fabricate testimonials, client logos, stars, or unmeasured telemetry, add npm build tooling to `site/`, or leave development-only contract notes in shipping HTML/CSS/JS.
Map: logos/LOGO.md
Map: site/index.html
Map: site/app.js
Map: site/favicon.svg
Map: logos/
Map: site/
Map: logos/logo_icon.svg
Map: logos/logo_dark.svg
Full: .impeccable/design-full.md (read a section when you need its detail)
