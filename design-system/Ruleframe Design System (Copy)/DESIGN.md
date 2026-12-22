---
version: alpha
name: Ruleframe-design
description: |
  A flat, dense, single-trader futures desk. Three columns on a near-black indigo canvas (#0d0f16) — left rail, chat, right-panel tabs — separated by fill tiers rather than shadow. Inter carries UI and prose at a 13px base; JetBrains Mono carries every price, balance and clock. Colour is strictly semantic: green within rules, red stop, amber caution, one blue accent for selection, cyan reserved for the Scalper. The system's voice is loud only on failure: dead feeds get a pulsing full-width red bar, every guard chip names its state in words. The marketing site (Ruleframe) is its paper-and-hairline sibling in Archivo + IBM Plex Mono with square corners and a single warm lamp colour.

colors:
  bg: "#0d0f16"
  surface: "#161925"
  surface2: "#1b1f2d"
  surface3: "#222738"
  border: "#252a3a"
  border2: "#363c52"
  text: "#e7e9f2"
  text-mid: "#b7bdd0"
  text-dim: "#8890a8"
  green: "#3ecf8e"
  red: "#f0576b"
  amber: "#f0b64c"
  accent: "#5b8cff"
  cyan: "#4fd6e8"
  london: "#3b82f6"
  ny: "#a855f7"
  paper-bg: "#dcdad3"
  paper-surface: "#ebe9e2"
  paper-text: "#2a2925"
  paper-accent: "#33322d"
  graphite-bg: "#0b0b0c"
  graphite-surface: "#17171a"
  rf-paper: "#f4f2ed"
  rf-card: "#fffefb"
  rf-ink: "#16161a"
  rf-ink-2: "#6d6a64"
  rf-rule: "#dcd7cd"
  rf-dark: "#101011"
  rf-lamp: "#c8863a"
  rf-ok: "#4f6b57"
  rf-warn: "#8a6a33"
  rf-stop: "#8d4f3f"

typography:
  bias-display: { fontFamily: Inter, fontSize: 20px, fontWeight: 800 }
  instrument: { fontFamily: Inter, fontSize: 17px, fontWeight: 800 }
  price: { fontFamily: JetBrains Mono, fontSize: 17px, fontWeight: 800 }
  kpi: { fontFamily: Inter, fontSize: 15px, fontWeight: 700, fontVariantNumeric: tabular-nums }
  verdict: { fontFamily: Inter, fontSize: 14px, fontWeight: 700, lineHeight: 1.35, letterSpacing: -0.01em }
  rail-value: { fontFamily: JetBrains Mono, fontSize: 13.5px, fontWeight: 700 }
  body: { fontFamily: Inter, fontSize: 13px, fontWeight: 400, lineHeight: 1.55 }
  label: { fontFamily: Inter, fontSize: 12.5px, fontWeight: 400 }
  button: { fontFamily: Inter, fontSize: 11.5px, fontWeight: 700 }
  eyebrow: { fontFamily: Inter, fontSize: 11px, fontWeight: 700, letterSpacing: 1.1px, textTransform: uppercase }
  tab: { fontFamily: Inter, fontSize: 10.5px, fontWeight: 700 }
  pill: { fontFamily: Inter, fontSize: 9px, fontWeight: 800, letterSpacing: 0.06em }
  rf-h1: { fontFamily: Archivo, fontSize: "clamp(2.4rem,4.6vw,3.6rem)", fontWeight: 500, lineHeight: 1.02, letterSpacing: -0.038em }
  rf-h2: { fontFamily: Archivo, fontSize: "clamp(1.75rem,3vw,2.4rem)", fontWeight: 500, lineHeight: 1.08, letterSpacing: -0.032em }
  rf-body: { fontFamily: Archivo, fontSize: 16px, fontWeight: 400, lineHeight: 1.62 }
  rf-label: { fontFamily: IBM Plex Mono, fontSize: 11px, fontWeight: 500, letterSpacing: 0.17em, textTransform: uppercase }

rounded: { pill-xs: 4px, inset: 6px, tab: 7px, seg: 8px, nav: 9px, md: 10px, row: 11px, bubble: 12px, card: 14px, mode: 20px, rf: 0px }

spacing: { "1": 2px, "2": 4px, "3": 6px, "4": 8px, "5": 10px, "6": 12px, "7": 14px, "8": 16px }

components:
  header-button: { backgroundColor: "{colors.surface2}", border: "1px {colors.border}", textColor: "{colors.text-dim}", typography: "{typography.button}", rounded: "{rounded.seg}", padding: 7px 12px }
  header-button-scalper: { backgroundColor: "{colors.cyan}", textColor: "#fff" }
  header-button-voice: { backgroundColor: "{colors.accent}", textColor: "#fff" }
  nav-button: { backgroundColor: "{colors.surface2}", border: "1px transparent", rounded: "{rounded.nav}", padding: 10px 12px, typography: "12.5px/600" }
  nav-button-primary: { border: "1px {colors.green}", background: "green 14% → transparent 75%" }
  segmented: { track: "{colors.surface2} + 1px border, radius 8, padding 2", option: "6px 12px, radius 6, 11px/700", active: "solid accent | amber (stage) | text (who-trades)" }
  tab: { backgroundColor: "{colors.surface}", border: "1px {colors.border}", rounded: "{rounded.tab}", padding: 6px 7px, active: "solid accent" }
  card: { backgroundColor: "{colors.surface}", border: "1px {colors.border}", rounded: "{rounded.card}", shadow: none, padding: 14px 16px }
  rail-row: { backgroundColor: "{colors.surface}", rounded: "{rounded.row}", padding: 10px 11px, grid: "1fr auto 10px" }
  guard-chip: { backgroundColor: "{colors.surface}", rounded: 11px, padding: 3px 9px, dot: 7px, failure: "pulse opacity 1.6s" }
  pill: { backgroundColor: "{colors.surface2}", border: "1px state", textColor: state }
  bubble: { backgroundColor: "{colors.surface}", user: "{colors.surface2}", rounded: "{rounded.bubble}", padding: 14px 16px }
  system-note: { rounded: "{rounded.mode}", padding: 6px 14px, typography: 11px dim }
  chat-input: { backgroundColor: "{colors.surface2}", rounded: "{rounded.bubble}", send: "solid accent, radius 9" }
  verdict: { borderLeft: "3px state", background: "state wash", rounded: "0 6px 6px 0", padding: 10px 12px }
  kill-bar: { backgroundColor: "{colors.red}", textColor: "#fff", typography: "13px/800 .06em", pulse: 1.1s }
  rf-button: { backgroundColor: "{colors.rf-ink}", textColor: "{colors.rf-paper}", rounded: 0, padding: 9px 18px, hover: "opacity .86" }
---

## Overview
See `readme.md` for full CONTENT / VISUAL / ICONOGRAPHY guidance. This file is the machine-readable token summary.

## Do
- Use fill tiers (bg < panel < surface < surface2) for depth; one hairline per element.
- Put every figure in JetBrains Mono, tabular; show points and dollars.
- Name every state in words; tint the whole row when it carries danger.
- Keep transitions ≤200ms on colour/border/opacity.

## Don't
- No shadows on in-column elements (flyouts/modals only), no glows, no glass, no radial gradients in the app.
- No second accent colour; cyan is the Scalper's only.
- Don't wrap the tab strip; don't clip text — clamp or ellipsize.
- No decorative emoji, no illustrations, no sparkle icons.
