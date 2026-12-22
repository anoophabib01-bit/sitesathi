import * as React from 'react';
/** Flat hairline pill: GO / NO-GO / PENDING, mode pill (EVAL), timeframe badge. */
export interface PillProps {
  tone?: 'go' | 'nogo' | 'pending' | 'neutral' | 'accent';
  /** sm = 9px rail pill, md = 11px inline, lg = 20px-radius mode pill. */
  size?: 'sm' | 'md' | 'lg';
  children?: React.ReactNode;
  style?: React.CSSProperties;
}
export function Pill(props: PillProps): JSX.Element;
