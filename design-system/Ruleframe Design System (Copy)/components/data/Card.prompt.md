The base container for every panel block — flat fill, one hairline, uppercase eyebrow.
```jsx
<Card title="Since your last exit" edge="focus">…</Card>
<Card title={<>Today <Pill tone="nogo">NO-GO</Pill></>} tone="stop">…</Card>
```
Depth comes from fill tiers (bg < panel < surface), never shadow.
