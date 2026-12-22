import * as React from 'react';
/** − value + adjuster (.sizecap-ctl) for size cap, satisfaction number, streak gate. Buttons only ASK; the server clamps. */
export interface StepperProps {
  value: React.ReactNode;
  onDec?: () => void;
  onInc?: () => void;
  decLabel?: string;
  incLabel?: string;
  style?: React.CSSProperties;
}
export function Stepper(props: StepperProps): JSX.Element;
