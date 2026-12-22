Role-coloured flat button used in the titlebar, chat header and mini actions — pick the variant by ROLE, not by state.
```jsx
<Button icon="↻">Refresh</Button>
<Button active icon="⚖">Debate</Button>
<Button variant="cyan" icon="⚡">Scalper</Button>
<Button variant="accent" icon="🎙">Voice</Button>
<Button variant="danger" icon="🛑">Kill TradingView</Button>
```
- variant: neutral | accent | cyan | danger | amber | light
- size: sm | md | lg; `active` lights a neutral button's border with --accent.
- No shadows, no gradients. Hover = border/text brighten only.
