import * as React from 'react';
/** Small KPI tile (.wk-kpi / .wk-stat): 9px uppercase label over a 15px tabular figure. */
export interface KpiTileProps {
  label: React.ReactNode;
  value: React.ReactNode;
  tone?: 'green' | 'red' | 'amber' | 'accent';
  sub?: React.ReactNode;
  size?: 'md' | 'lg';
  align?: 'center' | 'left';
  style?: React.CSSProperties;
}
export function KpiTile(props: KpiTileProps): JSX.Element;
