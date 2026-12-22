import * as React from 'react';
/** Thin 4px progress bar (.progress-bar) — buffer used, coverage, allowance. */
export interface ProgressBarProps { value: number; tone?: 'green' | 'red' | 'amber' | 'accent'; height?: number; style?: React.CSSProperties; }
export function ProgressBar(props: ProgressBarProps): JSX.Element;
