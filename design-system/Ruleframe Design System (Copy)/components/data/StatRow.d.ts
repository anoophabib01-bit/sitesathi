import * as React from 'react';
/** Label ⟷ value row (.stat-row). Values are JetBrains Mono, tabular. */
export interface StatRowProps {
  label: React.ReactNode;
  value: React.ReactNode;
  tone?: 'green' | 'red' | 'amber';
  /** G5 fading-gradient pill behind green/red values. */
  pill?: boolean;
  mono?: boolean;
  style?: React.CSSProperties;
}
export function StatRow(props: StatRowProps): JSX.Element;
