MNQ Co-Pilot · App theme spec · 25 Oct 2026

# Maru and His Family

The theme for the whole app. **Maru is your trading day. His family is every account you've bought.** The family grows only when the next account is earned, so each new account is bought by a better trader than the last one.

Idea 1

**Maru is today.** One candle per session, drawn from your own record.

Idea 2

**Every account is family.** Elders, Maru, and Children paid for by payouts.

Idea 3

**One number: Recovery %.** Payouts received ÷ fees spent. 100% means the next account is free.

**The promise of the app:** buying the next account is something you earn, not something you're sold. If a screen nudges a purchase that the trader hasn't earned, it's a bug.

Cast

## Maru is seen. Jessi is heard.

Maru and his family never speak. They are drawings of what happened, so they can't be wrong. Jessi is the only voice: she reads the family out loud, explains it, and pushes back.

The voice

#### Jessi

Interprets, warns, refuses. Says things like **"Recovery is at 38%. Two more clean weeks before the next account makes sense."**

The evidence

#### Maru and family

No dialogue, no opinions, no moods. Shape and colour come only from your data. Jessi points at them; they stand there being the proof.

Idea 1 · Maru is today

## Three forms, recalculated every session

Every session draws one Maru on the account you're trading. There are only three forms, so a new trader learns them on day one. **The body is what you kept. The wick is what you reached for and gave back.** Forms are never banked: tomorrow starts from zero.

#### Wick

You gave back most of what you had, or broke a rule: oversized, or revenge-traded. Profit doesn't save a Wick day.

*Any of*giveback > 0.5 × peak · over > 0 · revenge > 1

#### Body

You stayed inside your size, didn't chase, and kept most of what the day gave. A small red day can be a Body.

*All of*over == 0 · revenge ≤ 1 · giveback ≤ 0.5 × peak

#### Marubozu

No wicks at all. Took what the session offered and returned none of it. Not the biggest day, the cleanest one.

*All of*Body · disc ≥ 85 · giveback == 0 · revenge == 0

Idea 2 · Every account is family

## The family tree

Each account you buy joins the family, and its branch shows **whose money paid for it**. Accounts paid with your own cash hang from the root, which is you. Accounts paid with payout money grow from the account that paid out. A healthy family slowly stops growing from the root.

Elders

#### Past accounts

Breached evaluations and blown funded accounts. Each is drawn at **its best day**, with its breach date and one line: the lesson it paid for. Grey and quiet. No crosses, no red.

Maru

#### The live account

In the tree he wears his best-day portrait. On the cockpit and Day Recap he's today's candle. **One character, two zoom levels.**

Children

#### Earned accounts

Bought with payout money, never your own. A Child is born carrying every Elder's lesson, so it starts smarter than its parent did.

Portrait = the account's cleanest day · hollow = fee not yet repaid · solid = repaid by payouts · dashed = not born yet. Labels are a draft from known history; real dates and lessons come from the breach archive.

Idea 3 · One number

## Recovery %

Total payouts received divided by total evaluation and reset fees spent, across every account. It's the only number that sits above the tree. Elders fill in solid, oldest first, as payouts repay their fees. **At 100%, the next account can be paid for by the family, not by you.**

38%EXAMPLE · payouts ÷ fees spent

0%50%100% · next account is free

The core rule

## The next account is earned, not sold

Industry estimates put the share of challenge buyers who ever get a payout at around 7%, and a large share of people who fail buy again within three months. An app that rewards buying would be the prop firm's sales funnel. These rules make sure that when a user buys again, they're buying as a better trader.

1. #### The earned gate

   The app only suggests a new account when **Recovery ≥ 100%** (payouts pay for it), or when the trader has **10 sessions in a row at Body or better** on the current account. Until then, the "next account" card shows what's still missing, never a buy button.
2. #### Cooldown after a breach

   When an account breaches, it becomes an Elder and the trader writes its lesson in one line. Then **3 sessions on sim or minimum size** before the earned gate can open again. No purchase prompt appears on breach day, ever.
3. #### Same size or smaller

   The next account is suggested at **the same size or smaller** than the last one that breached. Size goes up only after a payout on the current size.
4. #### One live account until the first payout

   Maru has no siblings until he's paid out once. Running several evaluations at once multiplies fees, not skill. After the first payout, the family may run **up to two** live accounts.
5. #### The payout split

   Every payout is split the moment it arrives, using a ratio the trader sets once: **Recover** (repays Elders), **Next** (saves toward the next account), and **You** (yours to keep). A Child can only be born from the Next pot.
