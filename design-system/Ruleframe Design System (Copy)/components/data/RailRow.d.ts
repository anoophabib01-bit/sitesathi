import * as React from 'react';
/** Collapsed left-rail summary row (.lp-row): LABEL | value | ›, optional 2-line sub. Opens a flyout. */
export interface RailRowProps {
  label: React.ReactNode;
  value?: React.ReactNode;
  valueTone?: 'green' | 'red' | 'amber';
  sub?: React.ReactNode;
  /** alert = red tint + border (collapsing must not mute a warning); warn = amber border. */
  state?: 'alert' | 'warn';
  open?: boolean;
  onClick?: () => void;
  style?: React.CSSProperties;
}
export function RailRow(props: RailRowProps): JSX.Element;
