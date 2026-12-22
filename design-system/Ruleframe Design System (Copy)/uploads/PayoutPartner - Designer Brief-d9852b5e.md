# PayoutPartner — Designer Brief

Oct 26, 2026 · @Anoop Habib

## Product summary

PayoutPartner is a trading partner for prop-firm traders. It runs one cycle: buy an evaluation, pass it, get funded, take payouts, recover what you spent, and pay for the next account from profit. The journal and feedback loop is the core of the product. Charts and stats exist to feed it.

Working names: PayoutPartner ("Partner who helps me trade"), PayoutPilot, PayoutPath.

**The core loop the design must make visible:**

```
  BUY EVAL ──► PASS EVAL ──► FUNDED ──► PAYOUT
     ▲                                    │
     │        recover all eval costs      │
     └──── next account paid from profit ◄┘

  Every day inside the loop:
  PLAN ─► TRADE ─► JOURNAL ─► COACH FEEDBACK ─► better PLAN
```

Two goals the UI must keep in front of the trader at all times: spend less time in evaluation, and get back the money spent on evaluations.

## Users and scope

Design for the beta: a multi-user web app for retail traders working on prop-firm accounts, starting with US micro-futures (MNQ, MGC) and later FX firms. The founder's own desktop cockpit is the "power user" version of the same screens.

| User | What they need most |
| --- | --- |
| New trader | Learn how prop trading works, buy a first eval sensibly |
| Eval trader | Pass fast without breaching drawdown; daily discipline |
| Funded trader | Protect the account, reach payout, recover costs |
| Multi-account trader | One view across up to 5 accounts, one shared cost ledger |

Competitors to study and beat: TradeZella and TradesViz. Our edge is the coaching loop and the cost-recovery cycle, not more charts.

Open question: desktop-first or mobile-first? Assume desktop-first (traders journal at a desk), with the journal and coach usable on mobile.

## Brand: Maru the Candle

The whole app is themed around Maru, a candlestick character. Keep the design as minimal and simple as possible. Maru exists to keep traders motivated through the account-to-payout story.

**One character, two zoom levels**

- Daily view: Maru is today's candle. Green, red and wick length reflect today's P&L and discipline.
- Family Tree view: every account is a family member, and each account's portrait is its best day's candle.

**Maru and His Family Tree**

```
        [elder]   [elder]   [elder]      ← blown / breached accounts (greyed, honoured, lessons attached)
              \      |      /
               \     |     /
                 [ MARU ]                ← the live funded account
                /    |    \
           [child] [child] [child]       ← accounts bought with payout money
```

**Principle:** "Buying the next account should be earned, not sold." A child only appears when a payout has paid for it. The UI never nudges a user to buy after a loss.

**Kept separate from Maru:** prop-firm affiliate links run in their own continuously scrolling image strip (TrustMRR style). They must never sit inside the family tree or the coaching flow.

Visual tone: dark trading-desk palette, green and red reserved strictly for P&L, one accent colour for Maru. Theme colours must work in both dark and light mode, because the charts read colours from the theme.

## Screen map

The current app is a single-page desktop layout: a title bar, a left panel for account health, a right panel with tabs, and a coach chat. Beta screens (marked NEW) wrap around it.

```
 Landing (NEW) ─► Sign up / Login (NEW) ─► Prop-trading primer (NEW, first run)
                                                   │
                                                   ▼
                                  Account Picker (startup gate, 5 slots)
                                                   │
                                                   ▼
 ┌──────────────────────────── Main workspace ───────────────────────────┐
 │ Title bar: logo · account switch ⇄ · size/stage · Settings            │
 ├──────────────┬────────────────────────────────────────────────────────┤
 │ LEFT PANEL   │ RIGHT PANEL TABS                                       │
 │ Account      │ Analysis · Journal · Trades · Insights · Plan · Cost   │
 │ health       │                                                        │
 │ + End Session│ + Family Tree (NEW) · Hold-longer what-if (NEW)        │
 │ + End Day    │                                                        │
 ├──────────────┴────────────────────────────────────────────────────────┤
 │ Jessi — coach chat (dock / drawer)                                    │
 └───────────────────────────────────────────────────────────────────────┘
            Payment / plans (NEW) · Settings · Affiliate strip (NEW)
```

