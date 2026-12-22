import * as React from 'react';
/** Live guard chip (#oversize-chip). ALWAYS rendered and always names its state in words — "no chip" and "guard off" must never look the same. */
export interface StatusChipProps extends React.HTMLAttributes<HTMLSpanElement> {
  state?: 'armed' | 'ok' | 'alarm' | 'warn' | 'blind' | 'failed' | 'off' | 'idle';
  /** Defaults to true for blind/failed. */
  pulse?: boolean;
  children?: React.ReactNode;
}
export function StatusChip(props: StatusChipProps): JSX.Element;
