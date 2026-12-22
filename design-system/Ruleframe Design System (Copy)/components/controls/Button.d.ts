import * as React from 'react';
/**
 * Header / toolbar button (G5 .cbtn). Roles carry fixed colours: neutral (Refresh, Debate), cyan (Scalper), accent (Voice, Send), danger (Kill TradingView), amber (killed / restore).
 * @startingPoint section="Controls" subtitle="G5 role-coloured buttons" viewport="700x260"
 */
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'neutral' | 'accent' | 'cyan' | 'danger' | 'amber' | 'light';
  size?: 'sm' | 'md' | 'lg';
  /** Neutral only: lit accent border marks an active toggle (Debate). */
  active?: boolean;
  disabled?: boolean;
  /** Unicode glyph or emoji shown before the label (↻ ⚖ ⚡ 🎙 🛑 ⇄ ⚙). */
  icon?: React.ReactNode;
  children?: React.ReactNode;
}
export function Button(props: ButtonProps): JSX.Element;