| Screen | Status | Purpose |
| --- | --- | --- |
| Landing | NEW | Explain the loop; affiliate strip |
| Sign up / Login | NEW | PostHog-landing-page style layout |
| Primer | NEW | How prop trading works, for new users |
| Account Picker | Exists | Choose or configure one of 5 account slots |
| Left panel | Exists | Balance, floor, target, drawdown, day actions |
| Analysis tab | Exists | Live session context and levels |
| Journal tab | Exists | Calendar, stats, daily journal — the core |
| Trades tab | Exists | Trade list and import |
| Insights tab | Exists | Day cards and coaching patterns |
| Plan tab | Exists | 90-day staged apprenticeship |
| Cost tab | Exists | Fees spent vs payouts, all accounts |
| Jessi chat | Exists | Accountability coach |
| Family Tree | NEW | Maru story across all accounts |
| Hold-longer what-if | NEW | P&L if held +5 min, +2 h, to end of day |
| Payment | NEW | Plans and checkout |

## Wireframes

These are low-fidelity structure sketches of what exists today. Layout and styling are open for the designer; the content and hierarchy are fixed.

### 1. Account Picker (startup gate)

It shows on every launch and reopens from ⇄ Account in the title bar.

```
┌──────────────────────── Choose your account ────────────────────────┐
│ Slot │ Name        │ Size ▾ │ Stage ▾ │ Balance  │ Last traded │      │
│  1   │ [ Lucid A ] │ 50K    │ EVAL    │ $50,420  │ 24/10/2026  │[Trade this]
│  2   │ [ Lucid B ] │ 100K   │ FUNDED  │ $101,180 │ 23/10/2026  │[Continue] │
│  3   │ [ empty   ] │ 50K    │ EVAL    │ —        │ —           │[Trade this]
│  …   │             │        │         │          │  · 12 days  │[Start fresh]
├──────────────────────────────────────────────────────────────────────┤
│ 2 breached accounts hidden (moved to Cost)        [Rebuild list]     │
└──────────────────────────────────────────────────────────────────────┘
```

States: empty slot, live, funded, BREACHED (red tag, then auto-hidden and logged to Cost).

### 2. Main workspace

```
┌─ PayoutPartner ───────────── 50K · EVAL ── ⇄ Account ── Settings ──┐
├───────────────────┬────────────────────────────────────────────────┤
│ BALANCE  $50,420  │ [Analysis][Journal][Trades][Insights][Plan][Cost]│
│ FLOOR    $48,420  │                                                │
│ TARGET   $53,000  │            ( active tab content )              │
│ CUSHION  $2,000   │                                                │
│ ▓▓▓▓▓▓░░░░ drawdn │                                                │
│ Today  +$180 · 2T │                                                │
│ Day cap  $1,111   │                                                │
│ [End Session]     │                                                │
│ [📁 End Day&Save] │                                                │
├───────────────────┴────────────────────────────────────────────────┤
│ Jessi ▸ "2 trades, plan followed. Stop for the day?"   [ type… ]   │
└────────────────────────────────────────────────────────────────────┘
```

In EVAL the buffer row is hidden and Target shows the clearance number. In FUNDED it shows buffer and payout target instead.

### 3. Journal tab (the core)

```
┌ Stat tiles: Net P&L │ Win rate │ Profit factor │ Avg W/L │ Expectancy │ Green days ┐
├───────── P&L calendar ‹ Oct 2026 › ─────────┬──── Discipline radar ─────┤
│ Mo  Tu  We  Th  Fr  Sa  Su │ Week           │     Rules                 │
│ +120 −80 +240  ·   ·   ·  · │ +280          │  Consistency   Risk       │
│ (green / red tiles, P&L + trade count)      │   Process     Edge        │
├──────────── Equity curve ───────────────────┴───────────────────────────┤
├──────────── Daily journal (newest first, collapsible) ──────────────────┤
│ ▸ Thu 24/10/2026   +$180   [note] [2 📷]                                │
│ ▾ Wed 23/10/2026   −$80                                                 │
│    Total trades · Winners · Losers · Gross · Commissions · Win% · PF   │
│    mini intraday curve  │  trades table                                 │
│    State of mind ▾  Followed plan ▾  Main mistake ▾                     │
│    [ free notes …                    ]  Lesson: [ one line ]            │
│    Screenshots: [thumb][thumb][+ add]                                   │
├──────────── Reports: P&L by weekday │ P&L by hour (IST) ───────────────┤
└──────────── Trade log (last 60, sticky header) ────────────────────────┘
```

Dropdown values today. State of mind: calm, focused, rushed, frustrated, revenge, fearful, overconfident. Followed plan: yes, partly, no. Main mistake: overtraded, revenge re-entry, oversized, moved stop, cut winner early, held loser, traded both sides, no pre-marked zone, traded outside session, chased entry.

