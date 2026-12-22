import * as React from 'react';
/** Left-rail quick action (G5 .nav-item / .qa-btn). One hero per column; everything else default. */
export interface NavButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  tone?: 'default' | 'primary' | 'hero' | 'danger';
  /** Unicode glyph: ✓ ◎ ⋯ ■ ★ ▤ ◱ ☰ 📍 🔔 📁 */
  icon?: React.ReactNode;
  /** Trailing caret, usually "›" for flyout openers. */
  trailing?: React.ReactNode;
  children?: React.ReactNode;
}
export function NavButton(props: NavButtonProps): JSX.Element;
