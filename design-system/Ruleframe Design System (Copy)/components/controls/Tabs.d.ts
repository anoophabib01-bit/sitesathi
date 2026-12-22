import * as React from 'react';
/** Right-panel tab strip (G5 .rtab). Single non-wrapping row; pills shrink + ellipsize, strip scrolls sideways as last resort. */
export interface TabsProps {
  tabs: Array<string | { value: string; label: React.ReactNode }>;
  value: string;
  onChange?: (value: string) => void;
  style?: React.CSSProperties;
}
export function Tabs(props: TabsProps): JSX.Element;
