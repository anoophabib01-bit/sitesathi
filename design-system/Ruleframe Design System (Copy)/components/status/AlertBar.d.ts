import * as React from 'react';
/** Full-width kill bar (#tv-dead-bar). Deliberately obnoxious — only for "unsafe to trade from" states. */
export interface AlertBarProps {
  tone?: 'stop' | 'caution';
  pulse?: boolean;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}
export function AlertBar(props: AlertBarProps): JSX.Element;
