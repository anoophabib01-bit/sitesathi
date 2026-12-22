# References — verified 26 Oct 2026

Kept apart from the token files. Each skin in `tokens/skins.css` cites the file it came from.

| File | What it is | Verified |
|---|---|---|
| `payoutpartner-brief.md` | Product brief: PayoutPartner (beta), core loop, screen map, 8 wireframes, data rules, states, deliverables | Two uploads (`…Brief.md`, `…Brief-d9852b5e.md`); the -d9852b5e copy was used as canonical. |
| `skin-cream--posthog-style.md` | "Subtle Gradient – Cream". Same values as the PostHog analysis, with the mascot replaced by generic line-art vignettes | Colours, type ladder, radii and components match `uploads/DESIGN POSTHOG.md`. → **skin `cream`** ("PostHog") |
| `skin-white--coinbase-style.md` | "Subtle Gradient – White". Same values as the Coinbase analysis, with Inter / JetBrains Mono in place of the licensed Coinbase faces | Colours, radii and components match `uploads/DESIGN COINBASE.md`. → **skin `white`** ("Coinbase") |
| `maru-and-his-family.md` | **Current** app theme spec (25 Oct 2026). Maru = today (3 forms: Wick / Body / Marubozu); family = every account (Elders, Maru, Children, with a funded_by branch); one number, Recovery %; earned gate, cooldown, payout split, Partners shelf rules, guardrails | Replaces the earlier `Maru the Candle.html` (5 stages). Its form gates are implemented in `ui_kits/payoutpartner/Maru.jsx`. The spec has no palette, so **skin `maru`** keeps the colours and fonts from the earlier file (ground #F6F5F2 / #0E0F0C, mark #B4551E / #E08445, Bricolage Grotesque + IBM Plex). |
| `design-protocols.pdf` | Anti-slop protocols | Folded into readme "Design protocols". |

The raw PostHog / Coinbase analyses stay in `uploads/`. The skins use the debranded versions on purpose: no hedgehogs, no Coinbase Display/Sans/Mono, no logos.

## Brief ↔ skin conflicts (resolved as noted)
- Brief: "dark trading-desk palette, green/red only for P&L, one accent for Maru". The Cream and White skins are light-first, so each also ships a dark variant. **Cream-dark is extrapolated** from the spec's `surface-dark #23251d`; it is not in the source.
- White's 24px card radius and 44px pill buttons are marketing-scale. In the dense workspace, cards use 16px and buttons stay pills.
- Cream's yellow (#f7a501) is its only CTA colour. In the app it becomes `--accent`, so Maru's accent is yellow under Cream, blue under White and burnt orange under Maru.
- Sign up / Login is "modelled on the PostHog landing page". Not built yet. Ask.
