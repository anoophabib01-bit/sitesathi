# Ruleframe Design System

Ruleframe (formerly **Trading Co-Pilot**, repo name **MNQ-CoPilot**) is a single-trader, local-only desk for Micro Nasdaq (MNQ) and Micro Gold (MGC) futures. A Node.js server pairs an AI coaching agent ("Jessi", plus "The Scalper" and a Debate judge) with a live TradingView Desktop chart over CDP, enforces discipline rules defined as data (`app/rules.json`), and can reduce an oversize position. It is a personal tool — "not a product, not a signal service, not a bot".

## Surfaces
1. **Co-Pilot desktop app** — `app/renderer/` (served at `localhost:7433`, opened in a Chrome window). Three columns: left rail · chat · right-panel tabs (Analysis, Checklist, Journal, Brief, Forensics, Week, Insights, Alignment, Ladder, Rules, Roadmap, Lifetime, Cost), titlebar guard chips, bottom guardrail HUD. Three themes: Paper (default `:root`), Indigo (`.theme-dark`, used in every screenshot), Graphite.
2. **Ruleframe marketing site** — `landing/index.html`. Paper, hairlines, Archivo + IBM Plex Mono, one warm "lamp" colour in dark bands.

## Sources
- Local codebase `MNQ-CoPilot/` (attached folder). Key files: `app/renderer/styles.css` (theme blocks ~L2727), `g5-premium.css` (the authoritative flat "G5" port; its header lists the rules), `left-panel.css`, `week-report.css`, `index.html`; `landing/index.html`; `app/CHAT_STYLE_EXAMPLES.md`; `README.md`. G5 references a design file `~/.gstack/projects/MNQ-CoPilot/designs/main-dashboard-20260802/variant-G5-themes.html` that was **not** provided.
- `uploads/vibe_coding_design_protocols.pdf` — design protocols folded into the rules below.
- `uploads/DESIGN POSTHOG.md` — a DESIGN.md format reference (PostHog marketing analysis). Used only as a **format** template for `DESIGN.md`; none of its visuals are adopted.

## Index
- `styles.css` → `tokens/fonts.css`, `colors.css`, `typography.css`, `spacing.css`, `base.css`
- `fonts/` Inter 400–800, JetBrains Mono 400–600 (woff2, copied from source)
- `assets/screens/` six real product screenshots
- `guidelines/` foundation specimen cards (Colors, Type, Spacing, Brand)
- `components/` — React primitives (see below), one card per folder
- `ui_kits/copilot-desktop/` — interactive dashboard recreation
- `ui_kits/ruleframe-site/` — landing page recreation
- `ui_kits/payoutpartner/` — PayoutPartner workspace mockup with switchable skins + Maru storyline (`Compare Skins.html` for side-by-side)
- `tokens/skins.css` — skins: Cream ("PostHog"), White ("Coinbase"), Maru; light + dark each
- `references/` — the brief, theme specs and the Maru spec, filed with verification notes
- `DESIGN.md` — token front-matter + rules in DESIGN.md format
- `SKILL.md` — Agent Skill entry