6. #### Children inherit the lessons

   A new account starts with every Elder's lesson on its first screen. Jessi checks the first five sessions against those lessons specifically.
7. #### Show the full cost before any purchase

   Before buying, the trader sees fees spent to date, Recovery %, their own pass record, and the number of Body sessions on the current account. Honest numbers, then their decision.
8. #### Partner deals live outside the story

   Affiliate offers appear only on the **Partners shelf** (below): a labelled image scroller on the Accounts and Cost pages. Never inside the family tree, the cockpit, Day Recap or Jessi's coaching, and Jessi never recommends a firm because of a deal.

Revenue, kept outside the story

## The Partners shelf

Affiliate offers run as a scrolling row of partner images. It earns money without turning Maru into a salesman, because **the shelf follows the same earned rule as everything else**: it's visible when buying makes sense and dims when it doesn't.

#### Partner deals

Affiliate · we may earn a commission

PARTNER BANNER

**Firm A · 50K eval**Code shown on click

PARTNER BANNER

**Firm B · 50K eval**Code shown on click

PARTNER BANNER

**Firm C · reset deal**Code shown on click

PARTNER BANNER

**Data / platform**Tools, not accounts

Example layout. Real banners come from each partner's affiliate kit.

Where it can appear

#### Two pages only

**Accounts** (below the family tree, never inside it) and the **Cost tab**. Nowhere on the cockpit, Day Recap, Journal or login.

When it dims

#### Follows the earned gate

While the gate is closed or a cooldown is running, the shelf is greyed out with one line: **"Deals open when your next account is earned."** It is fully hidden on breach day.

Labelling

#### Always marked as affiliate

A visible "Affiliate" tag on the shelf. India's ad-standards rules and the US FTC both expect clear disclosure of paid links, and users trust a labelled deal more.

Separation

#### Jessi and Maru stay neutral

Jessi never names a partner unprompted, and no partner appears in the tree or lesson cards. Order on the shelf is fixed or rotating, never sorted by commission.

Guardrails

## What Maru never does

- **No streaks to protect**Streaks push people to trade on days they shouldn't. Forms reset daily instead.
- **No buy prompts after a loss**The worst time to buy is right after a breach. The cooldown covers it.
- **No leaderboards**Comparing with other traders raises size and risk. The only comparison is with your own Elders.
- **No confetti for profit**Celebration goes to clean process (Marubozu), never to a big green number.
- **No shame for Elders**Past accounts are lessons, drawn at their best day, never as graves.
- **No talking**Maru and the family are evidence. Jessi is the only voice.
- **No ads in the story**Partner deals stay on the Partners shelf and never appear on Maru's screens.

Across the app

## Where the theme shows up

| Screen | What you see | Data it reads |
| --- | --- | --- |
| **Login** | Yesterday's Maru, before you can argue with it | gr_history (last row) |
| **Cockpit** | Today's Maru forming live; a wick grows when you fall below your session peak | live P&L, session peak |
| **Day Recap** | Final form beside "Today's one fix" | gr_history (today) |
| **Journal / Week** | A row of Marus: the week is a candle chart | gr_history (week) |
| **Accounts** | The family tree with Recovery % on top, the earned-gate card, Partners shelf below | account slots, breach archive, Cost tab |
| **Cost tab** | Fees, payouts, the payout split, Recovery %, Partners shelf at the bottom | Cost tab (shared across accounts) |
| **Jessi** | Reads all of it aloud and pushes back | everything above |

What has to exist

## Four new fields, nothing else

Daily forms already work from `gr_history.json`. The family and the earned gate need four additions:

Cost tab

#### funded_by

Own cash or payout, per purchase. This is what tells an Elder's branch from a Child's.

Cost tab

#### Payout log + split

Date, amount, source account, and the Recover / Next / You ratio.

Breach archive

#### lesson

One line, written by the trader before the cooldown starts.

Account slots

#### best_day

The session that becomes the account's portrait. Computed, not entered.

**Build order:** the three daily forms first (no new data needed), then the Cost tab fields and Recovery %, then the family tree and the earned-gate card. The cooldown and payout split go in with the tree, because without them the tree is just a nicer "buy again" button. \
\
**Sources for the numbers:** industry pass and payout estimates from Track360's 2026 statistics; gamification effects from the UK FCA's 2022 trading-app experiment. Both are estimates and simulations, not audited data.