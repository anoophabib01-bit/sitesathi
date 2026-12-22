import * as React from 'react';
/** Chat message (G5 .bubble / .system-note). Assistant = surface, user = surface2, system = centred 20px-radius chip. */
export interface BubbleProps { role?: 'assistant' | 'user' | 'system'; children?: React.ReactNode; style?: React.CSSProperties; }
export function Bubble(props: BubbleProps): JSX.Element;
