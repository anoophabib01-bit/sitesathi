import * as React from 'react';
/**
 * Flat G5 card (.panel-section / .r-card): solid surface, 1px hairline, radius 14 (12 in right panel), NO shadow.
 * @startingPoint section="Data" subtitle="Flat hairline card with eyebrow" viewport="700x320"
 */
export interface CardProps {
  /** Uppercase eyebrow, 11px / 1.1px tracking. */
  title?: React.ReactNode;
  aside?: React.ReactNode;
  /** Whole-card tint + border for live danger/positive state (e.g. TODAY when NO-GO). */
  tone?: 'stop' | 'go' | 'caution' | 'focus';
  /** 3px left edge — only for the pinned "standing" item or report cards. */
  edge?: 'stop' | 'go' | 'caution' | 'focus';
  radius?: number | string;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}
export function Card(props: CardProps): JSX.Element;
