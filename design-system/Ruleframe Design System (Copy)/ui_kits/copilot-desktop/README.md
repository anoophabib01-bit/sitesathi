# Co-Pilot desktop — UI kit

Recreation of `app/renderer/index.html` (MNQ-CoPilot) in the Indigo (`.theme-dark`) theme, built from the G5 port (`g5-premium.css`, `left-panel.css`, `week-report.css`).

Screens / states in `index.html`:
- **Account gate** (⇄ Account in the titlebar; the real app shows it on every launch).
- **Main dashboard**: titlebar · left rail (pinned "Since your last exit", collapsed rows that open flyouts, quick actions) · chat · right-panel tabs · bottom guardrail HUD.
- **Right panel**: Checklist, Week, Forensics are live; other tabs show a "not recreated" note.
- Interactions: segmented toggles, Kill/Reconnect TradingView, flyouts, quick prompts, send a message, size-cap stepper, checklist chips → PRE-TRADE DONE flips NO-GO → GO.

Files: `Titlebar.jsx`, `LeftRail.jsx`, `ChatPanel.jsx`, `RightPanel.jsx` (ChecklistTab, WeekTab, ForensicsTab), `HudBar.jsx`, `AccountGate.jsx`.