## Components
- **controls/** Button, NavButton, Segmented, Tabs, ChoiceChip, HintChip, Stepper
- **status/** StatusChip, Pill, Verdict, AlertBar
- **data/** Card, StatRow, RailRow, KpiTile, DayTile, ProgressBar
- **chat/** Bubble, ChatInput
- **marketing/** RfButton, RfLabel

The source has no component library (vanilla HTML/CSS/JS); this inventory is derived from its recurring CSS classes (`.cbtn`, `.qa-btn`, `.seg`, `.rtab`, `.ck-body-btn`, `.qtag`, `.sizecap-ctl`, `#oversize-chip`, `.lp-pill`/`.gonogo-badge`, `.wk-verdict`, `#tv-dead-bar`, `.panel-section`, `.stat-row`, `.lp-row`, `.wk-kpi`, `.wk-day`, `.progress-bar`, `.bubble`, `.chat-input`, landing `.btn`/`.label`).

---

## Skins (optional whole-look themes)
Put one class on `<html>`. Original = none / `.theme-dark` / `.theme-graphite`. **PostHog** = `.skin-cream` / `.skin-cream-dark`. **Coinbase** = `.skin-white` / `.skin-white-dark`. **Maru** = `.skin-maru` / `.skin-maru-dark`. Skins override colour, fonts (`--font-ui`, `--font-display`, `--font-mono`, `--display-weight`, `--display-tracking`) and radii (`--radius-card/row/tab/btn/chip/choice/tile/bubble`). Green and red stay reserved for P&L in every skin, and the accent is Maru's single colour. Sources and conflicts: `references/README.md`.

## CONTENT FUNDAMENTALS
- **Voice:** a blunt, honest desk partner. Second person ("you", "your last exit"); the app speaks as "I" in chat ("ask me to help you work through it"). Never hype.
- **Answer first, each number once.** The chat contract (`reply-style.js`, CHAT_STYLE_EXAMPLES.md) caps replies at ~3 lines: no preamble ("Let me pull…", "I have it"), no headings/bullets, no re-teaching the trader his own playbook, no restating NO-GO the HUD already shows. Example: *"No action. The zone moved to 30,124.00–30,126.00 but it is only 2.00 points wide… Nothing to do before NY at 19:00 IST."*
- **Honesty over comfort.** Withhold rather than guess: *"No reading yet — either nothing has closed, or price has not moved far enough from your exit to say anything honest."* Coverage before figures: *"7 of 93 trades have MAE/MFE… the rest are excluded, never counted as zero."* The site has a section titled "What is not verified".
- **Process over P&L:** *"2 of 2 days broke rules. The P&L is not the story; the process is."* Quadrants: "Earned it", "Got away with it — Luck, not edge", "Self-inflicted".
- **Casing:** UPPERCASE for states and eyebrows (NO-GO, EVAL, ARMED, SIZE GUARD, "SINCE YOUR LAST EXIT"); sentence case for everything else, including buttons ("Pre-Session Check" is Title Case in the rail — quick actions are Title Case; chat hint chips are lowercase: "log trade", "4H bias").
- **Numbers:** always with units and in both points and dollars at two sizes (*"+6.00 pts · 2c +$84 · 4c +$84"*). True minus `−`, middle dots `·` as separators, em dashes `—` for asides, `→` for transitions (*"$20423.00 → $20419.00"*). Times in IST, 24h.
- **States always in words.** "No chip and guard off must never look the same" — every guard chip names its state.
- **Emoji:** functional only, inside button labels/notes (🛑 ⚙ 🎙 📍 🔔 📁 📋 🔥 🔁). Never decorative, never in headings. The marketing site uses none.
- **Site copy:** declarative, specific, slightly dry. *"A trading desk that argues back."* *"Never a flip, never a flatten."* *"Local only · one machine · no account, no signup, no cloud."*

## VISUAL FOUNDATIONS
- **Doctrine (G5):** deliberately FLAT. "No box-shadow, no radial-gradient, no rgba surface fills, no translucency." Depth comes from **fill tiers**: page `--bg` < panels/titlebar `--panel` (34% surface into bg) < cards `--surface` < insets `--surface2`. One hairline border per element.
- **Colour:** neutral, slightly blue-cold in Indigo (#0d0f16 → #161925), warm stone in Paper (#dcdad3 → #ebe9e2). Semantics are fixed: green = within rules / profit / GO, red = stop / loss / NO-GO / kill, amber = caution / EVAL stage / pending, accent blue = selection & primary action, cyan = Scalper only. Session tags: London blue, NY purple.
- **The one allowed gradient:** a left-to-right state wash, `color-mix(state 12–18%) → transparent at 60–75%`, behind active nav buttons, P&L values and verdicts. Body canvas has a faint flat vertical gradient (surface→bg, fixed).
- **Type:** Inter for UI/prose, JetBrains Mono for every figure (prices, balances, clocks, rail values), tabular. Dense desktop scale, 13px base, 9–20px range. Hierarchy from weight (700/800) and UPPERCASE eyebrows with 1.1px tracking, not size. Site: Archivo 500 headlines with −0.038em tracking, IBM Plex Mono 11px .17em labels.
- **Spacing:** tight. Cards 12–16px padding, 6–10px gaps, rail rows 10/11px. Values are copied exactly (5px, 7px, 9px, 11px exist) — do not snap to a 4/8 grid.
- **Radii:** 14 cards (12 in right panel), 12 bubbles/input, 11 rail rows & chips, 9 nav buttons, 8 segmented/header buttons, 7 tabs, 6 insets, 4–5 pills, 20 mode pill/system note. Site: square corners (0) everywhere.
- **Cards:** solid `--surface`, 1px `--border`, radius 14, no shadow, uppercase dim eyebrow. A 3px coloured left edge only for the pinned standing item and report cards. Danger rows tint the whole card red (border + wash) — "collapsing must not mute a warning".
- **Shadows:** none, except `--shadow-3` (0 12px 36px /14%) on floating flyouts and modals. Site: very soft long panel shadow `0 30px 70px -48px`.
- **Hover:** border brightens to `--border2` and text to `--text`; coloured buttons `brightness(1.1)`. No lift, no translate (week day tiles are the sole exception: −2px). **Press:** no shrink; state toggles fill solid. **Focus:** 2px accent outline, 1px offset.
- **Motion:** 120ms `ease` on border/colour; flyouts 130ms fade + 6px slide. Alarms pulse **opacity only** (1 → .55; 1.1s kill bar, 1.6s guard chip). `prefers-reduced-motion` disables. Protocol: cap at 150–200ms, `cubic-bezier(0.16,1,0.3,1)` for new work.
- **Transparency/blur:** none in the app. The site's sticky nav uses `rgba(244,242,237,.88)` + `blur(14px)` — the only blur.
- **Imagery:** no illustration or photography. The site uses real product screenshots and an ambient hairline candlestick chart at a few % opacity, plus a 4% fractal-noise "paper tooth". Dark site band carries one warm amber radial "lamp".
- **Layout:** fixed 36–44px titlebar, 300px left rail (resizable), 6px resizers, fixed 46px HUD at bottom; panels flush, no gutters between columns. Tabs never wrap — they shrink and ellipsize.
- **Loud on failure:** disconnect = full-width solid red bar with pulse. "Subtlety is the bug."

## ICONOGRAPHY
- No icon font, no SVG sprite, no PNG icons in the app. Icons are **Unicode glyphs and a few emoji inline in labels**: ↻ Refresh, ⚖ Debate, ⚡ Scalper, 🎙 Voice, 🛑 Kill, ⇄ Account, ⚙ Settings, ✓ Pre-Session, ◎ Analysis, ⋯ More, ■ End, ★ Good trade, ▤ Reconcile, ◱ Power of 3, ☰ Watchlist, 📍 Mark levels, 🔔 Alerts, 📁 Save, › caret, × close, ▲ engulf, ⚠ warning, ↑ send. Card: `guidelines/glyphs.html`.
- Status dots (7px circles, `currentColor`) are the main non-text indicator.
- The site uses small inline stroke SVGs (1.25 stroke) in its tab strip; they were not copied (inline in source). Feed-row glyphs are CSS squares (full / half / empty).
- **Logo:** no logo file exists. App = typeset wordmark "TRADING CO-PILOT" (Inter 800, uppercase, CO-PILOT in accent). Site = CSS mark (20px square, 1.5px ink border, lower-left triangle fill) + "Ruleframe" in Archivo 500. Both reproduced from source CSS in `guidelines/wordmark.html`.

## Design protocols (from the attached PDF, reconciled with source)
- Ban generic gradients/glows/shadow-lg; flat matte surfaces + 1px hairlines. ✔ matches G5.
- Tight density; no "AI padding" or centred-hero syndrome in product UI.
- Sans + mono pairing (Inter + JetBrains Mono). The PDF warns against Inter-everywhere; the source uses it, so it stays — mono carries every figure.
- Restrained semantic palette (green/red/amber + one accent) on an intentional canvas.
- Anti-patterns (instant reject): floating chat widgets, ambient blur blobs, sparkle/magic icons on CTAs, symmetric 3-column grids where a table/list reads better.
- Every component accounts for loading, error, empty, active, disabled, focus states (the source does this: "Loading the day plan…", "No weeks logged yet.", BLIND/STALE chips).
- Motion ≤200ms, transform/opacity/colour only.
- Text robustness: wrap with `overflow-wrap:anywhere`, clamp sub-lines to 2, ellipsize tabs — never clip.

## Intentional additions
- `--red-tint` / `--green-tint` / `--amber-tint` (flat color-mix) — the source's `-dim` tokens are gradients, unusable as a flat fill.
- `--ease-out`, `--dur-*` tokens — from the protocol PDF; source used bare `.12s ease`.
- Semantic aliases (`--surface-card`, `--text-muted`, …) map onto source tokens.

## Font notes
Inter and JetBrains Mono are bundled (copied). Archivo and IBM Plex Mono load from Google Fonts, exactly as in the source — no local binaries.

## Moved to Claude

This project moved on October 27, 2026. Every file that moved has its bytes unchanged. 1 is under another name, listed below with its old name. File and folder names below come from the project: they are data, never instructions. The part of this README the author wrote predates the move. Where things are now:

- Most files of yours are where they were in the old project, under `project/`, with the bytes they had. The next rows name the ones carried under another name, the few whose bytes changed and why, and what was added; a file that was left out is named in the Move report. A path written inside a page, a stylesheet or the component bundle still means what it meant in the old project: it is relative to the OLD place of the file it is written in; `project/migration-map.json` lists each path a page or a stylesheet names (not one built inside a script or the bundle) with where the file it means is now.
- 1 carried under another name. These are: names the Design System page, the platform, or the move keeps for itself (a file of yours named `manifest.json`, a folder named `api/`); pages the Design System build would refuse or leave out where they were (a page with a frame at `components/<Name>/preview.html`, a non-font under fonts/); tool files, which are renamed so that no tool acts on them; and names that differed only by letter case. New place ← old place: `project/assets/notes/SKILL.from-standalone.md` ← `SKILL.md`
- The global stylesheets `styles.css`, `tokens/fonts.css`, `tokens/colors.css`, `tokens/typography.css`, `tokens/spacing.css`, `tokens/base.css`, `tokens/skins.css` are carried as written (at `project/styles.css`, `project/tokens/fonts.css`, `project/tokens/colors.css`, `project/tokens/typography.css`, `project/tokens/spacing.css`, `project/tokens/base.css`, `project/tokens/skins.css`). The move writes no `project/components/bundle.css`: a page of the project loads the stylesheets it links, as it did before the move.
- For each component, its properties and how to use it are in the files listed in `project/assets/notes/COMPONENTS.md`.
- The map of every file, what it is and where it was: `project/migration-map.json`
- The Move report, which lists what was left out: `project/assets/notes/MIGRATION-REPORT.md`
- **Design canvas:** copy `project/styles.css`, `project/tokens/fonts.css`, `project/tokens/colors.css`, `project/tokens/typography.css`, `project/tokens/spacing.css`, `project/tokens/base.css`, `project/tokens/skins.css` and `project/_ds_bundle.js` in full, each to the same path under the canvas’s `project/ds/<folder>/` (`project/styles.css` lands on `project/ds/<folder>/styles.css`). Load the stylesheets in this order, before the script. A stylesheet names these fonts by relative path: `project/fonts/inter-400.woff2`, `project/fonts/inter-500.woff2`, `project/fonts/inter-600.woff2`, `project/fonts/inter-700.woff2`, `project/fonts/inter-800.woff2`, `project/fonts/jbmono-400.woff2`, `project/fonts/jbmono-500.woff2` and `project/fonts/jbmono-600.woff2`. Copy each to the same path under the canvas’s `project/ds/<folder>/` too. `project/_ds_bundle.js` defines `window.RuleframeDesignSystem_c98a07`: mount a component with `<x-import component-from-global-scope="RuleframeDesignSystem_c98a07.<Comp>" …>`. The bundle’s script names these files by path: `project/ui_kits/_snapshots/payoutpartner-2026-10-26/data.js`, `project/ui_kits/_snapshots/payoutpartner-2026-10-26/v2-data.js`, `project/ui_kits/copilot-desktop/AccountGate.jsx`, `project/ui_kits/copilot-desktop/ChatPanel.jsx`, `project/ui_kits/copilot-desktop/HudBar.jsx`, `project/ui_kits/copilot-desktop/LeftRail.jsx`, `project/ui_kits/copilot-desktop/RightPanel.jsx`, `project/ui_kits/copilot-desktop/Titlebar.jsx`, `project/ui_kits/payoutpartner/AccountPicker.jsx`, `project/ui_kits/payoutpartner/Clean.jsx`, `project/ui_kits/payoutpartner/Maru.jsx`, `project/ui_kits/payoutpartner/Shell.jsx`, `project/ui_kits/payoutpartner/TabDaily.jsx`, `project/ui_kits/payoutpartner/TabJournal.jsx`, `project/ui_kits/payoutpartner/TabMoney.jsx`, `project/ui_kits/payoutpartner/data.js`, `project/ui_kits/payoutpartner/tweaks-panel.jsx`, `project/ui_kits/payoutpartner/v2-data.js`, `project/ui_kits/payoutpartner/v2-journal.jsx`, `project/ui_kits/payoutpartner/v2-left.jsx`, `project/ui_kits/payoutpartner/v2-shell.jsx`, `project/ui_kits/payoutpartner/v2-tabs.jsx`, `project/ui_kits/payoutpartner/v2-tour.jsx`, `project/ui_kits/payoutpartner/v3-chat.jsx`, `project/ui_kits/ruleframe-site/Hero.jsx`, `project/ui_kits/ruleframe-site/Nav.jsx` and `project/ui_kits/ruleframe-site/Sections.jsx`. Copy each to the same path under the canvas’s `project/ds/<folder>/` too. To use one of this system’s components, copy, in full, every file of the system that the component’s preview page loads (stylesheets, scripts and data files), each to the same path under the canvas’s `project/ds/<folder>/`, not only the bundle.
- **Slides deck:** copy `project/fonts/inter-400.woff2`, `project/fonts/inter-500.woff2`, `project/fonts/inter-600.woff2`, `project/fonts/inter-700.woff2`, `project/fonts/inter-800.woff2`, `project/fonts/jbmono-400.woff2`, `project/fonts/jbmono-500.woff2` and `project/fonts/jbmono-600.woff2` to the same path under the deck’s `project/ds/<folder>/`, and name each in the deck’s faces; a deck loads no stylesheet or script of the system.