### 4. Cost tab (shared across all accounts)

```
┌ Spent on evals $1,240 │ Payouts $900 │ Net recovery −$340 │ Accounts bought 9 ┐
├── Recovery bar: ▓▓▓▓▓▓▓░░░ 73% of costs recovered ──────────────────────────┤
│ Date │ Firm  │ Account │ Size │ Fee  │ Status (active/passed/blown) │ Payout │
└──────────────────────────────────────────────────────────────────────────────┘
```

### 5. Plan tab — 90-day apprenticeship

```
[ Stage 1 ]──gate: process score──►[ Stage 2 ]──gate──►[ Stage 3 ]
 Today's checklist  ☐ pre-marked zones  ☐ max trades  ☐ end-day review
```

Stages unlock on process and discipline, not P&L.

### 6. Jessi — coach chat

A dockable chat. Jessi reads every account, gives pre-session and end-of-day reviews, flags rule breaks live, and can switch tabs or accounts. Messages need clear types: coaching, warning (rule break), data correction (e.g. "Corrected balance from the ledger"), and quick-reply actions.

### 7. Family Tree (NEW)

See the Maru diagram above. Tap an account to open its history, best day and lesson.

### 8. Hold-longer what-if (NEW)

```
Trade 10:42  Long 2 MNQ   Actual +$60
 If held +5 min: +$110  │  +2 h: −$40  │  to EOD: +$210
 Verdict: exits early on winners · trailing-drawdown risk if held 2 h
```

## Data, states and rules

Numbers are the product. A trader decides each day from balance, floor and target, so these must never look wrong or stale.

| Field | Rule the UI must respect |
| --- | --- |
| Balance | Always start balance + sum of logged day results; never typed in |
| Floor | End-of-day trailing drawdown, derived from the same ledger |
| Target | Fixed by firm terms per account size (e.g. 50K eval → $53,000) |
| Day cap | Fixed by firm terms (e.g. 50K eval → $1,111) |
| Cushion | Balance − floor; the most important danger signal |
| Dates | D/M/YYYY everywhere; session times in IST |

**Account states:** empty → EVAL live → EVAL passed → FUNDED → payout(s) → BREACHED (retired, kept as history, logged to Cost).

**States every screen needs designed:** empty (no trades yet), loading, normal, close to floor (amber), breached (red, read-only), and data-corrected (a visible note when the app fixes a number).

**Separate actions:** "End Session" runs the coaching review. "End Day & Save" writes the day's snapshot. They must not look interchangeable.

**Per-account isolation:** each slot is its own dataset. Only the Cost ledger and lifetime archive are shared across accounts.

## New beta screens to design

1. **Landing page.** The headline explains the earn-your-next-account loop, with Maru as hero and the affiliate scroller below the fold.
2. **Sign up / Login.** Layout modelled on the PostHog landing page: clean, playful, dense with clarity.
3. **Prop-trading primer.** A short first-run walkthrough covering what an eval is, drawdown, payout rules and costs. It is skippable and can be reopened later.
4. **Payment / plans.** Plans page and checkout. Pricing is not decided yet.
5. **Family Tree.** The Maru storyline across all accounts.
6. **Hold-longer what-if.** A per-trade and per-day view of exits held longer.
7. **Onboarding to the first account.** Add a firm, size and stage, then land in the workspace.

## Constraints and deliverables

**Constraints**

- No code or repository access is part of this brief. Work from this doc and screenshots only.
- Use sample numbers only, never real account IDs or balances.
- Do not design anything around TradingView charts or branding. The market-data source for the beta is still being chosen.
- Charts are custom-drawn with no chart library, so keep chart styles simple: line, bars, radar, calendar tiles.
- Must work offline-friendly and in dark and light themes.

**Deliverables requested**

- [ ] Design system: colours, type, spacing, P&L colour rules, Maru character sheet
- [ ] Hi-fi screens: Account Picker, Main workspace, Journal, Cost, Plan, Jessi chat
- [ ] Hi-fi screens for the new beta pages listed above
- [ ] All states: empty, loading, near-floor, breached, data-corrected
- [ ] Mobile layouts for Journal and Jessi
- [ ] Clickable prototype of the core loop

**Open questions for the founder**

- Desktop-first, or equal priority for mobile?
- Final product name: PayoutPartner, PayoutPilot or PayoutPath?
- Pricing tiers for the payment page?
