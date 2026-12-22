import * as React from 'react';
/** G5 .seg pill group — EVAL/FUNDED (amber), 50K/100K/150K (accent), YOU/ASSIST (light), theme switch. */
export interface SegmentedProps {
  options: Array<string | { value: string; label: React.ReactNode }>;
  value: string;
  onChange?: (value: string) => void;
  /** Active fill: accent (default), amber (stage toggle), light (who-trades toggle). */
  tone?: 'accent' | 'amber' | 'light';
  size?: 'sm' | 'md';
  style?: React.CSSProperties;
}
export function Segmented(props: SegmentedProps): JSX.Element;
