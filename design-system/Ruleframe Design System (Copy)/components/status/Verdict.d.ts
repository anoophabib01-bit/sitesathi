import * as React from 'react';
/** One-sentence verdict banner (.wk-verdict, .ck-verdict, loop focus). The sentence he reads first. */
export interface VerdictProps {
  tone?: 'caution' | 'stop' | 'go' | 'focus' | 'neutral';
  icon?: React.ReactNode;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}
export function Verdict(props: VerdictProps): JSX.Element;
