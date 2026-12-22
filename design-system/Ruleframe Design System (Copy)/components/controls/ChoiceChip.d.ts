import * as React from 'react';
/** Checklist answer chip (.ck-body-btn / .ck-sess-btn). Selected state tints by meaning. */
export interface ChoiceChipProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  selected?: boolean;
  tone?: 'go' | 'caution' | 'stop' | 'neutral' | 'london' | 'ny';
  size?: 'sm' | 'md';
  icon?: React.ReactNode;
  children?: React.ReactNode;
}
export function ChoiceChip(props: ChoiceChipProps): JSX.Element;
