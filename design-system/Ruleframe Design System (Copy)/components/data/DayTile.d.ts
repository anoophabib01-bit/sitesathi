import * as React from 'react';
/** Week-calendar day tile (.wk-day). "held" = held fire: its own identity, dashed accent — not a blank, not a loss. */
export interface DayTileProps {
  dow: string;
  date: string;
  pnl?: React.ReactNode;
  meta?: React.ReactNode;
  breaches?: React.ReactNode;
  check?: 'GO' | 'NO-GO';
  result?: 'green' | 'red' | 'flat' | 'held' | 'future';
  style?: React.CSSProperties;
}
export function DayTile(props: DayTileProps): JSX.Element;
