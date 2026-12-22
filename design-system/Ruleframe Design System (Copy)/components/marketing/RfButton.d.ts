import * as React from 'react';
/** Ruleframe site button (.btn): square corners, ink / ghost / lamp. */
export interface RfButtonProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: 'ink' | 'ghost' | 'lamp';
  size?: 'sm' | 'md';
  children?: React.ReactNode;
}
export function RfButton(props: RfButtonProps): JSX.Element;
